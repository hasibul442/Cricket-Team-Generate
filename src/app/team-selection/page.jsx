'use client';
import TeamSelection from '@/components/TeamSelection';
import { Box } from '@mui/material';

export default function TeamSelectionPage() {
  return (
    <Box sx={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f3e5f5 0%, #e1bee7 100%)',
      py: 4
    }}>
      <TeamSelection />
    </Box>
  );
}
