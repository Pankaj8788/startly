import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  TextField,
  Grid,
  Alert,
  CircularProgress,
  Card,
  CardContent,
  Chip,
  Divider,
  Step,
  StepLabel,
  Stepper,
  Container,
  Fade,
  Zoom,
  Slide,
  alpha,
  useTheme
} from '@mui/material';
import QrCodeIcon from '@mui/icons-material/QrCode';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import PersonIcon from '@mui/icons-material/Person';
import DownloadIcon from '@mui/icons-material/Download';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const GenerateStaticDynamicQR = () => {
  const [qrType, setQrType] = useState(''); // 'static' or 'dynamic'
  const [userRole, setUserRole] = useState('');
  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [error, setError] = useState('');
  const [qrData, setQrData] = useState(null);
  const [activeStep, setActiveStep] = useState(0);
  const theme = useTheme();

  // Update active step based on form progress
  useEffect(() => {
    if (qrType && userRole && selectedUserId && (qrType === 'static' || (qrType === 'dynamic' && amount && parseFloat(amount) >= 100))) {
      setActiveStep(2);
    } else if (qrType) {
      setActiveStep(1);
    } else {
      setActiveStep(0);
    }
  }, [qrType, userRole, selectedUserId, amount]);

  // Download QR Code function
  const downloadQR = () => {
    if (!qrData || !qrData.data.qrCode) {
      setError('No QR code available to download');
      return;
    }

    try {
      // Create a link element
      const link = document.createElement('a');
      
      // Convert base64 to blob
      const base64Data = qrData.data.qrCode;
      const byteCharacters = atob(base64Data);
      const byteNumbers = new Array(byteCharacters.length);
      
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      
      const byteArray = new Uint8Array(byteNumbers);
      const blob = new Blob([byteArray], { type: 'image/png' });
      
      // Create download URL
      const url = URL.createObjectURL(blob);
      
      // Generate professional filename
      const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
      const qrTypeText = qrData.type.toLowerCase();
      const amountText = qrData.amount ? `_${qrData.amount}INR` : '';
      const filename = `iPaisa_${qrTypeText}_QR${amountText}_${timestamp}.png`;
      
      // Set download attributes
      link.href = url;
      link.download = filename;
      link.style.display = 'none';
      
      // Trigger download
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Clean up URL
      URL.revokeObjectURL(url);
      
    } catch (err) {
      setError('Failed to download QR code. Please try again.');
    }
  };

  // Fetch users based on selected role
  const fetchUsers = async (role) => {
    try {
      setLoadingUsers(true);
      setError('');
      
      const jwtToken = sessionStorage.getItem("jwtToken");
      if (!jwtToken) {
        throw new Error("JWT token not found");
      }

      // Convert role to API format
      const roleParam = role === 'Area Distributor' ? 'AREADISTRIBUTOR' : 'RETAILER';
      
      const response = await fetch(
        `https://testapi.ipaisa.co.in/myapp/admin/getAllPartner?userrole=${roleParam}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch users: ${response.statusText}`);
      }

      const userData = await response.json();
      setUsers(userData || []);
      setSelectedUserId(''); // Reset selected user
    } catch (err) {
      setError(err.message || "Failed to fetch users");
      setUsers([]);
    } finally {
      setLoadingUsers(false);
    }
  };

  // Handle role change
  const handleRoleChange = (event) => {
    const role = event.target.value;
    setUserRole(role);
    if (role) {
      fetchUsers(role);
    } else {
      setUsers([]);
      setSelectedUserId('');
    }
  };

  // Generate QR Code (handles both static and dynamic)
  const generateQR = async () => {
    if (!selectedUserId) {
      setError('Please select a user');
      return;
    }
    
    if (qrType === 'dynamic' && (!amount || parseFloat(amount) < 100)) {
      setError('Please enter a valid amount for Dynamic QR. Minimum amount is ₹100');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      const jwtToken = sessionStorage.getItem("jwtToken");
      if (!jwtToken) {
        throw new Error("JWT token not found");
      }

      let response;
      
      if (qrType === 'static') {
        response = await fetch(
          `https://testapi.ipaisa.co.in/myapp/auth/setu/generateStaticQr?userId=${selectedUserId}`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${jwtToken}`,
            },
            body: ''
          }
        );
      } else {
        response = await fetch(
          `https://testapi.ipaisa.co.in/myapp/auth/setu/generateDynamicQr?userId=${selectedUserId}`,
          {
            method: "POST",
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${jwtToken}`,
            },
            body: JSON.stringify({
              amount: parseFloat(amount)
            })
          }
        );
      }

      if (!response.ok) {
        // Try to parse error response
        let errorMessage = `Failed to generate ${qrType} QR`;
        try {
          const errorData = await response.json();
          if (errorData.body && errorData.body.message) {
            errorMessage = errorData.body.message;
          } else if (errorData.message) {
            errorMessage = errorData.message;
          } else {
            errorMessage = `${errorMessage}: ${response.statusText}`;
          }
        } catch (parseError) {
          errorMessage = `${errorMessage}: ${response.statusText}`;
        }
        throw new Error(errorMessage);
      }

      const qrResponse = await response.json();
      
      // Check if response contains error even with 200 status
      if (qrResponse.statusCode === 'INTERNAL_SERVER_ERROR' || qrResponse.statusCodeValue === 500) {
        const errorMessage = qrResponse.body?.message || 'Internal Server Error occurred while generating QR code';
        throw new Error(errorMessage);
      }
      
      setQrData({ 
        type: qrType === 'static' ? 'Static' : 'Dynamic', 
        data: qrResponse, 
        amount: qrType === 'dynamic' ? amount : null 
      });
      setActiveStep(3);
    } catch (err) {
      // Handle different types of errors
      let userFriendlyError = err.message;
      
      if (err.message.includes('Internal Server Error')) {
        userFriendlyError = 'Server error occurred while generating QR code. Please try again later or contact support.';
      } else if (err.message.includes('Failed to fetch')) {
        userFriendlyError = 'Network error. Please check your internet connection and try again.';
      } else if (err.message.includes('JWT token not found')) {
        userFriendlyError = 'Session expired. Please login again.';
      }
      
      setError(userFriendlyError);
    } finally {
      setLoading(false);
    }
  };

  // Reset form when QR type changes
  const handleQrTypeChange = (type) => {
    setQrType(type);
    setUserRole('');
    setUsers([]);
    setSelectedUserId('');
    setAmount('');
    setError('');
    setQrData(null);
    setActiveStep(0);
  };

  const steps = [
    'Select QR Type',
    'Provide Details',
    'Generate QR Code',
    'Download QR Code'
  ];

  return (
    <Box sx={{ 
      minHeight: '100vh',
      backgroundColor: '#f8fafc',
      py: 4,
      marginTop: '3%',
    }}>
      <Container maxWidth="lg">
        {/* Header Section */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography 
            variant="h3" 
            component="h1" 
            gutterBottom 
            sx={{ 
              fontWeight: '700', 
              color: '#1a202c',
              mb: 2,
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              backgroundClip: 'text',
              textFillColor: 'transparent',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            PinnacleQR Code Generator
          </Typography>
          <Typography variant="h6" sx={{ color: '#718096', maxWidth: '600px', mx: 'auto' }}>
            Create static or dynamic QR codes for your business transactions
          </Typography>
        </Box>

        {/* Progress Stepper */}
        <Box sx={{ mb: 6, px: 2 }}>
          <Stepper activeStep={activeStep} alternativeLabel>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel 
                  sx={{
                    '& .MuiStepLabel-label': {
                      fontWeight: 600,
                      color: '#4a5568',
                      '&.Mui-completed': { color: '#48bb78' },
                      '&.Mui-active': { color: '#667eea', fontWeight: 700 }
                    }
                  }}
                >
                  {label}
                </StepLabel>
              </Step>
            ))}
          </Stepper>
        </Box>

        {/* Main Content Card */}
        <Card 
          sx={{ 
            borderRadius: 4, 
            boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
            overflow: 'visible',
            background: 'linear-gradient(to bottom, #ffffff, #f8fafc)',
            border: '1px solid',
            borderColor: alpha(theme.palette.primary.main, 0.1)
          }}
        >
          <CardContent sx={{ p: 4 }}>
            {/* Error Display */}
            {error && (
              <Alert 
                severity="error" 
                sx={{ mb: 4, borderRadius: 3 }}
                onClose={() => setError('')}
              >
                {error}
              </Alert>
            )}

            {/* Step 1: QR Type Selection */}
            <Fade in={activeStep >= 0} timeout={500}>
              <Box sx={{ mb: 6 }}>
                <Typography variant="h5" gutterBottom sx={{ 
                  fontWeight: '600', 
                  color: '#2d3748', 
                  mb: 4,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2
                }}>
                  <Box sx={{ 
                    width: 36, 
                    height: 36, 
                    borderRadius: '50%', 
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontWeight: 'bold',
                    fontSize: '1rem'
                  }}>
                    1
                  </Box>
                  Select QR Code Type
                </Typography>
                
                <Grid container spacing={3} sx={{ mb: 2 }}>
                  <Grid item xs={12} md={6}>
                    <Card 
                      elevation={qrType === 'static' ? 6 : 2}
                      sx={{ 
                        cursor: 'pointer',
                        borderRadius: 3,
                        p: 3,
                        height: '100%',
                        border: qrType === 'static' ? '2px solid' : '2px solid transparent',
                        borderColor: qrType === 'static' ? 'primary.main' : 'transparent',
                        transition: 'all 0.3s ease',
                        background: qrType === 'static' 
                          ? 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)'
                          : '#ffffff',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: '0 12px 24px rgba(0,0,0,0.12)',
                        }
                      }}
                      onClick={() => handleQrTypeChange('static')}
                    >
                      <Box sx={{ textAlign: 'center' }}>
                        <Box sx={{
                          width: 70,
                          height: 70,
                          borderRadius: '50%',
                          background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mx: 'auto',
                          mb: 2
                        }}>
                          <QrCodeIcon sx={{ fontSize: 35, color: '#4a5568' }} />
                        </Box>
                        <Typography variant="h6" sx={{ fontWeight: '600', mb: 1, color: '#2d3748' }}>
                          Static QR Code
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#718096', mb: 2 }}>
                          Generate a fixed QR code for receiving payments without a specific amount
                        </Typography>
                        {qrType === 'static' && (
                          <Chip 
                            icon={<CheckCircleIcon />} 
                            label="Selected" 
                            color="primary" 
                            size="small" 
                            variant="outlined"
                          />
                        )}
                      </Box>
                    </Card>
                  </Grid>
                  
                  <Grid item xs={12} md={6}>
                    <Card 
                      elevation={qrType === 'dynamic' ? 6 : 2}
                      sx={{ 
                        cursor: 'pointer',
                        borderRadius: 3,
                        p: 3,
                        height: '100%',
                        border: qrType === 'dynamic' ? '2px solid' : '2px solid transparent',
                        borderColor: qrType === 'dynamic' ? 'primary.main' : 'transparent',
                        transition: 'all 0.3s ease',
                        background: qrType === 'dynamic' 
                          ? 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)'
                          : '#ffffff',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: '0 12px 24px rgba(0,0,0,0.12)',
                        }
                      }}
                      onClick={() => handleQrTypeChange('dynamic')}
                    >
                      <Box sx={{ textAlign: 'center' }}>
                        <Box sx={{
                          width: 70,
                          height: 70,
                          borderRadius: '50%',
                          background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mx: 'auto',
                          mb: 2
                        }}>
                          <AccountBalanceWalletIcon sx={{ fontSize: 35, color: '#4a5568' }} />
                        </Box>
                        <Typography variant="h6" sx={{ fontWeight: '600', mb: 1, color: '#2d3748' }}>
                          Dynamic QR Code
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#718096', mb: 2 }}>
                          Generate a QR code with a specific amount for immediate payment collection
                        </Typography>
                        {qrType === 'dynamic' && (
                          <Chip 
                            icon={<CheckCircleIcon />} 
                            label="Selected" 
                            color="primary" 
                            size="small" 
                            variant="outlined"
                          />
                        )}
                      </Box>
                    </Card>
                  </Grid>
                </Grid>
              </Box>
            </Fade>

            {/* Step 2: User Selection (only show if QR type is selected) */}
            {qrType && (
              <Slide in={qrType !== ''} direction="up" timeout={500}>
                <Box sx={{ mb: 6 }}>
                  <Typography variant="h5" gutterBottom sx={{ 
                    fontWeight: '600', 
                    color: '#2d3748', 
                    mb: 4,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2
                  }}>
                    <Box sx={{ 
                      width: 36, 
                      height: 36, 
                      borderRadius: '50%', 
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontWeight: 'bold',
                      fontSize: '1rem'
                    }}>
                      2
                    </Box>
                    Provide User Details
                  </Typography>
                  
                  <Grid container spacing={3}>
                    {/* User Role Selection */}
                    <Grid item xs={12} md={6}>
                      <FormControl fullWidth>
                        <InputLabel>Select User Role</InputLabel>
                        <Select
                          value={userRole}
                          onChange={handleRoleChange}
                          label="Select User Role"
                          sx={{ borderRadius: 3 }}
                        >
                          <MenuItem value="Area Distributor">Area Distributor</MenuItem>
                          <MenuItem value="Retailer">Retailer</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>

                    {/* User Selection */}
                    <Grid item xs={12} md={6}>
                      <FormControl fullWidth disabled={!userRole || loadingUsers}>
                        <InputLabel>Select User</InputLabel>
                        <Select
                          value={selectedUserId}
                          onChange={(e) => setSelectedUserId(e.target.value)}
                          label="Select User"
                          sx={{ borderRadius: 3 }}
                        >
                          {loadingUsers ? (
                            <MenuItem disabled>
                              <CircularProgress size={20} sx={{ mr: 1 }} />
                              Loading users...
                            </MenuItem>
                          ) : (
                            users.map((user) => (
                              <MenuItem key={user.userId} value={user.userId}>
                                {user.Name} ({user.userId})
                              </MenuItem>
                            ))
                          )}
                        </Select>
                      </FormControl>
                    </Grid>

                    {/* Amount Input for Dynamic QR only */}
                    {qrType === 'dynamic' && (
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          label="Enter Amount (Min ₹100)"
                          type="number"
                          value={amount}
                          onChange={(e) => {
                            const value = e.target.value;
                            // Only allow whole numbers (no decimals)
                            if (value === '' || /^\d+$/.test(value)) {
                              setAmount(value);
                            }
                          }}
                          placeholder="Enter amount for Dynamic QR (Minimum ₹100)"
                          inputProps={{ 
                            min: 100, 
                            step: 1,
                            pattern: "[0-9]*"
                          }}
                          error={amount && parseFloat(amount) < 100}
                          helperText={amount && parseFloat(amount) < 100 ? "Minimum amount is ₹100" : ""}
                          sx={{ borderRadius: 3 }}
                        />
                      </Grid>
                    )}
                  </Grid>
                </Box>
              </Slide>
            )}

            {/* Step 3: Generate Button (only show if all required fields are filled) */}
            {qrType && userRole && selectedUserId && (qrType === 'static' || (qrType === 'dynamic' && amount && parseFloat(amount) >= 100)) && (
              <Fade in={activeStep >= 2} timeout={500}>
                <Box sx={{ textAlign: 'center', mb: 6 }}>
                  <Button
                    variant="contained"
                    size="large"
                    onClick={generateQR}
                    disabled={loading}
                    endIcon={!loading && <ArrowForwardIcon />}
                    sx={{ 
                      minWidth: 220, 
                      py: 1.5,
                      px: 4,
                      fontSize: '1.1rem',
                      fontWeight: 600,
                      borderRadius: 3,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      boxShadow: '0 4px 14px rgba(102, 126, 234, 0.4)',
                      '&:hover': {
                        boxShadow: '0 6px 20px rgba(102, 126, 234, 0.6)',
                        background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)',
                      }
                    }}
                  >
                    {loading ? (
                      <CircularProgress size={24} sx={{ mr: 1 }} />
                    ) : null}
                    {loading ? 'Generating...' : `Generate ${qrType === 'static' ? 'Static' : 'Dynamic'} QR`}
                  </Button>
                </Box>
              </Fade>
            )}

            {/* QR Code Display */}
            {qrData && qrData.data && qrData.data.qrCode && (
              <Zoom in={qrData !== null} timeout={600}>
                <Box sx={{ 
                  textAlign: 'center', 
                  p: 4, 
                  background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)',
                  borderRadius: 3,
                  border: '1px solid',
                  borderColor: alpha(theme.palette.primary.main, 0.1)
                }}>
                  <Typography variant="h4" sx={{ 
                    fontWeight: '700', 
                    color: '#2d3748',
                    mb: 3,
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    backgroundClip: 'text',
                    textFillColor: 'transparent',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}>
                    {qrData.type} QR Code Generated!
                  </Typography>
                  
                  {/* QR Code Image Display */}
                  {qrData.data.qrCode && (
                    <Box sx={{ 
                      display: 'flex', 
                      flexDirection: 'column',
                      alignItems: 'center',
                      mb: 4
                    }}>
                      <Box sx={{ 
                        p: 3,
                        background: 'white',
                        borderRadius: 3,
                        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                        border: '1px solid #e2e8f0',
                        mb: 3,
                        display: 'inline-block'
                      }}>
                        <img 
                          src={`data:image/png;base64,${qrData.data.qrCode}`}
                          alt="QR Code"
                          style={{
                            width: '220px',
                            height: '220px',
                            objectFit: 'contain'
                          }}
                        />
                      </Box>
                      
                      {/* Amount Display */}
                      {qrData.data.amount > 0 && (
                        <Box sx={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 1,
                          background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
                          color: 'white',
                          px: 3,
                          py: 1.5,
                          borderRadius: 3,
                          fontWeight: 'bold',
                          fontSize: '1.1rem',
                          mb: 3
                        }}>
                          <AccountBalanceWalletIcon sx={{ fontSize: 20 }} />
                          Amount: ₹{qrData.data.amount}
                        </Box>
                      )}
                      
                      {/* Professional Download Button */}
                      <Button
                        variant="contained"
                        size="large"
                        onClick={downloadQR}
                        startIcon={<DownloadIcon />}
                        sx={{
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          color: 'white',
                          fontWeight: 'bold',
                          px: 4,
                          py: 1.5,
                          borderRadius: 3,
                          textTransform: 'none',
                          fontSize: '1rem',
                          boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)',
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)',
                            boxShadow: '0 12px 35px rgba(102, 126, 234, 0.4)',
                            transform: 'translateY(-2px)'
                          },
                        }}
                      >
                        Download QR Code
                      </Button>
                    </Box>
                  )}
                </Box>
              </Zoom>
            )}
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default GenerateStaticDynamicQR;