// import React from 'react'
// import { Box } from '@mui/material'

// const Privacypolicystartly = () => {
//   return (
//     <Box>Privacypolicystartly</Box>
//   )
// }

// export default Privacypolicystartly

import React from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  Card,
  CardContent,
  Grid,
  useTheme,
  useMediaQuery
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import SecurityIcon from '@mui/icons-material/Security';
import LockIcon from '@mui/icons-material/Lock';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import StorageIcon from '@mui/icons-material/Storage';
import ShareIcon from '@mui/icons-material/Share';
import DeleteIcon from '@mui/icons-material/Delete';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import InfoIcon from '@mui/icons-material/Info';

const Privacypolicystartly = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));

  const lastUpdated = "November 14, 2024";

  const highlightCards = [
    {
      icon: <SecurityIcon sx={{ fontSize: 40 }} />,
      title: "Bank-Grade Security",
      description: "Your data is protected with industry-leading encryption standards"
    },
    {
      icon: <VerifiedUserIcon sx={{ fontSize: 40 }} />,
      title: "Compliance First",
      description: "We adhere to RBI guidelines and data protection regulations"
    },
    {
      icon: <LockIcon sx={{ fontSize: 40 }} />,
      title: "Complete Control",
      description: "You have full control over your personal information"
    }
  ];

  const sections = [
    {
      title: "Information We Collect",
      icon: <StorageIcon />,
      content: [
        {
          subtitle: "Personal Information",
          items: [
            "Full name, email address, and phone number",
            "Date of birth and government-issued identification documents",
            "Residential and billing address details",
            "PAN card, Aadhaar number (as per regulatory requirements)",
            "Bank account details and payment information"
          ]
        },
        {
          subtitle: "Transaction Information",
          items: [
            "Payment transaction history and records",
            "Bill payment details and utility service usage",
            "Recharge and booking information",
            "Travel booking details (flights, hotels, buses)"
          ]
        },
        {
          subtitle: "Technical Information",
          items: [
            "Device information (model, operating system, unique identifiers)",
            "IP address and location data",
            "Browser type and version",
            "App usage patterns and interaction data",
            "Cookies and similar tracking technologies"
          ]
        }
      ]
    },
    {
      title: "How We Use Your Information",
      icon: <InfoIcon />,
      content: [
        {
          subtitle: "Service Delivery",
          items: [
            "Process payments, recharges, and bill payments",
            "Facilitate travel bookings and utility services",
            "Maintain and manage your digital wallet",
            "Provide customer support and resolve queries"
          ]
        },
        {
          subtitle: "Security & Compliance",
          items: [
            "Verify your identity and prevent fraud",
            "Comply with KYC (Know Your Customer) requirements",
            "Meet regulatory obligations under RBI and government guidelines",
            "Monitor and prevent unauthorized access or suspicious activities"
          ]
        },
        {
          subtitle: "Improvement & Communication",
          items: [
            "Analyze usage patterns to improve our services",
            "Send transaction confirmations and service updates",
            "Notify you about new features and offers",
            "Conduct research and development for better user experience"
          ]
        }
      ]
    },
    {
      title: "Information Sharing & Disclosure",
      icon: <ShareIcon />,
      content: [
        {
          subtitle: "We Share Information With",
          items: [
            "Banking partners and payment gateways for transaction processing",
            "Service providers (BBPS operators, utility companies, travel partners)",
            "Technology partners for app functionality and cloud services",
            "Regulatory authorities as required by law",
            "Third-party verification agencies for KYC compliance"
          ]
        },
        {
          subtitle: "We Do NOT",
          items: [
            "Sell your personal information to third parties",
            "Share data with marketers without your consent",
            "Disclose sensitive financial information unnecessarily",
            "Use your data for purposes beyond our stated policy"
          ]
        }
      ]
    },
    {
      title: "Data Security Measures",
      icon: <SecurityIcon />,
      content: [
        {
          subtitle: "Technical Safeguards",
          items: [
            "256-bit SSL/TLS encryption for all data transmission",
            "End-to-end encryption for sensitive financial information",
            "Secure cloud infrastructure with regular backups",
            "Multi-factor authentication for account access",
            "Regular security audits and vulnerability assessments"
          ]
        },
        {
          subtitle: "Organizational Measures",
          items: [
            "Strict access controls and employee training",
            "Confidentiality agreements with all partners",
            "Incident response protocols for data breaches",
            "Regular monitoring and logging of system activities"
          ]
        }
      ]
    },
    {
      title: "Your Rights & Choices",
      icon: <VerifiedUserIcon />,
      content: [
        {
          subtitle: "You Have the Right To",
          items: [
            "Access your personal information at any time",
            "Request correction of inaccurate or incomplete data",
            "Delete your account and associated data (subject to legal retention)",
            "Opt-out of promotional communications",
            "Withdraw consent for non-essential data processing",
            "Request data portability in machine-readable format",
            "Lodge a complaint with relevant authorities"
          ]
        }
      ]
    },
    {
      title: "Data Retention",
      icon: <DeleteIcon />,
      content: [
        {
          subtitle: "Retention Periods",
          items: [
            "Transaction records: Retained for 7 years as per RBI guidelines",
            "KYC documents: Retained as per regulatory requirements",
            "Account information: Retained until account deletion + statutory period",
            "Communication logs: Retained for 2 years for quality assurance",
            "Technical logs: Retained for 90 days for security purposes"
          ]
        }
      ]
    },
    {
      title: "Cookies & Tracking",
      icon: <InfoIcon />,
      content: [
        {
          subtitle: "We Use Cookies For",
          items: [
            "Essential cookies: Required for basic functionality",
            "Performance cookies: To analyze app performance",
            "Functional cookies: To remember your preferences",
            "Analytics: To understand user behavior (anonymized)"
          ]
        },
        {
          subtitle: "Managing Cookies",
          items: [
            "You can control cookies through your browser settings",
            "Disabling cookies may affect app functionality",
            "We respect Do Not Track signals where applicable"
          ]
        }
      ]
    }
  ];

  return (
    <Box sx={{ 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      py: { xs: 4, md: 8 }
    }}>
      <Container maxWidth="lg">
        {/* Header Section */}
        <Paper
          elevation={6}
          sx={{
            p: { xs: 3, md: 6 },
            mb: 4,
            borderRadius: 4,
            background: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)',
            color: 'white',
            textAlign: 'center'
          }}
        >
          <SecurityIcon sx={{ fontSize: { xs: 50, md: 70 }, mb: 2 }} />
          <Typography 
            variant={isMobile ? "h4" : "h2"} 
            gutterBottom 
            fontWeight="bold"
          >
            Privacy Policy
          </Typography>
          <Typography variant={isMobile ? "subtitle1" : "h6"} sx={{ mb: 2, opacity: 0.9 }}>
            Startly Ecosystem Pvt. Ltd.
          </Typography>
          <Chip 
            label={`Last Updated: ${lastUpdated}`}
            sx={{ 
              bgcolor: 'rgba(255,255,255,0.2)', 
              color: 'white',
              fontWeight: 600
            }} 
          />
        </Paper>

        {/* Introduction */}
        <Paper elevation={3} sx={{ p: { xs: 3, md: 4 }, mb: 4, borderRadius: 3 }}>
          <Typography variant="body1" paragraph sx={{ fontSize: { xs: '0.95rem', md: '1.1rem' }, lineHeight: 1.8 }}>
            At <strong>Startly Ecosystem Pvt. Ltd.</strong>, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, store, and protect your data when you use our fintech platform, including our digital wallet services, utility payments, travel bookings, and other digital services.
          </Typography>
          <Typography variant="body1" paragraph sx={{ fontSize: { xs: '0.95rem', md: '1.1rem' }, lineHeight: 1.8 }}>
            By using our services, you agree to the collection and use of information in accordance with this policy. We encourage you to read this policy carefully to understand our practices.
          </Typography>
        </Paper>

        {/* Highlight Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {highlightCards.map((card, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card 
                elevation={4}
                sx={{ 
                  height: '100%',
                  borderRadius: 3,
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: 8
                  }
                }}
              >
                <CardContent sx={{ textAlign: 'center', p: { xs: 2, md: 3 } }}>
                  <Box sx={{ color: '#667eea', mb: 2 }}>
                    {card.icon}
                  </Box>
                  <Typography variant="h6" gutterBottom fontWeight="bold">
                    {card.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {card.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* Main Content Sections */}
        {sections.map((section, sectionIndex) => (
          <Accordion 
            key={sectionIndex}
            defaultExpanded={sectionIndex === 0}
            elevation={3}
            sx={{ 
              mb: 2, 
              borderRadius: 2,
              '&:before': { display: 'none' },
              overflow: 'hidden'
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              sx={{
                bgcolor: '#f8f9fa',
                borderBottom: '2px solid #667eea',
                '&:hover': { bgcolor: '#e9ecef' }
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box sx={{ color: '#667eea' }}>
                  {section.icon}
                </Box>
                <Typography variant={isMobile ? "h6" : "h5"} fontWeight="bold">
                  {section.title}
                </Typography>
              </Box>
            </AccordionSummary>
            <AccordionDetails sx={{ p: { xs: 2, md: 4 } }}>
              {section.content.map((subsection, subIndex) => (
                <Box key={subIndex} sx={{ mb: subIndex < section.content.length - 1 ? 4 : 0 }}>
                  <Typography 
                    variant="h6" 
                    gutterBottom 
                    sx={{ 
                      color: '#2a5298',
                      fontWeight: 600,
                      mb: 2
                    }}
                  >
                    {subsection.subtitle}
                  </Typography>
                  <List>
                    {subsection.items.map((item, itemIndex) => (
                      <ListItem key={itemIndex} sx={{ py: 0.5, px: 0 }}>
                        <ListItemIcon sx={{ minWidth: 36 }}>
                          <CheckCircleIcon sx={{ color: '#667eea', fontSize: 20 }} />
                        </ListItemIcon>
                        <ListItemText 
                          primary={item}
                          primaryTypographyProps={{
                            fontSize: { xs: '0.9rem', md: '1rem' }
                          }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Box>
              ))}
            </AccordionDetails>
          </Accordion>
        ))}

        {/* Third-Party Services */}
        <Paper elevation={3} sx={{ p: { xs: 3, md: 4 }, mb: 4, borderRadius: 3 }}>
          <Typography variant="h5" gutterBottom fontWeight="bold" sx={{ color: '#2a5298', mb: 3 }}>
            Third-Party Services
          </Typography>
          <Typography variant="body1" paragraph sx={{ lineHeight: 1.8 }}>
            Our platform integrates with various third-party services to provide comprehensive solutions:
          </Typography>
          <List>
            {[
              "BBPS (Bharat Bill Payment System) for utility payments",
              "Banking partners and payment gateways",
              "TBO (Travel Business Operations) for travel services",
              "Cloud service providers for data storage",
              "Analytics providers for service improvement"
            ].map((item, index) => (
              <ListItem key={index}>
                <ListItemIcon>
                  <CheckCircleIcon sx={{ color: '#667eea' }} />
                </ListItemIcon>
                <ListItemText primary={item} />
              </ListItem>
            ))}
          </List>
          <Typography variant="body2" sx={{ mt: 2, color: 'text.secondary', fontStyle: 'italic' }}>
            Each third-party service has its own privacy policy. We recommend reviewing their policies to understand how they handle your data.
          </Typography>
        </Paper>

        {/* Children's Privacy */}
        <Paper elevation={3} sx={{ p: { xs: 3, md: 4 }, mb: 4, borderRadius: 3, bgcolor: '#fff3e0' }}>
          <Typography variant="h5" gutterBottom fontWeight="bold" sx={{ color: '#e65100', mb: 2 }}>
            Children's Privacy
          </Typography>
          <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
            Our services are not intended for individuals under the age of 18. We do not knowingly collect personal information from children. If you are a parent or guardian and believe your child has provided us with personal information, please contact us immediately, and we will take steps to remove such information.
          </Typography>
        </Paper>

        {/* Changes to Policy */}
        <Paper elevation={3} sx={{ p: { xs: 3, md: 4 }, mb: 4, borderRadius: 3 }}>
          <Typography variant="h5" gutterBottom fontWeight="bold" sx={{ color: '#2a5298', mb: 2 }}>
            Changes to This Privacy Policy
          </Typography>
          <Typography variant="body1" sx={{ lineHeight: 1.8 }}>
            We may update this Privacy Policy periodically to reflect changes in our practices, technology, legal requirements, or other factors. We will notify you of significant changes through email or prominent notices on our platform. Your continued use of our services after such modifications constitutes acceptance of the updated policy.
          </Typography>
        </Paper>

        {/* Contact Section */}
        <Paper 
          elevation={6}
          sx={{ 
            p: { xs: 3, md: 5 }, 
            borderRadius: 4,
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white'
          }}
        >
          <Typography variant={isMobile ? "h5" : "h4"} gutterBottom fontWeight="bold" textAlign="center" sx={{ mb: 4 }}>
            Contact Us
          </Typography>
          <Typography variant="body1" paragraph textAlign="center" sx={{ mb: 4, opacity: 0.95 }}>
            If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:
          </Typography>
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <EmailIcon sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="subtitle2" sx={{ opacity: 0.9, mb: 0.5 }}>
                  Email
                </Typography>
                <Typography variant="body1" fontWeight="bold">
                  contact@startlyecosystem.com
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.8, mt: 0.5 }}>
                  We reply within 24 hours
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <PhoneIcon sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="subtitle2" sx={{ opacity: 0.9, mb: 0.5 }}>
                  Phone
                </Typography>
                <Typography variant="body1" fontWeight="bold">
                  +91-9876543210
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.8, mt: 0.5 }}>
                  Mon-Fri, 9:00 AM - 6:00 PM IST
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box sx={{ textAlign: 'center' }}>
                <InfoIcon sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="subtitle2" sx={{ opacity: 0.9, mb: 0.5 }}>
                  Address
                </Typography>
                <Typography variant="body2" fontWeight="600" sx={{ px: { xs: 2, md: 0 } }}>
                  2nd Floor, Golden Empire, Baner
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                  Pune, Maharashtra 411045
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Paper>

        {/* Footer */}
        <Box sx={{ textAlign: 'center', mt: 4, color: 'white' }}>
          <Typography variant="body2" sx={{ opacity: 0.9 }}>
            © 2024 Startly Ecosystem Pvt. Ltd. All rights reserved.
          </Typography>
          <Typography variant="caption" sx={{ opacity: 0.7, display: 'block', mt: 1 }}>
            This privacy policy is effective as of {lastUpdated}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Privacypolicystartly;