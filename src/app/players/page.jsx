'use client';
import PlayerForm from '@/components/PlayerForm';
import { Container, Box, Typography } from '@mui/material';

export default function PlayersPage() {
  return (
    <Box sx={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      py: 4
    }}>
      <Container>
        <Typography 
          variant="h3" 
          component="h1" 
          textAlign="center" 
          color="white" 
          fontWeight="bold"
          mb={2}
        >
          Player Management
        </Typography>
        <PlayerForm />
      </Container>
    </Box>
  );
}
