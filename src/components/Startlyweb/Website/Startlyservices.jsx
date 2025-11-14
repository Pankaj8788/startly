// import React from 'react'
// import { Box } from '@mui/material'

// const Startlyservices = () => {
//   return (
//     <Box>Startlyservices</Box>
//   )
// }

// export default Startlyservices

import React from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Grid, 
  Card, 
  CardContent,
  useTheme,
  useMediaQuery,
  Avatar,
  Chip,
  Stack
} from '@mui/material';
import {
  PhoneAndroid,
  Tv,
  ElectricBolt,
  LocalFireDepartment,
  Water,
  ConnectWithoutContact,
  Flight,
  Hotel,
  DirectionsBus,
  Payment,
  Public,
  TrendingUp
} from '@mui/icons-material';

const Startlyservices = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));

  const utilityServices = [
    { 
      icon: <PhoneAndroid />, 
      name: 'Mobile Recharge',
      color: '#6366f1',
      desc: 'Instant prepaid & postpaid recharge'
    },
    { 
      icon: <Tv />, 
      name: 'DTH Recharge',
      color: '#8b5cf6',
      desc: 'All major DTH operators'
    },
    { 
      icon: <ElectricBolt />, 
      name: 'Electricity',
      color: '#f59e0b',
      desc: 'Quick electricity bill payments'
    },
    { 
      icon: <LocalFireDepartment />, 
      name: 'Gas Booking',
      color: '#ef4444',
      desc: 'LPG cylinder booking & payment'
    },
    { 
      icon: <Water />, 
      name: 'Water Bills',
      color: '#3b82f6',
      desc: 'Municipal water bill payments'
    },
    { 
      icon: <Payment />, 
      name: 'More Bills',
      color: '#10b981',
      desc: 'Insurance, loan EMI & more'
    }
  ];

  const bharatConnectServices = [
    { 
      icon: <ConnectWithoutContact />, 
      name: 'Digital Services',
      color: '#ec4899',
      desc: 'Complete digital ecosystem'
    },
    { 
      icon: <Public />, 
      name: 'Pan India Network',
      color: '#06b6d4',
      desc: 'Nationwide service coverage'
    },
    { 
      icon: <TrendingUp />, 
      name: 'Business Growth',
      color: '#8b5cf6',
      desc: 'Scale your business operations'
    }
  ];

  const tboServices = [
    { 
      icon: <Flight />, 
      name: 'Flight Booking',
      color: '#3b82f6',
      desc: 'Domestic & international flights'
    },
    { 
      icon: <Hotel />, 
      name: 'Hotel Booking',
      color: '#f59e0b',
      desc: 'Hotels, resorts & homestays'
    },
    { 
      icon: <DirectionsBus />, 
      name: 'Bus Booking',
      color: '#10b981',
      desc: 'Inter-city & state bus tickets'
    }
  ];

  const ServiceCard = ({ service, index }) => (
    <Grid item xs={12} sm={6} md={4} key={index}>
      <Card
        sx={{
          height: '100%',
          borderRadius: 3,
          transition: 'all 0.3s ease',
          border: '1px solid',
          borderColor: 'divider',
          position: 'relative',
          overflow: 'hidden',
          '&:hover': {
            transform: 'translateY(-8px)',
            boxShadow: `0 20px 40px ${service.color}20`,
            borderColor: service.color,
            '& .service-icon': {
              transform: 'scale(1.1) rotate(5deg)',
              background: service.color
            }
          }
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: -20,
            right: -20,
            width: 120,
            height: 120,
            borderRadius: '50%',
            background: `linear-gradient(135deg, ${service.color}15, ${service.color}05)`,
            zIndex: 0
          }}
        />
        <CardContent sx={{ position: 'relative', zIndex: 1, p: 3 }}>
          <Avatar
            className="service-icon"
            sx={{
              width: 64,
              height: 64,
              mb: 2,
              background: `linear-gradient(135deg, ${service.color}, ${service.color}dd)`,
              transition: 'all 0.3s ease',
              boxShadow: `0 8px 16px ${service.color}30`
            }}
          >
            {React.cloneElement(service.icon, { sx: { fontSize: 32 } })}
          </Avatar>
          <Typography 
            variant="h6" 
            sx={{ 
              fontWeight: 700,
              mb: 1,
              color: 'text.primary'
            }}
          >
            {service.name}
          </Typography>
          <Typography 
            variant="body2" 
            sx={{ 
              color: 'text.secondary',
              lineHeight: 1.6
            }}
          >
            {service.desc}
          </Typography>
        </CardContent>
      </Card>
    </Grid>
  );

  const SectionHeader = ({ title, subtitle, badge }) => (
    <Box sx={{ mb: 6, textAlign: 'center' }}>
      {badge && (
        <Chip 
          label={badge} 
          size="small"
          sx={{ 
            mb: 2,
            fontWeight: 600,
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: 'white',
            fontSize: '0.75rem',
            px: 1
          }}
        />
      )}
      <Typography 
        variant={isMobile ? 'h4' : 'h3'} 
        sx={{ 
          fontWeight: 800,
          mb: 2,
          background: 'linear-gradient(135deg, #1e293b, #475569)',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}
      >
        {title}
      </Typography>
      <Typography 
        variant="body1" 
        sx={{ 
          color: 'text.secondary',
          maxWidth: 600,
          mx: 'auto',
          fontSize: isMobile ? '0.95rem' : '1.1rem'
        }}
      >
        {subtitle}
      </Typography>
    </Box>
  );

  return (
    <Box sx={{ py: { xs: 6, md: 10 }, background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)' }}
    id='services'
    >
      <Container maxWidth="lg">
        {/* Main Header */}
        <Box sx={{ mb: 8, textAlign: 'center' }}>
          <Typography 
            variant={isMobile ? 'h3' : 'h2'} 
            sx={{ 
              fontWeight: 900,
              mb: 2,
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6, #ec4899)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            Startly Services
          </Typography>
          <Typography 
            variant="h6" 
            sx={{ 
              color: 'text.secondary',
              fontWeight: 400,
              maxWidth: 700,
              mx: 'auto'
            }}
          >
            Comprehensive solutions for all your business and personal needs
          </Typography>
        </Box>

        {/* Utility Services */}
        <Box sx={{ mb: 10 }}>
          <SectionHeader 
            badge="BBPS Integrated"
            title="Utility Services"
            subtitle="One-stop platform for bill payments, recharge, and utility solutions powered by BBPS integration"
          />
          <Grid container spacing={3}>
            {utilityServices.map((service, index) => (
              <ServiceCard key={index} service={service} index={index} />
            ))}
          </Grid>
        </Box>

        {/* Bharat Connect */}
        <Box sx={{ mb: 10 }}>
          <SectionHeader 
            badge="All Services"
            title="Bharat Connect"
            subtitle="Connecting businesses across India with comprehensive digital services and solutions"
          />
          <Grid container spacing={3}>
            {bharatConnectServices.map((service, index) => (
              <ServiceCard key={index} service={service} index={index} />
            ))}
          </Grid>
        </Box>

        {/* TBO Services */}
        <Box>
          <SectionHeader 
            badge="Travel Solutions"
            title="TBO Services"
            subtitle="Travel Business Operations — enabling seamless flight, hotel, and bus bookings through a single interface"
          />
          <Grid container spacing={3}>
            {tboServices.map((service, index) => (
              <ServiceCard key={index} service={service} index={index} />
            ))}
          </Grid>
        </Box>

        {/* Bottom CTA */}
        <Box 
          sx={{ 
            mt: 10,
            p: { xs: 4, md: 6 },
            borderRadius: 4,
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              top: -50,
              right: -50,
              width: 200,
              height: 200,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.1)',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              bottom: -80,
              left: -80,
              width: 250,
              height: 250,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.1)',
            }}
          />
          <Typography 
            variant={isMobile ? 'h5' : 'h4'} 
            sx={{ 
              color: 'white',
              fontWeight: 700,
              mb: 2,
              position: 'relative',
              zIndex: 1
            }}
          >
            Ready to Transform Your Business?
          </Typography>
          <Typography 
            variant="body1" 
            sx={{ 
              color: 'rgba(255,255,255,0.9)',
              mb: 3,
              position: 'relative',
              zIndex: 1
            }}
          >
            Join thousands of businesses already using Startly Services
          </Typography>
          <Stack 
            direction={isMobile ? 'column' : 'row'} 
            spacing={2} 
            sx={{ 
              justifyContent: 'center',
              position: 'relative',
              zIndex: 1
            }}
          >
            <Box
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 2,
                background: 'white',
                color: '#6366f1',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
                }
              }}
            >
              Get Started
            </Box>
            <Box
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 2,
                border: '2px solid white',
                color: 'white',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: 'rgba(255,255,255,0.1)',
                  transform: 'translateY(-2px)'
                }
              }}
            >
              Learn More
            </Box>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
};

export default Startlyservices;