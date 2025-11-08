import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Grid,
  Alert,
  CircularProgress,
} from '@mui/material';
import { toast } from 'react-toastify';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import QrCodeIcon from '@mui/icons-material/QrCode';

const QrPaymentComponent = ({ 
  fetchWalletBalance,
  setQrPaymentSuccess,
  setQrPaymentFailed,
  setQrTransactionData 
}) => {
  const [qrAmount, setQrAmount] = useState('');
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [qrLoading, setQrLoading] = useState(false);
  const [qrData, setQrData] = useState(null);
  const [qrPollingActive, setQrPollingActive] = useState(false);
  const [qrPollingInterval, setQrPollingInterval] = useState(null);
  const [error, setError] = useState('');

  // Cleanup polling on component unmount
  useEffect(() => {
    return () => {
      if (qrPollingInterval) {
        clearInterval(qrPollingInterval);
      }
    };
  }, [qrPollingInterval]);

  const generateDynamicQR = async () => {
    const userId = sessionStorage.getItem("userId");

    if (!qrAmount || parseFloat(qrAmount) < 100) {
      setError('Please enter a valid amount for QR Payments. Minimum amount is ₹100');
      return;
    }
    try {
      setQrLoading(true);
      setError('');
      const jwtToken = sessionStorage.getItem("jwtToken");
      if (!jwtToken) {
        throw new Error("JWT token not found");
      }

      const response = await fetch(
        `https://testapi.ipaisa.co.in/myapp/auth/setu/generateDynamicQr?userId=${userId}`,
        {
          method: "POST",
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${jwtToken}`,
          },
          body: JSON.stringify({
            amount: parseFloat(qrAmount)
          })
        }
      );

      if (!response.ok) {
        let errorMessage = "Failed to generate Dynamic QR";
        try {
          const errorData = await response.json();
          if (errorData.body && errorData.body.message) {
            errorMessage = errorData.body.message;
          } else if (errorData.message) {
            errorMessage = errorData.message;
          }
        } catch (parseError) {
          errorMessage = `${errorMessage}: ${response.statusText}`;
        }
        throw new Error(errorMessage);
      }

      const qrResponse = await response.json();
      setQrData(qrResponse);
      
      // Extract and store referenceId for transaction status checking
      if (qrResponse.referenceId) {
        console.log("QR referenceId:", qrResponse.referenceId);
        // Store referenceId for later use in transaction status checking
        sessionStorage.setItem("qrReferenceId", qrResponse.referenceId);
        
        // Start automatic polling for transaction status
        startQRPolling(qrResponse.referenceId);
      }
      
      toast.success("Dynamic QR Code generated successfully! Waiting for payment...");
    } catch (err) {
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
      setQrLoading(false);
    }
  };

  const getDyQRTransactionStatus = async (referenceId) => {
    try {
      const jwtToken = sessionStorage.getItem("jwtToken");
      if (!jwtToken) {
        throw new Error("JWT token not found");
      }

      const response = await fetch(
        `https://testapi.ipaisa.co.in/myapp/auth/setu/getDyQRTransactionStatus?txnId=${referenceId}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          }
        }
      );

      if (!response.ok) {
        let errorMessage = "Failed to check QR transaction status";
        try {
          const errorData = await response.json();
          if (errorData.body && errorData.body.message) {
            errorMessage = errorData.body.message;
          } else if (errorData.message) {
            errorMessage = errorData.message;
          }
        } catch (parseError) {
          errorMessage = `${errorMessage}: ${response.statusText}`;
        }
        throw new Error(errorMessage);
      }

      const statusResponse = await response.json();
      console.log("QR Transaction Status Response:", statusResponse);
      return statusResponse;
    } catch (err) {
      console.error("Error checking QR transaction status:", err);
      throw err;
    }
  };

  // Start polling for QR transaction status
  const startQRPolling = (referenceId) => {
    if (qrPollingInterval) {
      clearInterval(qrPollingInterval);
    }
    
    setQrPollingActive(true);
    console.log("Starting QR polling for referenceId:", referenceId);
    
    const intervalId = setInterval(async () => {
      try {
        const statusResponse = await getDyQRTransactionStatus(referenceId);
        console.log("Polling response:", statusResponse);
        
        // Check if transaction is successful - handle nested response structure
        if (statusResponse && statusResponse.body && statusResponse.body.data && statusResponse.body.data.status) {
          const status = statusResponse.body.data.status.toLowerCase();
          const transactionData = statusResponse.body.data;
          
          if (status === 'success') {
            // Transaction successful
            clearInterval(intervalId);
            setQrPollingActive(false);
            setQrPollingInterval(null);
            
            // Show professional success popup
            setQrTransactionData(transactionData);
            setQrPaymentSuccess(true);
            setQrPaymentFailed(false);
            
            // Refresh wallet balance
            await fetchWalletBalance();
            
            // Reset QR data
            setQrData(null);
            setQrAmount('');
            
          } else if (status === 'failed') {
            // Transaction failed
            clearInterval(intervalId);
            setQrPollingActive(false);
            setQrPollingInterval(null);
            
            // Show professional failure popup
            setQrTransactionData(transactionData);
            setQrPaymentFailed(true);
            setQrPaymentSuccess(false);
            
            // Reset QR data
            setQrData(null);
            setQrAmount('');
          }
          // If status is 'pending' or other, continue polling
        }
      } catch (error) {
        console.error("Error during QR polling:", error);
        // Continue polling even if there's an error, unless it's a critical error
        if (error.message.includes('JWT token not found')) {
          clearInterval(intervalId);
          setQrPollingActive(false);
          setQrPollingInterval(null);
          toast.error("Session expired. Please login again.");
        }
      }
    }, 3000); // Poll every 3 seconds
    
    setQrPollingInterval(intervalId);
    
    // Auto-stop polling after 10 minutes (600 seconds) to prevent infinite polling
    setTimeout(() => {
      if (intervalId) {
        clearInterval(intervalId);
        setQrPollingActive(false);
        setQrPollingInterval(null);
        console.log("QR polling stopped after 10 minutes timeout");
        toast.info("QR code expired. Please generate a new QR code.");
      }
    }, 600000);
  };

  // Stop QR polling
  const stopQRPolling = () => {
    if (qrPollingInterval) {
      clearInterval(qrPollingInterval);
      setQrPollingInterval(null);
    }
    setQrPollingActive(false);
    console.log("QR polling stopped manually");
  };

  return (
    <Grid container spacing={2}>
      {/* Amount Input (Centered) */}
      <Grid item xs={12}>
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Box sx={{ width: { xs: '100%', sm: '70%', md: '50%' } }}>
            <TextField
              fullWidth
              label="Enter Amount"
              type="text"
              value={qrAmount}
              onChange={(e) => {
                const value = e.target.value.replace(/[^0-9]/g, '');
                // remove leading zeros
                const normalized = value.replace(/^0+(?!$)/, '');
                setQrAmount(normalized);
              }}
              placeholder="Enter amount for QR Payment"
              inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }}
              InputProps={{
                startAdornment: <AccountBalanceWalletIcon sx={{ mr: 1, color: '#666' }} />
              }}
            />
          </Box>
        </Box>
      </Grid>

      {/* Error Display */}
      {error && (
        <Grid item xs={12}>
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Box sx={{ width: { xs: '100%', sm: '70%', md: '50%' } }}>
              <Alert 
                severity="error" 
                sx={{ mb: 2, borderRadius: 3 }}
                onClose={() => setError('')}
              >
                {error}
              </Alert>
            </Box>
          </Box>
        </Grid>
      )}

      {/* Actions: Cancel (always visible) and Pay Now */}
      <Grid item xs={12}>
        <Box display="flex" justifyContent="center" gap={2} mt={2}>
          <Button
            variant="outlined"
            color="error"
            onClick={() => { setQrAmount(''); setQrData(null); setError(''); }}
            disabled={qrLoading}
            sx={{ px: 4, py: 1.5, borderRadius: 2, fontWeight: 'bold' }}
          >
            Cancel
          </Button>
          {!(qrData && qrData.qrCode) && (
            <Button
              variant="contained"
              size="large"
              onClick={generateDynamicQR}
              disabled={!qrAmount || qrLoading}
              sx={{
                backgroundColor: '#027BFE',
                '&:hover': { backgroundColor: '#0056b3' },
                px: 4,
                py: 1.5,
                borderRadius: 2,
                fontSize: '1.1rem',
                fontWeight: 'bold'
              }}
            >
              {qrLoading ? (
                <CircularProgress size={24} sx={{ mr: 1 }} />
              ) : (
                <QrCodeIcon sx={{ mr: 1 }} />
              )}
              {qrLoading ? 'Generating...' : 'Pay Now'}
            </Button>
          )}
        </Box>
      </Grid>
      {/* QR Code Display */}
      {qrData && qrData.qrCode && (
        <Grid item xs={12}>
          <Box sx={{ 
            textAlign: 'center', 
            mt: 3,
            p: 3,
            border: '2px solid #e9ecef',
            borderRadius: 3,
            backgroundColor: '#f8f9fa'
          }}>
            <Typography variant="h5" sx={{ 
              fontWeight: 'bold', 
              color: '#2D3748',
              mb: 2
            }}>
              QR Code Generated Successfully!
            </Typography>
            
            {/* Polling Status Indicator */}
            {qrPollingActive && (
              <Box sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 1,
                mb: 3,
                p: 2,
                backgroundColor: '#e3f2fd',
                borderRadius: 2,
                border: '1px solid #2196f3'
              }}>
                <CircularProgress size={20} sx={{ color: '#2196f3' }} />
                <Typography sx={{ 
                  color: '#1976d2', 
                  fontWeight: 'medium',
                  fontSize: '0.95rem'
                }}>
                  Waiting for payment...
                </Typography>
              </Box>
            )}
            
            {/* QR Code Image */}
            <Box sx={{ 
              display: 'flex', 
              justifyContent: 'center', 
              mb: 3,
              p: 2,
              background: 'white',
              borderRadius: 2,
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
            }}>
              <img 
                src={`data:image/png;base64,${qrData.qrCode}`}
                alt="Dynamic QR Code"
                style={{
                  maxWidth: '200px',
                  maxHeight: '200px',
                  width: 'auto',
                  height: 'auto'
                }}
              />
            </Box>
            
            {/* QR Details */}
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {qrData.amount > 0 && (
                <Box sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1,
                  background: 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)',
                  color: 'white',
                  px: 3,
                  py: 1,
                  borderRadius: 3,
                  fontWeight: 'bold',
                  fontSize: '1.1rem',
                  mx: 'auto'
                }}>
                  <AccountBalanceWalletIcon sx={{ fontSize: 20 }} />
                  Amount: ₹{qrData.amount}
                </Box>
              )}
            </Box>
          </Box>
        </Grid>
      )}
    </Grid>
  );
};

export default QrPaymentComponent;
