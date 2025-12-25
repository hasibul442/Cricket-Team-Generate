'use client';
import AttendanceTracker from '@/components/AttendanceTracker';
import { Container, Box, Typography } from '@mui/material';

export default function AttendancePage() {
  return (
    <Box sx={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #2e7d32 0%, #66bb6a 100%)',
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
          Attendance Tracker
        </Typography>
        <AttendanceTracker />
      </Container>
    </Box>
  );
}
