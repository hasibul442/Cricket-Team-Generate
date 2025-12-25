'use client';
import Link from 'next/link';
import { Container, Typography, Grid, Card, CardContent, CardActionArea, Box } from '@mui/material';
import { PersonAdd, CheckCircle, Groups, EmojiEvents } from '@mui/icons-material';

export default function Home() {
  const menuItems = [
    {
      title: 'Manage Players',
      description: 'Add and manage cricket players',
      href: '/players',
      icon: <PersonAdd sx={{ fontSize: 60 }} />,
      color: '#1976d2'
    },
    {
      title: 'Mark Attendance',
      description: "Track who's playing today",
      href: '/attendance',
      icon: <CheckCircle sx={{ fontSize: 60 }} />,
      color: '#2e7d32'
    },
    {
      title: 'Team Selection',
      description: 'Captains create balanced teams',
      href: '/team-selection',
      icon: <Groups sx={{ fontSize: 60 }} />,
      color: '#ed6c02'
    },
    {
      title: 'Register Captain',
      description: 'Register new team captains',
      href: '/register-captain',
      icon: <EmojiEvents sx={{ fontSize: 60 }} />,
      color: '#9c27b0'
    }
  ];

  return (
    <Box sx={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      py: 8
    }}>
      <Container maxWidth="lg">
        <Box textAlign="center" mb={6}>
          <Typography 
            variant="h2" 
            component="h1" 
            gutterBottom 
            sx={{ 
              color: 'white',
              fontWeight: 'bold',
              textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
              mb: 2
            }}
          >
            🏏 Cricket Team Manager
          </Typography>
          <Typography 
            variant="h5" 
            sx={{ 
              color: 'rgba(255,255,255,0.9)',
              fontWeight: 300
            }}
          >
            Manage your cricket team, track attendance, and create balanced teams
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {menuItems.map((item) => (
            <Grid item xs={12} sm={6} md={6} key={item.href}>
              <Link href={item.href} style={{ textDecoration: 'none' }}>
                <Card 
                  sx={{ 
                    height: '100%',
                    transition: 'all 0.3s',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: 8
                    }
                  }}
                >
                  <CardActionArea sx={{ height: '100%', p: 3 }}>
                    <CardContent sx={{ textAlign: 'center' }}>
                      <Box sx={{ color: item.color, mb: 2 }}>
                        {item.icon}
                      </Box>
                      <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 'bold', color: item.color }}>
                        {item.title}
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        {item.description}
                      </Typography>
                    </CardContent>
                  </CardActionArea>
                </Card>
              </Link>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
