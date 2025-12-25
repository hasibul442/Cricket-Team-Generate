'use client';
import { Card, CardContent, Box, Typography, Chip, Avatar, Grid } from '@mui/material';
import { SportsCricket, Star, TrendingUp } from '@mui/icons-material';

export default function PlayerCard({ player, onClick, selected }) {
  const getPositionColor = (position) => {
    const colors = {
      'Batsman': '#ff6b6b',
      'Bowler': '#4ecdc4',
      'All-Rounder': '#95e1d3',
      'Wicket-Keeper': '#f38181'
    };
    return colors[position] || '#667eea';
  };

  const getRatingColor = (rating) => {
    if (rating >= 80) return '#4caf50';
    if (rating >= 60) return '#ff9800';
    return '#f44336';
  };

  return (
    <Card
      onClick={onClick}
      sx={{
        cursor: onClick ? 'pointer' : 'default',
        transition: 'all 0.3s ease',
        background: `linear-gradient(135deg, ${getPositionColor(player.position)} 0%, #667eea 100%)`,
        color: 'white',
        border: selected ? '4px solid #ffd700' : 'none',
        '&:hover': onClick ? {
          transform: 'translateY(-8px)',
          boxShadow: 8
        } : {},
        position: 'relative',
        overflow: 'visible'
      }}
    >
      {/* Jersey Number Badge */}
      {player.jerseyNumber > 0 && (
        <Box
          sx={{
            position: 'absolute',
            top: -15,
            right: 15,
            width: 50,
            height: 50,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #ffd700 0%, #ffed4e 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 3,
            border: '3px solid white'
          }}
        >
          <Typography variant="h6" fontWeight="bold" color="black">
            {player.jerseyNumber}
          </Typography>
        </Box>
      )}

      <CardContent sx={{ p: 3 }}>
        {/* Player Name & Position */}
        <Box mb={2}>
          <Typography variant="h4" fontWeight="bold" sx={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
            {player.name}
          </Typography>
          <Chip
            label={player.position}
            size="small"
            sx={{
              mt: 1,
              bgcolor: 'rgba(255,255,255,0.3)',
              color: 'white',
              fontWeight: 'bold'
            }}
          />
        </Box>

        {/* Player Stats Grid */}
        <Grid container spacing={2} mb={2}>
          <Grid item xs={4}>
            <Box
              sx={{
                bgcolor: 'rgba(255,255,255,0.2)',
                borderRadius: 2,
                p: 1.5,
                textAlign: 'center',
                backdropFilter: 'blur(10px)'
              }}
            >
              <Typography variant="caption" sx={{ opacity: 0.9 }}>
                MATCHES
              </Typography>
              <Typography variant="h5" fontWeight="bold">
                {player.matchesPlayed || 0}
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={4}>
            <Box
              sx={{
                bgcolor: 'rgba(255,255,255,0.2)',
                borderRadius: 2,
                p: 1.5,
                textAlign: 'center',
                backdropFilter: 'blur(10px)'
              }}
            >
              <Typography variant="caption" sx={{ opacity: 0.9 }}>
                AVERAGE
              </Typography>
              <Typography variant="h5" fontWeight="bold">
                {player.average?.toFixed(1) || '0.0'}
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={4}>
            <Box
              sx={{
                bgcolor: 'rgba(255,255,255,0.2)',
                borderRadius: 2,
                p: 1.5,
                textAlign: 'center',
                backdropFilter: 'blur(10px)'
              }}
            >
              <Typography variant="caption" sx={{ opacity: 0.9 }}>
                STRIKE RATE
              </Typography>
              <Typography variant="h5" fontWeight="bold">
                {player.strikeRate?.toFixed(0) || '0'}
              </Typography>
            </Box>
          </Grid>
        </Grid>

        {/* Player Rating & Skill Level */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            bgcolor: 'rgba(0,0,0,0.2)',
            borderRadius: 2,
            p: 1.5,
            backdropFilter: 'blur(10px)'
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Star sx={{ color: '#ffd700' }} />
            <Box>
              <Typography variant="caption" sx={{ opacity: 0.9 }}>
                RATING
              </Typography>
              <Typography variant="h6" fontWeight="bold">
                {player.playerRating || 50}/100
              </Typography>
            </Box>
          </Box>

          <Chip
            label={player.skillLevel}
            size="small"
            icon={<TrendingUp />}
            sx={{
              bgcolor: 'rgba(255,255,255,0.3)',
              color: 'white',
              fontWeight: 'bold'
            }}
          />
        </Box>
      </CardContent>
    </Card>
  );
}
