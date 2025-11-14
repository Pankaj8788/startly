import React, { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import { Container, Typography, Grid, Card, CardContent } from '@mui/material';
import { TrendingUp, Shield, Users, Zap, Award, Globe } from 'lucide-react';

const SAboutus = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const values = [
    {
      icon: <Zap size={40} />,
      title: "Innovation",
      description: "Pioneering cutting-edge fintech solutions that transform digital experiences"
    },
    {
      icon: <Shield size={40} />,
      title: "Trust & Security",
      description: "Bank-grade security ensuring your data and transactions are always protected"
    },
    {
      icon: <Users size={40} />,
      title: "Customer First",
      description: "Your success is our priority. We build solutions with you in mind"
    },
    {
      icon: <Award size={40} />,
      title: "Excellence",
      description: "Committed to delivering premium quality in every service we offer"
    }
  ];

  const milestones = [
    { year: "2020", title: "Founded", desc: "Started with a vision" },
    { year: "2021", title: "10K+ Users", desc: "Rapid growth" },
    { year: "2022", title: "50+ Services", desc: "Expanded ecosystem" },
    { year: "2023", title: "Pan India", desc: "Nationwide presence" },
    { year: "2024", title: "100K+ Users", desc: "Trusted by many" }
  ];

  const stats = [
    { number: "100K+", label: "Active Users" },
    { number: "50+", label: "Services" },
    { number: "99.9%", label: "Uptime" },
    { number: "24/7", label: "Support" }
  ];

  return (
    <Box sx={{ 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      py: { xs: 6, md: 10 },
      overflow: 'hidden'
    }}
    id='aboutus'
    >
      <Container maxWidth="lg">
        {/* Header Section */}
        <Box sx={{ 
          textAlign: 'center', 
          mb: 8,
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
          transition: 'all 0.8s ease-out'
        }}>
          <Typography 
            variant="overline" 
            sx={{ 
              color: 'rgba(255,255,255,0.9)',
              fontSize: { xs: '0.75rem', md: '0.875rem' },
              letterSpacing: 3,
              fontWeight: 600,
              mb: 2,
              display: 'block'
            }}
          >
            ABOUT US
          </Typography>
          <Typography 
            variant="h2" 
            sx={{ 
              color: 'white',
              fontWeight: 800,
              fontSize: { xs: '2rem', sm: '2.5rem', md: '3.5rem' },
              mb: 3,
              lineHeight: 1.2
            }}
          >
            Empowering Your Digital Journey
          </Typography>
          <Typography 
            variant="h6" 
            sx={{ 
              color: 'rgba(255,255,255,0.95)',
              maxWidth: '800px',
              mx: 'auto',
              fontSize: { xs: '1rem', md: '1.25rem' },
              lineHeight: 1.8,
              fontWeight: 400
            }}
          >
            Startly Ecosystem Pvt. Ltd. is a fast-growing fintech company delivering reliable payment and digital solutions for individuals and businesses. Our ecosystem connects services, utilities, and travel seamlessly.
          </Typography>
        </Box>

        {/* Stats Section */}
        <Grid container spacing={3} sx={{ mb: 8 }}>
          {stats.map((stat, index) => (
            <Grid item xs={6} md={3} key={index}>
              <Card sx={{ 
                background: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.2)',
                textAlign: 'center',
                py: 3,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.8s ease-out ${index * 0.1}s`,
                '&:hover': {
                  background: 'rgba(255,255,255,0.25)',
                  transform: 'translateY(-5px)',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
                }
              }}>
                <Typography 
                  variant="h3" 
                  sx={{ 
                    color: 'white',
                    fontWeight: 800,
                    fontSize: { xs: '1.75rem', md: '2.5rem' },
                    mb: 1
                  }}
                >
                  {stat.number}
                </Typography>
                <Typography 
                  variant="body1" 
                  sx={{ 
                    color: 'rgba(255,255,255,0.9)',
                    fontWeight: 500,
                    fontSize: { xs: '0.875rem', md: '1rem' }
                  }}
                >
                  {stat.label}
                </Typography>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Mission & Vision */}
        <Box sx={{ mb: 8 }}>
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Card sx={{ 
                background: 'rgba(255,255,255,0.95)',
                height: '100%',
                p: { xs: 3, md: 4 },
                borderRadius: 3,
                boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 15px 50px rgba(0,0,0,0.3)'
                }
              }}>
                <Box sx={{ 
                  width: 70, 
                  height: 70, 
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 3
                }}>
                  <TrendingUp size={35} color="white" />
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, color: '#2d3748' }}>
                  Our Mission
                </Typography>
                <Typography variant="body1" sx={{ color: '#4a5568', lineHeight: 1.8, fontSize: '1.1rem' }}>
                  To revolutionize digital payments and services by creating an integrated ecosystem that simplifies everyday transactions, empowers businesses, and enhances financial accessibility for all.
                </Typography>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card sx={{ 
                background: 'rgba(255,255,255,0.95)',
                height: '100%',
                p: { xs: 3, md: 4 },
                borderRadius: 3,
                boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 15px 50px rgba(0,0,0,0.3)'
                }
              }}>
                <Box sx={{ 
                  width: 70, 
                  height: 70, 
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mb: 3
                }}>
                  <Globe size={35} color="white" />
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700, mb: 2, color: '#2d3748' }}>
                  Our Vision
                </Typography>
                <Typography variant="body1" sx={{ color: '#4a5568', lineHeight: 1.8, fontSize: '1.1rem' }}>
                  To become India's most trusted and comprehensive digital services platform, where every individual and business finds seamless solutions for payments, utilities, travel, and beyond.
                </Typography>
              </Card>
            </Grid>
          </Grid>
        </Box>

        {/* Core Values */}
        <Box sx={{ mb: 8 }}>
          <Typography 
            variant="h3" 
            sx={{ 
              color: 'white',
              fontWeight: 800,
              textAlign: 'center',
              mb: 6,
              fontSize: { xs: '1.75rem', md: '2.5rem' }
            }}
          >
            Our Core Values
          </Typography>
          <Grid container spacing={3}>
            {values.map((value, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card sx={{ 
                  background: 'rgba(255,255,255,0.95)',
                  height: '100%',
                  p: 3,
                  textAlign: 'center',
                  borderRadius: 3,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-10px)',
                    boxShadow: '0 15px 40px rgba(0,0,0,0.3)',
                    '& .icon-box': {
                      transform: 'scale(1.1) rotate(5deg)'
                    }
                  }
                }}>
                  <Box 
                    className="icon-box"
                    sx={{ 
                      width: 80, 
                      height: 80, 
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 3,
                      color: 'white',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {value.icon}
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: '#2d3748' }}>
                    {value.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#4a5568', lineHeight: 1.7 }}>
                    {value.description}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Journey Timeline */}
        <Box>
          <Typography 
            variant="h3" 
            sx={{ 
              color: 'white',
              fontWeight: 800,
              textAlign: 'center',
              mb: 6,
              fontSize: { xs: '1.75rem', md: '2.5rem' }
            }}
          >
            Our Journey
          </Typography>
          <Box sx={{ 
            position: 'relative',
            '&::before': {
              content: '""',
              position: 'absolute',
              left: { xs: '20px', md: '50%' },
              top: 0,
              bottom: 0,
              width: '3px',
              background: 'rgba(255,255,255,0.3)',
              transform: { xs: 'none', md: 'translateX(-50%)' }
            }
          }}>
            {milestones.map((milestone, index) => (
              <Box 
                key={index}
                sx={{ 
                  position: 'relative',
                  mb: 5,
                  pl: { xs: 8, md: 0 }
                }}
              >
                <Box sx={{ 
                  display: 'flex',
                  alignItems: 'center',
                  flexDirection: { xs: 'row', md: index % 2 === 0 ? 'row' : 'row-reverse' }
                }}>
                  <Box sx={{ 
                    flex: { xs: 'none', md: 1 },
                    textAlign: { xs: 'left', md: index % 2 === 0 ? 'right' : 'left' },
                    pr: { xs: 0, md: index % 2 === 0 ? 4 : 0 },
                    pl: { xs: 0, md: index % 2 === 0 ? 0 : 4 }
                  }}>
                    <Card sx={{ 
                      background: 'rgba(255,255,255,0.95)',
                      p: 3,
                      borderRadius: 2,
                      display: 'inline-block',
                      minWidth: { xs: '200px', md: '250px' },
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.05)',
                        boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
                      }
                    }}>
                      <Typography variant="h5" sx={{ fontWeight: 800, color: '#667eea', mb: 1 }}>
                        {milestone.year}
                      </Typography>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: '#2d3748', mb: 0.5 }}>
                        {milestone.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#4a5568' }}>
                        {milestone.desc}
                      </Typography>
                    </Card>
                  </Box>
                  <Box sx={{ 
                    position: 'absolute',
                    left: { xs: '12px', md: '50%' },
                    transform: { xs: 'none', md: 'translateX(-50%)' },
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    background: 'white',
                    border: '4px solid #667eea',
                    zIndex: 1
                  }} />
                </Box>
              </Box>
            ))}
          </Box>
        </Box>

        {/* Call to Action */}
        <Box sx={{ 
          textAlign: 'center',
          mt: 10,
          p: { xs: 4, md: 6 },
          background: 'rgba(255,255,255,0.15)',
          backdropFilter: 'blur(10px)',
          borderRadius: 3,
          border: '1px solid rgba(255,255,255,0.2)'
        }}>
          <Typography variant="h4" sx={{ color: 'white', fontWeight: 700, mb: 2 }}>
            Ready to Transform Your Digital Experience?
          </Typography>
          <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.9)', mb: 3, fontSize: '1.1rem' }}>
            Join thousands of satisfied users who trust Startly for their digital needs
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Box 
              component="button"
              sx={{ 
                px: 5,
                py: 2,
                fontSize: '1.1rem',
                fontWeight: 700,
                border: 'none',
                borderRadius: 2,
                background: 'white',
                color: '#667eea',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-3px)',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
                }
              }}
            >
              Get Started
            </Box>
            <Box 
              component="button"
              sx={{ 
                px: 5,
                py: 2,
                fontSize: '1.1rem',
                fontWeight: 700,
                border: '2px solid white',
                borderRadius: 2,
                background: 'transparent',
                color: 'white',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: 'white',
                  color: '#667eea',
                  transform: 'translateY(-3px)',
                  boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
                }
              }}
            >
              Contact Us
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default SAboutus;