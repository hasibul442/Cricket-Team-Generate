'use client';
import { useState, useEffect } from 'react';
import {
  Container,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Box,
  Grid,
  Paper,
  List,
  ListItem,
  ListItemText,
  Alert,
  Chip,
  Divider,
  CircularProgress
} from '@mui/material';
import { Login, SportsCricket, EmojiEvents, PersonAdd } from '@mui/icons-material';
import PlayerCard from './PlayerCard';

export default function TeamSelection() {
  const [captains, setCaptains] = useState([]);
  const [captain1, setCaptain1] = useState(null);
  const [captain2, setCaptain2] = useState(null);
  const [attendingPlayers, setAttendingPlayers] = useState([]);
  const [availablePlayers, setAvailablePlayers] = useState([]);
  const [team1, setTeam1] = useState([]);
  const [team2, setTeam2] = useState([]);
  const [currentPair, setCurrentPair] = useState([]);
  const [currentSelector, setCurrentSelector] = useState(1); // 1 or 2
  const [selectionPhase, setSelectionPhase] = useState('login'); // login, selection, complete
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [message, setMessage] = useState('');

  // Login states
  const [loginData, setLoginData] = useState({ email: '', password: '', captainNum: 1 });

  useEffect(() => {
    fetchCaptains();
  }, []);

  const fetchCaptains = async () => {
    try {
      const response = await fetch('/api/captains');
      const data = await response.json();
      if (data.success) {
        setCaptains(data.data);
      }
    } catch (error) {
      console.error('Error fetching captains:', error);
    }
  };

  const fetchAttendance = async () => {
    try {
      const response = await fetch(`/api/attendance?date=${date}`);
      const data = await response.json();
      if (data.success && data.data.players) {
        const players = data.data.players.sort((a, b) => (b.playerRating || 50) - (a.playerRating || 50));
        setAttendingPlayers(players);
        setAvailablePlayers([...players]);
        if (players.length >= 2) {
          setCurrentPair([players[0], players[1]]);
        }
      }
    } catch (error) {
      console.error('Error fetching attendance:', error);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginData.email, password: loginData.password })
      });

      const data = await response.json();

      if (data.success) {
        if (loginData.captainNum === 1) {
          setCaptain1(data.data.captain);
          setMessage(`Captain 1 logged in: ${data.data.captain.name}. Now Captain 2 login.`);
          setLoginData({ email: '', password: '', captainNum: 2 });
        } else {
          setCaptain2(data.data.captain);
          setMessage('Both captains logged in! Loading attendance...');
          await fetchAttendance();
          setSelectionPhase('selection');
          setLoginData({ email: '', password: '', captainNum: 1 });
        }
      } else {
        setMessage(`Login failed: ${data.error}`);
      }
    } catch (error) {
      setMessage(`Error: ${error.message}`);
    }
  };

  const selectPlayer = (player, teamNum) => {
    const newTeam1 = teamNum === 1 ? [...team1, player] : team1;
    const newTeam2 = teamNum === 2 ? [...team2, player] : team2;
    
    setTeam1(newTeam1);
    setTeam2(newTeam2);

    const remaining = availablePlayers.filter(p => 
      p._id !== currentPair[0]._id && p._id !== currentPair[1]._id
    );

    setAvailablePlayers(remaining);

    if (remaining.length >= 2) {
      setCurrentPair([remaining[0], remaining[1]]);
      // Alternate selector
      setCurrentSelector(currentSelector === 1 ? 2 : 1);
    } else if (remaining.length === 1) {
      // Last player goes to the team that didn't just pick
      if (teamNum === 1) {
        setTeam2([...newTeam2, remaining[0]]);
      } else {
        setTeam1([...newTeam1, remaining[0]]);
      }
      setSelectionPhase('complete');
      saveTeams(newTeam1, [...newTeam2, remaining[0]]);
    } else {
      setSelectionPhase('complete');
      saveTeams(newTeam1, newTeam2);
    }
  };

  const handleCardClick = (player) => {
    if (currentSelector === 1) {
      selectPlayer(player, 1);
      // Other player auto-assigned to team 2
      const otherPlayer = currentPair.find(p => p._id !== player._id);
      if (otherPlayer) {
        setTimeout(() => {
          setTeam2(prev => [...prev, otherPlayer]);
        }, 100);
      }
    } else {
      selectPlayer(player, 2);
      // Other player auto-assigned to team 1
      const otherPlayer = currentPair.find(p => p._id !== player._id);
      if (otherPlayer) {
        setTimeout(() => {
          setTeam1(prev => [...prev, otherPlayer]);
        }, 100);
      }
    }
  };

  const saveTeams = async (finalTeam1, finalTeam2) => {
    try {
      const response = await fetch('/api/teams', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: new Date(date),
          captain1: captain1.id,
          captain2: captain2.id,
          team1: {
            name: `${captain1.name}'s Team`,
            captain: captain1.id,
            players: finalTeam1.map(p => p._id)
          },
          team2: {
            name: `${captain2.name}'s Team`,
            captain: captain2.id,
            players: finalTeam2.map(p => p._id)
          },
          isComplete: true
        })
      });

      const data = await response.json();
      if (data.success) {
        setMessage('Teams saved successfully!');
      }
    } catch (error) {
      console.error('Error saving teams:', error);
    }
  };

  if (selectionPhase === 'login') {
    return (
      <Container maxWidth="sm" sx={{ mt: 4 }}>
        <Card>
          <CardContent sx={{ p: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, justifyContent: 'center' }}>
              <Login sx={{ fontSize: 40, mr: 2, color: 'primary.main' }} />
              <Typography variant="h5" fontWeight="bold">
                Captain Login
              </Typography>
            </Box>

            <Alert severity="info" sx={{ mb: 3 }}>
              {loginData.captainNum === 1 ? 'Captain 1: Please login' : 'Captain 2: Please login'}
            </Alert>

            <form onSubmit={handleLogin}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                required
                margin="normal"
              />
              <TextField
                fullWidth
                label="Password"
                type="password"
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                required
                margin="normal"
              />
              <Button
                type="submit"
                variant="contained"
                size="large"
                fullWidth
                sx={{ mt: 3, py: 1.5 }}
                startIcon={<Login />}
              >
                Login
              </Button>
            </form>

            {message && (
              <Alert severity={message.includes('failed') ? 'error' : 'success'} sx={{ mt: 2 }}>
                {message}
              </Alert>
            )}
          </CardContent>
        </Card>
      </Container>
    );
  }

  if (selectionPhase === 'selection') {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" textAlign="center" mb={3}>
          🏏 Team Selection
        </Typography>

        <Grid container spacing={3} mb={3}>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2, bgcolor: 'primary.main', color: 'white' }}>
              <Typography variant="h6" fontWeight="bold">{captain1?.name}</Typography>
              <Typography>Team 1: {team1.length} players</Typography>
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2, bgcolor: 'secondary.main', color: 'white' }}>
              <Typography variant="h6" fontWeight="bold">{captain2?.name}</Typography>
              <Typography>Team 2: {team2.length} players</Typography>
            </Paper>
          </Grid>
        </Grid>

        <Alert severity="warning" icon={<EmojiEvents />} sx={{ mb: 3 }}>
          <Typography variant="h6">
            {currentSelector === 1 ? captain1?.name : captain2?.name}'s turn to select
          </Typography>
        </Alert>

        <Grid container spacing={3} mb={4}>
          {currentPair.map((player) => (
            <Grid item xs={12} md={6} key={player._id}>
              <PlayerCard
                player={player}
                onClick={() => handleCardClick(player)}
              />
            </Grid>
          ))}
        </Grid>

        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" fontWeight="bold" mb={2} color="primary">
                {captain1?.name}'s Team ({team1.length})
              </Typography>
              <List dense>
                {team1.map((p, idx) => (
                  <ListItem key={p._id}>
                    <ListItemText 
                      primary={`${idx + 1}. ${p.name} - ${p.position}`}
                      secondary={`Rating: ${p.playerRating || 50} | SR: ${p.strikeRate?.toFixed(0) || 0}`}
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2 }}>
              <Typography variant="h6" fontWeight="bold" mb={2} color="secondary">
                {captain2?.name}'s Team ({team2.length})
              </Typography>
              <List dense>
                {team2.map((p, idx) => (
                  <ListItem key={p._id}>
                    <ListItemText 
                      primary={`${idx + 1}. ${p.name} - ${p.position}`}
                      secondary={`Rating: ${p.playerRating || 50} | SR: ${p.strikeRate?.toFixed(0) || 0}`}
                    />
                  </ListItem>
                ))}
              </List>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Card sx={{ mb: 3 }}>
        <CardContent sx={{ textAlign: 'center', p: 4, bgcolor: 'success.light' }}>
          <EmojiEvents sx={{ fontSize: 60, color: 'success.main', mb: 2 }} />
          <Typography variant="h3" fontWeight="bold" color="success.dark">
            Teams Complete! 🎉
          </Typography>
        </CardContent>
      </Card>

      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3, bgcolor: 'primary.light' }}>
            <Typography variant="h5" fontWeight="bold" mb={2} color="primary.dark">
              🏆 {captain1?.name}'s Team
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <List>
              {team1.map((p, idx) => (
                <ListItem key={p._id} sx={{ bgcolor: 'white', mb: 1, borderRadius: 1 }}>
                  <ListItemText
                    primary={
                      <Typography fontWeight="bold">
                        {idx + 1}. {p.name}
                      </Typography>
                    }
                    secondary={
                      <Box sx={{ mt: 1 }}>
                        <Chip label={p.position} size="small" color="primary" sx={{ mr: 1 }} />
                        <Chip label={`Rating: ${p.playerRating || 50}`} size="small" sx={{ mr: 1 }} />
                        <Chip label={`SR: ${p.strikeRate?.toFixed(0) || 0}`} size="small" />
                      </Box>
                    }
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 3, bgcolor: 'secondary.light' }}>
            <Typography variant="h5" fontWeight="bold" mb={2} color="secondary.dark">
              🏆 {captain2?.name}'s Team
            </Typography>
            <Divider sx={{ mb: 2 }} />
            <List>
              {team2.map((p, idx) => (
                <ListItem key={p._id} sx={{ bgcolor: 'white', mb: 1, borderRadius: 1 }}>
                  <ListItemText
                    primary={
                      <Typography fontWeight="bold">
                        {idx + 1}. {p.name}
                      </Typography>
                    }
                    secondary={
                      <Box sx={{ mt: 1 }}>
                        <Chip label={p.position} size="small" color="secondary" sx={{ mr: 1 }} />
                        <Chip label={`Rating: ${p.playerRating || 50}`} size="small" sx={{ mr: 1 }} />
                        <Chip label={`SR: ${p.strikeRate?.toFixed(0) || 0}`} size="small" />
                      </Box>
                    }
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>
      </Grid>

      <Box textAlign="center">
        <Button
          variant="contained"
          size="large"
          startIcon={<SportsCricket />}
          onClick={() => {
            setCaptain1(null);
            setCaptain2(null);
            setTeam1([]);
            setTeam2([]);
            setSelectionPhase('login');
          }}
          sx={{ px: 4, py: 1.5 }}
        >
          Start New Selection
        </Button>
      </Box>
    </Container>
  );
}
