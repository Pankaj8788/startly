// import { Box } from '@mui/material'
// import React from 'react'

// const FaqS = () => {
//   return (
//     <Box>FaqS</Box>
//   )
// }

// export default FaqS

import React, { useState } from 'react';
import { 
  Box, 
  Container, 
  Typography, 
  Accordion, 
  AccordionSummary, 
  AccordionDetails,
  Paper
} from '@mui/material';

const FaqS = () => {
  const [expanded, setExpanded] = useState(false);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const faqs = [
    {
      id: 'faq1',
      question: 'What services does Startly Ecosystem offer?',
      answer: 'Startly Ecosystem provides a comprehensive suite of services including fintech solutions, API integrations, payment gateways, digital banking services, and business management tools. We empower startups and enterprises with cutting-edge technology to scale their operations efficiently.'
    },
    {
      id: 'faq2',
      question: 'How can I become a Startly partner?',
      answer: 'Becoming a Startly partner is easy! Simply navigate to our Partnership page, fill out the application form with your business details, and our team will review your application. We typically respond within 2-3 business days. Partners gain access to exclusive APIs, dedicated support, and revenue-sharing opportunities.'
    },
    {
      id: 'faq3',
      question: 'Is there any integration cost for APIs?',
      answer: 'We offer flexible pricing models for our APIs. Basic integration is free for startups with limited transactions. As your business grows, we have tiered pricing based on API calls and features. Enterprise clients can contact our sales team for custom pricing packages tailored to their needs.'
    },
    {
      id: 'faq4',
      question: 'How secure are the transactions?',
      answer: 'Security is our top priority. All transactions are encrypted using industry-standard SSL/TLS protocols. We are PCI DSS compliant, implement multi-factor authentication, and conduct regular security audits. Our infrastructure is built on secure cloud platforms with 99.9% uptime and comprehensive data protection measures.'
    },
    {
      id: 'faq5',
      question: 'How to contact support?',
      answer: 'Our support team is available 24/7 to assist you. You can reach us via email at support@startly.com, call our hotline at +1-800-STARTLY, or use the live chat feature on our website. For technical issues, you can also submit a ticket through our support portal for priority assistance.'
    }
  ];

  return (
    <Box
      sx={{
        py: { xs: 8, md: 12 },
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
          pointerEvents: 'none'
        }
      }}
    id='faqs'
    >
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography
            variant="overline"
            sx={{
              color: 'rgba(255,255,255,0.9)',
              letterSpacing: 2,
              fontWeight: 600,
              fontSize: '0.875rem',
              mb: 2,
              display: 'block'
            }}
          >
            SUPPORT
          </Typography>
          <Typography
            variant="h2"
            sx={{
              color: '#fff',
              fontWeight: 700,
              mb: 2,
              fontSize: { xs: '2rem', md: '2.75rem' }
            }}
          >
            Frequently Asked Questions
          </Typography>
          <Typography
            variant="h6"
            sx={{
              color: 'rgba(255,255,255,0.85)',
              maxWidth: 600,
              mx: 'auto',
              fontWeight: 400,
              lineHeight: 1.6
            }}
          >
            Find answers to common questions about our services, partnerships, and support
          </Typography>
        </Box>

        {/* FAQ Accordions */}
        <Box sx={{ maxWidth: 900, mx: 'auto' }}>
          {faqs.map((faq, index) => (
            <Accordion
              key={faq.id}
              expanded={expanded === faq.id}
              onChange={handleChange(faq.id)}
              sx={{
                mb: 2,
                borderRadius: '16px !important',
                overflow: 'hidden',
                boxShadow: expanded === faq.id 
                  ? '0 8px 32px rgba(0,0,0,0.2)' 
                  : '0 4px 20px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease',
                '&:before': {
                  display: 'none'
                },
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.15)'
                },
                backgroundColor: '#fff'
              }}
            >
              <AccordionSummary
                expandIcon={
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      background: expanded === faq.id 
                        ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                        : 'rgba(102, 126, 234, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      transition: 'all 0.3s ease',
                      transform: expanded === faq.id ? 'rotate(180deg)' : 'rotate(0deg)'
                    }}
                  >
                    <Box
                      sx={{
                        width: 0,
                        height: 0,
                        borderLeft: '6px solid transparent',
                        borderRight: '6px solid transparent',
                        borderTop: expanded === faq.id 
                          ? '8px solid #fff' 
                          : '8px solid #667eea',
                        transition: 'all 0.3s ease'
                      }}
                    />
                  </Box>
                }
                sx={{
                  py: 2.5,
                  px: 3,
                  '& .MuiAccordionSummary-content': {
                    my: 1
                  }
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
                  <Box
                    sx={{
                      minWidth: 40,
                      height: 40,
                      borderRadius: '12px',
                      background: expanded === faq.id
                        ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                        : 'rgba(102, 126, 234, 0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      color: expanded === faq.id ? '#fff' : '#667eea',
                      fontSize: '1.1rem',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {index + 1}
                  </Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 600,
                      fontSize: { xs: '1rem', md: '1.15rem' },
                      color: expanded === faq.id ? '#667eea' : '#2d3748',
                      transition: 'color 0.3s ease'
                    }}
                  >
                    {faq.question}
                  </Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails
                sx={{
                  px: 3,
                  pb: 3,
                  pt: 0
                }}
              >
                <Box
                  sx={{
                    pl: 7,
                    pr: 2,
                    borderLeft: '3px solid',
                    borderImage: 'linear-gradient(180deg, #667eea 0%, #764ba2 100%) 1'
                  }}
                >
                  <Typography
                    sx={{
                      color: '#4a5568',
                      lineHeight: 1.8,
                      fontSize: '1rem'
                    }}
                  >
                    {faq.answer}
                  </Typography>
                </Box>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>

        {/* Bottom CTA */}
        <Paper
          elevation={0}
          sx={{
            mt: 8,
            p: 4,
            borderRadius: 4,
            background: 'rgba(255,255,255,0.95)',
            backdropFilter: 'blur(10px)',
            textAlign: 'center',
            border: '1px solid rgba(255,255,255,0.3)'
          }}
        >
          <Typography
            variant="h5"
            sx={{
              fontWeight: 600,
              mb: 1.5,
              color: '#2d3748'
            }}
          >
            Still have questions?
          </Typography>
          <Typography
            sx={{
              color: '#4a5568',
              mb: 3,
              fontSize: '1.05rem'
            }}
          >
            Our support team is here to help you 24/7
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Box
              component="button"
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 3,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: '#fff',
                border: 'none',
                fontWeight: 600,
                fontSize: '1rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)'
                }
              }}
            >
              Contact Support
            </Box>
            <Box
              component="button"
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 3,
                background: 'transparent',
                color: '#667eea',
                border: '2px solid #667eea',
                fontWeight: 600,
                fontSize: '1rem',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: 'rgba(102, 126, 234, 0.1)',
                  transform: 'translateY(-2px)'
                }
              }}
            >
              View Documentation
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default FaqS;