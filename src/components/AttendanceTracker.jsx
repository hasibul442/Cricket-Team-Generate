'use client';
import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Box,
  Alert,
  Paper,
  CircularProgress,
  Grid
} from '@mui/material';
import { CheckCircle, SaveAlt } from '@mui/icons-material';
import PlayerCard from './PlayerCard';

export default function AttendanceTracker() {
  const [players, setPlayers] = useState([]);
  const [selectedPlayers, setSelectedPlayers] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchPlayers();
    fetchAttendance();
  }, [date]);

  const fetchPlayers = async () => {
    try {
      const response = await fetch('/api/players');
      const data = await response.json();
      if (data.success) {
        setPlayers(data.data);
      }
    } catch (error) {
      console.error('Error fetching players:', error);
    }
  };

  const fetchAttendance = async () => {
    try {
      const response = await fetch(`/api/attendance?date=${date}`);
      const data = await response.json();
      if (data.success && data.data.players) {
        setSelectedPlayers(data.data.players.map(p => p._id));
      }
    } catch (error) {
      console.error('Error fetching attendance:', error);
    }
  };

  const handleToggle = (playerId) => {
    setSelectedPlayers(prev =>
      prev.includes(playerId)
        ? prev.filter(id => id !== playerId)
        : [...prev, playerId]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const response = await fetch('/api/attendance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ date, playerIds: selectedPlayers })
      });

      const data = await response.json();

      if (data.success) {
        setMessage(`Attendance saved! ${selectedPlayers.length} players marked present.`);
      } else {
        setMessage(`Error: ${data.error}`);
      }
    } catch (error) {
      setMessage(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card sx={{ maxWidth: 900, mx: 'auto', mt: 4 }}>
      <CardContent sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <CheckCircle sx={{ fontSize: 40, mr: 2, color: 'success.main' }} />
          <Typography variant="h5" component="h2" fontWeight="bold">
            Mark Attendance
          </Typography>
        </Box>

        <TextField
          type="date"
          label="Date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          fullWidth
          margin="normal"
          InputLabelProps={{ shrink: true }}
        />

        <Paper elevation={0} sx={{ bgcolor: 'grey.50', p: 2, my: 3, textAlign: 'center' }}>
          <Typography variant="h6" color="primary" fontWeight="bold">
            Selected: {selectedPlayers.length} / {players.length} players
          </Typography>
        </Paper>

        <form onSubmit={handleSubmit}>
          <Box sx={{ mb: 3 }}>
            <Grid container spacing={2}>
              {players.length === 0 ? (
                <Grid item xs={12}>
                  <Alert severity="info">No players found. Add players first.</Alert>
                </Grid>
              ) : (
                players.map(player => (
                  <Grid item xs={12} sm={6} md={4} key={player._id}>
                    <PlayerCard
                      player={player}
                      onClick={() => handleToggle(player._id)}
                      selected={selectedPlayers.includes(player._id)}
                    />
                  </Grid>
                ))
              )}
            </Grid>
          </Box>

          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            disabled={loading || players.length === 0}
            startIcon={loading ? <CircularProgress size={20} /> : <SaveAlt />}
            sx={{ py: 1.5 }}
          >
            {loading ? 'Saving...' : 'Save Attendance'}
          </Button>
        </form>

        {message && (
          <Alert severity="success" sx={{ mt: 2 }}>
            {message}
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
