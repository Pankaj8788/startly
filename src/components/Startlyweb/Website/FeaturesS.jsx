// import { Box } from '@mui/material'
// import React from 'react'

// const FeaturesS = () => {
//   return (
//     <Box>FeaturesS</Box>
//   )
// }

// export default FeaturesS


import React from 'react';
import { Box, Container, Typography, Grid, Card, CardContent } from '@mui/material';
import { 
  Speed as SpeedIcon,
  AccountBalance as BankIcon,
  SupportAgent as SupportIcon,
  Dashboard as DashboardIcon,
  Assessment as ReportIcon,
  Security as SecurityIcon
} from '@mui/icons-material';

const FeaturesS = () => {
  const features = [
    {
      icon: <SecurityIcon sx={{ fontSize: 48 }} />,
      title: 'Secure & Fast Transactions',
      description: 'Bank-grade encryption with lightning-fast processing for all your payment needs'
    },
    {
      icon: <BankIcon sx={{ fontSize: 48 }} />,
      title: 'Trusted Banking Network',
      description: 'Connected with leading banks and financial institutions across the country'
    },
    {
      icon: <SupportIcon sx={{ fontSize: 48 }} />,
      title: '24/7 Partner Support',
      description: 'Round-the-clock assistance to keep your business running smoothly'
    },
    {
      icon: <DashboardIcon sx={{ fontSize: 48 }} />,
      title: 'API & Dashboard Access',
      description: 'Comprehensive tools for seamless integration and real-time monitoring'
    },
    {
      icon: <ReportIcon sx={{ fontSize: 48 }} />,
      title: 'Real-time Settlement Reports',
      description: 'Instant transaction reports and automated reconciliation for complete transparency'
    },
    {
      icon: <SpeedIcon sx={{ fontSize: 48 }} />,
      title: 'Instant Settlements',
      description: 'Quick fund transfers with automated settlement processing'
    }
  ];

  return (
    <Box
      sx={{
        py: 8,
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        minHeight: '100vh'
      }}
    id='features'
    >
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              color: 'white',
              mb: 2,
              fontSize: { xs: '2rem', md: '3rem' }
            }}
          >
            What Differentiates Startly Ecosystem
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: 'rgba(255, 255, 255, 0.9)',
              maxWidth: 700,
              mx: 'auto',
              fontWeight: 400
            }}
          >
            Experience the next generation of payment solutions built for modern businesses
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  background: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: 3,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 12px 40px rgba(0,0,0,0.2)',
                    background: 'white'
                  }
                }}
              >
                <CardContent sx={{ p: 4, textAlign: 'center' }}>
                  <Box
                    sx={{
                      width: 80,
                      height: 80,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 20px',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      color: 'white',
                      boxShadow: '0 4px 20px rgba(102, 126, 234, 0.4)'
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 600,
                      mb: 2,
                      color: '#1a1a2e'
                    }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      color: '#666',
                      lineHeight: 1.7
                    }}
                  >
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default FeaturesS;