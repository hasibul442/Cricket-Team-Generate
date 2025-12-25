'use client';
import { useState } from 'react';
import { 
  Card, 
  CardContent, 
  TextField, 
  Button, 
  MenuItem, 
  Typography,
  Box,
  Alert,
  CircularProgress
} from '@mui/material';
import { PersonAdd } from '@mui/icons-material';

export default function PlayerForm({ onPlayerAdded }) {
  const [formData, setFormData] = useState({
    name: '',
    jerseyNumber: '',
    matchesPlayed: '0',
    average: '0',
    strikeRate: '0',
    playerRating: '50',
    skillLevel: 'Intermediate',
    position: 'All-Rounder'
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const response = await fetch('/api/players', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (data.success) {
        setMessage({ type: 'success', text: 'Player added successfully!' });
        setFormData({
          name: '',
          jerseyNumber: '',
          matchesPlayed: '0',
          average: '0',
          strikeRate: '0',
          playerRating: '50',
          skillLevel: 'Intermediate',
          position: 'All-Rounder'
        });
        if (onPlayerAdded) onPlayerAdded(data.data);
      } else {
        setMessage({ type: 'error', text: data.error });
      }
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card sx={{ maxWidth: 600, mx: 'auto', mt: 4 }}>
      <CardContent sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <PersonAdd sx={{ fontSize: 40, mr: 2, color: 'primary.main' }} />
          <Typography variant="h5" component="h2" fontWeight="bold">
            Add New Player
          </Typography>
        </Box>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Player Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            margin="normal"
            variant="outlined"
          />

          <TextField
            fullWidth
            label="Jersey Number"
            type="number"
            value={formData.jerseyNumber}
            onChange={(e) => setFormData({ ...formData, jerseyNumber: e.target.value })}
            margin="normal"
            inputProps={{ min: 0, max: 99 }}
          />

          <TextField
            fullWidth
            label="Matches Played"
            type="number"
            value={formData.matchesPlayed}
            onChange={(e) => setFormData({ ...formData, matchesPlayed: e.target.value })}
            margin="normal"
            inputProps={{ min: 0 }}
          />

          <TextField
            fullWidth
            label="Batting Average"
            type="number"
            value={formData.average}
            onChange={(e) => setFormData({ ...formData, average: e.target.value })}
            margin="normal"
            inputProps={{ min: 0, step: '0.01' }}
          />

          <TextField
            fullWidth
            label="Strike Rate"
            type="number"
            value={formData.strikeRate}
            onChange={(e) => setFormData({ ...formData, strikeRate: e.target.value })}
            margin="normal"
            inputProps={{ min: 0, max: 600, step: '0.01' }}
          />

          <TextField
            fullWidth
            label="Player Rating"
            type="number"
            value={formData.playerRating}
            onChange={(e) => setFormData({ ...formData, playerRating: e.target.value })}
            margin="normal"
            inputProps={{ min: 0, max: 100 }}
            helperText="Overall player rating (0-100)"
          />

          <TextField
            fullWidth
            select
            label="Skill Level"
            value={formData.skillLevel}
            onChange={(e) => setFormData({ ...formData, skillLevel: e.target.value })}
            margin="normal"
          >
            <MenuItem value="Beginner">Beginner</MenuItem>
            <MenuItem value="Intermediate">Intermediate</MenuItem>
            <MenuItem value="Advanced">Advanced</MenuItem>
            <MenuItem value="Expert">Expert</MenuItem>
          </TextField>

          <TextField
            fullWidth
            select
            label="Position"
            value={formData.position}
            onChange={(e) => setFormData({ ...formData, position: e.target.value })}
            margin="normal"
          >
            <MenuItem value="Batsman">Batsman</MenuItem>
            <MenuItem value="Bowler">Bowler</MenuItem>
            <MenuItem value="All-Rounder">All-Rounder</MenuItem>
            <MenuItem value="Wicket-Keeper">Wicket-Keeper</MenuItem>
          </TextField>

          <Button
            type="submit"
            variant="contained"
            size="large"
            fullWidth
            disabled={loading}
            sx={{ mt: 3, py: 1.5 }}
            startIcon={loading ? <CircularProgress size={20} /> : <PersonAdd />}
          >
            {loading ? 'Adding Player...' : 'Add Player'}
          </Button>
        </form>

        {message.text && (
          <Alert severity={message.type} sx={{ mt: 2 }}>
            {message.text}
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
