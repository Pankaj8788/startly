import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Grid,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from '@mui/material';
import { toast } from 'react-toastify';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import PersonIcon from '@mui/icons-material/Person';
import PaymentIcon from '@mui/icons-material/Payment';

const UpiCollectComponent = ({ 
  fetchWalletBalance,
  setUpiPaymentSuccess,
  setUpiPaymentFailed,
  setUpiTransactionData 
}) => {
  const [upiAmount, setUpiAmount] = useState('');
  const [customerVpa, setCustomerVpa] = useState('');
  const [upiLoading, setUpiLoading] = useState(false);
  const [upiCollectData, setUpiCollectData] = useState(null);
  const [upiPollingActive, setUpiPollingActive] = useState(false);
  const [upiPollingInterval, setUpiPollingInterval] = useState(null);
  const [upiCountdown, setUpiCountdown] = useState(0);
  const [error, setError] = useState('');
  const [apiError, setApiError] = useState(null);

  // Cleanup polling on component unmount
  useEffect(() => {
    return () => {
      if (upiPollingInterval) {
        clearInterval(upiPollingInterval);
      }
    };
  }, [upiPollingInterval]);

  // Countdown timer effect for UPI collect
  useEffect(() => {
    let countdownInterval;
    if (upiCountdown > 0 && upiCollectData) {
      countdownInterval = setInterval(() => {
        setUpiCountdown(prev => {
          if (prev <= 1) {
            stopUpiPolling();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    
    return () => {
      if (countdownInterval) {
        clearInterval(countdownInterval);
      }
    };
  }, [upiCountdown, upiCollectData]);

  // Format countdown time
  const formatCountdown = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  // Map error codes to user-friendly messages
  const getErrorMessage = (errorResponse) => {
    try {
      let parsedError = errorResponse;
      if (typeof errorResponse === 'string') {
        parsedError = JSON.parse(errorResponse);
      }

      const errorCode = parsedError?.body?.code || parsedError?.code;
      const errorDetail = parsedError?.body?.detail || parsedError?.detail || parsedError?.message;
      const traceId = parsedError?.body?.traceID || parsedError?.traceID;

      const errorMessages = {
        'internal-server-error': 'Server is temporarily unavailable. Please try again in a few minutes.',
        'invalid-request': 'Invalid request. Please check your UPI ID and amount.',
        'insufficient-balance': 'Insufficient balance in your account.',
        'invalid-vpa': 'Invalid UPI ID. Please check and try again.',
        'transaction-limit-exceeded': 'Transaction limit exceeded. Please try with a smaller amount.',
        'service-unavailable': 'UPI service is temporarily unavailable. Please try again later.',
        'timeout': 'Request timed out. Please try again.',
        'network-error': 'Network connection issue. Please check your internet and try again.'
      };

      const userMessage = errorMessages[errorCode] || errorDetail || 'An unexpected error occurred. Please try again.';
      
      return {
        message: userMessage,
        code: errorCode,
        traceId: traceId,
        isServerError: errorCode === 'internal-server-error' || parsedError?.statusCodeValue === 500
      };
    } catch (e) {
      return {
        message: 'An unexpected error occurred. Please try again.',
        code: 'unknown',
        traceId: null,
        isServerError: false
      };
    }
  };

  // UPI Collect API function
  const initiateUpiCollect = async () => {
    if (!upiAmount || parseFloat(upiAmount) < 1) {
      setError('Please enter a valid amount for UPI Payment. Minimum amount is ₹1');
      return;
    }
    
    if (!customerVpa || !customerVpa.includes('@')) {
      setError('Please enter a valid UPI ID (e.g., 8177819808-2@ybl)');
      return;
    }

    try {
      setUpiLoading(true);
      setError('');
      setApiError(null);
      const jwtToken = sessionStorage.getItem("jwtToken");
      if (!jwtToken) {
        throw new Error("JWT token not found");
      }

      const response = await fetch(
        'https://testapi.ipaisa.co.in/myapp/auth/setu/collect',
        {
          method: "POST",
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${jwtToken}`,
          },
          body: JSON.stringify({
            customerVpa: customerVpa,
            amount: parseFloat(upiAmount)
          })
        }
      );

      if (!response.ok) {
        let errorData;
        try {
          errorData = await response.json();
        } catch (parseError) {
          errorData = {
            message: `HTTP ${response.status}: ${response.statusText}`,
            statusCodeValue: response.status
          };
        }
        
        const errorInfo = getErrorMessage(errorData);
        setApiError(errorInfo);
        throw new Error(errorInfo.message);
      }

      const collectResponse = await response.json();
      console.log("UPI Collect Response:", collectResponse);
      
      setUpiCollectData(collectResponse);
      setApiError(null);
      
      // Start countdown timer
      if (collectResponse.expireAfter) {
        setUpiCountdown(collectResponse.expireAfter * 60);
      }
      
      // Start polling for transaction status
      if (collectResponse.refId) {
        startUpiPolling(collectResponse.refId);
      }
      
      toast.success("UPI collect request sent successfully! Please check your UPI app to approve the payment.");
    } catch (err) {
      console.error("UPI Collect Error:", err);
      
      if (err.message.includes('Failed to fetch')) {
        const networkError = {
          message: 'Network error. Please check your internet connection and try again.',
          code: 'network-error',
          traceId: null,
          isServerError: false
        };
        setApiError(networkError);
        setError(networkError.message);
      } else if (err.message.includes('JWT token not found')) {
        const authError = {
          message: 'Session expired. Please login again.',
          code: 'auth-error',
          traceId: null,
          isServerError: false
        };
        setApiError(authError);
        setError(authError.message);
      } else if (!apiError) {
        setError(err.message);
      }
    } finally {
      setUpiLoading(false);
    }
  };

  // Get UPI Collect transaction status
  const getUpiCollectTransactionStatus = async (refId) => {
    try {
      const token = sessionStorage.getItem("jwtToken");
      if (!token) {
        throw new Error("JWT token not found");
      }

      const response = await fetch(
        `https://testapi.ipaisa.co.in/myapp/auth/setu/getCollectTransactionById/${refId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          }
        }
      );

      if (!response.ok) {
        let errorMessage = "Failed to check UPI collect transaction status";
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
      console.log("UPI Collect Transaction Status Response:", statusResponse);
      return statusResponse;
    } catch (err) {
      console.error("Error checking UPI collect transaction status:", err);
      throw err;
    }
  };

  // Start polling for UPI Collect transaction status
  const startUpiPolling = (refId) => {
    if (upiPollingInterval) {
      clearInterval(upiPollingInterval);
    }
    
    setUpiPollingActive(true);
    console.log("Starting UPI polling for refId:", refId);
    
    const intervalId = setInterval(async () => {
      try {
        const statusResponse = await getUpiCollectTransactionStatus(refId);
        console.log("UPI Polling response:", statusResponse);
        
        // Check if transaction is successful
        if (statusResponse && statusResponse.data && statusResponse.data.status) {
          const status = statusResponse.data.status.toLowerCase();
          
          if (status === 'success' || status === 'completed') {
            // Transaction successful
            clearInterval(intervalId);
            setUpiPollingActive(false);
            setUpiPollingInterval(null);
            
            // Show professional success popup with proper data structure
            setUpiTransactionData({
              ...statusResponse.data,
              transactionId: statusResponse.data.txnId,
              amount: statusResponse.data.amount,
              customerVpa: statusResponse.data.customerVpa,
              walletBalance: statusResponse.data.user?.walletBalance
            });
            setUpiPaymentSuccess(true);
            setUpiPaymentFailed(false);
            
            // Update wallet balance from response
            if (statusResponse.data.user && statusResponse.data.user.walletBalance) {
              // setWalletBalance(statusResponse.data.user.walletBalance);
            } else {
              // Fallback: refresh wallet balance from API
              await fetchWalletBalance();
            }
            
            // Reset UPI data
            setUpiCollectData(null);
            setUpiAmount('');
            setCustomerVpa('');
            setUpiCountdown(0);
            
          } else if (status === 'failed' || status === 'expired') {
            // Transaction failed
            clearInterval(intervalId);
            setUpiPollingActive(false);
            setUpiPollingInterval(null);
            
            // Show professional failure popup with proper data structure
            setUpiTransactionData({
              ...statusResponse.data,
              transactionId: statusResponse.data.txnId,
              amount: statusResponse.data.amount,
              customerVpa: statusResponse.data.customerVpa
            });
            setUpiPaymentFailed(true);
            setUpiPaymentSuccess(false);
            
            // Reset UPI data
            setUpiCollectData(null);
            setUpiAmount('');
            setCustomerVpa('');
            setUpiCountdown(0);
          }
          // If status is 'active' or 'pending', continue polling
        } else if (statusResponse && statusResponse.status) {
          // Fallback for different response structure
          const status = statusResponse.status.toLowerCase();
          
          if (status === 'success' || status === 'completed') {
            clearInterval(intervalId);
            setUpiPollingActive(false);
            setUpiPollingInterval(null);
            
            setUpiTransactionData(statusResponse);
            setUpiPaymentSuccess(true);
            setUpiPaymentFailed(false);
            
            await fetchWalletBalance();
            
            setUpiCollectData(null);
            setUpiAmount('');
            setCustomerVpa('');
            setUpiCountdown(0);
            
          } else if (status === 'failed' || status === 'expired') {
            clearInterval(intervalId);
            setUpiPollingActive(false);
            setUpiPollingInterval(null);
            
            setUpiTransactionData(statusResponse);
            setUpiPaymentFailed(true);
            setUpiPaymentSuccess(false);
            
            setUpiCollectData(null);
            setUpiAmount('');
            setCustomerVpa('');
            setUpiCountdown(0);
          }
        }
      } catch (error) {
        console.error("Error during UPI polling:", error);
        // Continue polling even if there's an error, unless it's a critical error
        if (error.message.includes('JWT token not found')) {
          clearInterval(intervalId);
          setUpiPollingActive(false);
          setUpiPollingInterval(null);
          toast.error("Session expired. Please login again.");
        }
      }
    }, 3000); // Poll every 3 seconds
    
    setUpiPollingInterval(intervalId);
    
    // Auto-stop polling after 3 minutes (180 seconds) to match expireAfter
    setTimeout(() => {
      if (intervalId) {
        clearInterval(intervalId);
        setUpiPollingActive(false);
        setUpiPollingInterval(null);
        setUpiCountdown(0);
        console.log("UPI polling stopped after 3 minutes timeout");
        toast.info("UPI collect request expired. Please try again.");
      }
    }, 180000);
  };

  // Stop UPI polling
  const stopUpiPolling = () => {
    if (upiPollingInterval) {
      clearInterval(upiPollingInterval);
      setUpiPollingInterval(null);
    }
    setUpiPollingActive(false);
    setUpiCountdown(0);
    console.log("UPI polling stopped manually");
  };

  return (
    <Grid container spacing={2}>
      {/* UPI ID Input (Centered) */}
      <Grid item xs={12}>
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Box sx={{ width: { xs: '100%', sm: '70%', md: '50%' } }}>
            <TextField
              fullWidth
              label="Enter UPI ID"
              type="text"
              value={customerVpa}
              onChange={(e) => setCustomerVpa(e.target.value)}
              placeholder="e.g., 8177819808-2@ybl"
              InputProps={{
                startAdornment: <PersonIcon sx={{ mr: 1, color: '#666' }} />
              }}
              sx={{ mb: 2 }}
            />
          </Box>
        </Box>
      </Grid>

      {/* Amount Input (Centered) */}
      <Grid item xs={12}>
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Box sx={{ width: { xs: '100%', sm: '70%', md: '50%' } }}>
            <TextField
              fullWidth
              label="Enter Amount"
              type="text"
              value={upiAmount}
              onChange={(e) => {
                const value = e.target.value.replace(/[^0-9]/g, '');
                const normalized = value.replace(/^0+(?!$)/, '');
                setUpiAmount(normalized);
              }}
              placeholder="Enter amount for UPI Payment"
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

      {/* Actions: Cancel and Send Request */}
      <Grid item xs={12}>
        <Box display="flex" justifyContent="center" gap={2} mt={2}>
          <Button
            variant="outlined"
            color="error"
            onClick={() => { setUpiAmount(''); setCustomerVpa(''); setUpiCollectData(null); setError(''); }}
            disabled={upiLoading}
            sx={{ px: 4, py: 1.5, borderRadius: 2, fontWeight: 'bold' }}
          >
            Cancel
          </Button>
          {!upiCollectData && (
            <Button
              variant="contained"
              size="large"
              onClick={initiateUpiCollect}
              disabled={!upiAmount || !customerVpa || upiLoading}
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
              {upiLoading ? (
                <CircularProgress size={24} sx={{ mr: 1 }} />
              ) : (
                <PaymentIcon sx={{ mr: 1 }} />
              )}
              {upiLoading ? 'Sending...' : 'Send Request'}
            </Button>
          )}
        </Box>
      </Grid>

      {/* Professional UPI Collect Request Modal - Payment Gateway Style */}
      <Dialog
        open={!!upiCollectData}
        onClose={() => {
          stopUpiPolling();
          setUpiCollectData(null);
          setUpiAmount('');
          setCustomerVpa('');
          setUpiCountdown(0);
          setApiError(null);
        }}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            maxHeight: '90vh',
            width: '90vw',
            background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
            color: '#1a202c',
            position: 'relative',
            overflow: 'hidden',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            margin: 'auto'
          }
        }}
      >
        <DialogTitle sx={{ 
          textAlign: 'center', 
          pb: 0,
          background: 'rgba(255,255,255,0.8)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(226, 232, 240, 0.5)'
        }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Box sx={{ flex: 1 }} />
            <Typography variant="h4" sx={{ 
              fontWeight: 600,
              textAlign: 'center',
              color: '#2d3748'
            }}>
              UPI Collect Request
            </Typography>
            <Box sx={{ flex: 1, display: 'flex', justifyContent: 'flex-end' }}>
              <IconButton
                onClick={() => {
                  stopUpiPolling();
                  setUpiCollectData(null);
                  setUpiAmount('');
                  setCustomerVpa('');
                  setUpiCountdown(0);
                }}
                sx={{ 
                  color: '#64748b',
                  backgroundColor: 'rgba(100, 116, 139, 0.1)',
                  '&:hover': { backgroundColor: 'rgba(100, 116, 139, 0.2)' }
                }}
              >
                ✕
              </IconButton>
            </Box>
          </Box>
        </DialogTitle>

        <DialogContent sx={{ p: 3, textAlign: 'center', overflow: 'hidden' }}>
          <Box sx={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            backgroundColor: 'rgba(34, 197, 94, 0.1)',
            border: '2px solid #22c55e',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: 1,
            mt: 1
          }}>
            <Box sx={{ fontSize: '2.5rem', color: '#22c55e' }}>✓</Box>
          </Box>

          <Typography variant="h4" sx={{ 
            fontWeight: 600, 
            mb: 1,
            color: '#1e293b'
          }}>
            Request Sent Successfully!
          </Typography>

          <Typography variant="body1" sx={{ 
            color: '#64748b', 
            mb: 2,
            fontSize: '1.1rem'
          }}>
            Please approve the payment in your UPI app
          </Typography>

          <Box sx={{
            background: 'rgba(255,255,255,0.7)',
            borderRadius: 3,
            p: 2.5,
            mb: 2,
            border: '1px solid rgba(226, 232, 240, 0.8)',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
          }}>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={4}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="body2" sx={{ color: '#64748b', mb: 1, fontSize: '0.9rem' }}>
                    Amount
                  </Typography>
                  <Typography variant="h5" sx={{ 
                    fontWeight: 600,
                    color: '#059669'
                  }}>
                    ₹{upiCollectData?.amount}
                  </Typography>
                </Box>
              </Grid>
              
              <Grid item xs={12} sm={4}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="body2" sx={{ color: '#64748b', mb: 1, fontSize: '0.9rem' }}>
                    UPI ID
                  </Typography>
                  <Typography variant="body1" sx={{ 
                    fontWeight: 600,
                    wordBreak: 'break-all',
                    fontSize: '0.95rem',
                    color: '#374151'
                  }}>
                    {upiCollectData?.customerVpa}
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} sm={4}>
                <Box sx={{ textAlign: 'center' }}>
                  <Typography variant="body2" sx={{ color: '#64748b', mb: 1, fontSize: '0.9rem' }}>
                    Request ID
                  </Typography>
                  <Typography variant="body2" sx={{ 
                    fontFamily: 'monospace',
                    fontSize: '0.8rem',
                    wordBreak: 'break-all',
                    background: 'rgba(100, 116, 139, 0.1)',
                    color: '#475569',
                    p: 1,
                    borderRadius: 2
                  }}>
                    {upiCollectData?.refId}
                  </Typography>
                </Box>
              </Grid>
            </Grid>
          </Box>

          <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', mb: 3 }}>
            {upiCountdown > 0 && (
              <Box sx={{
                background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)',
                borderRadius: 3,
                p: 2.5,
                border: '1px solid #f59e0b',
                boxShadow: '0 4px 6px -1px rgba(245, 158, 11, 0.1)',
                flex: 1,
                minWidth: 0
              }}>
                <Typography variant="body1" sx={{ 
                  fontWeight: 600, 
                  mb: 1,
                  textAlign: 'center',
                  color: '#92400e'
                }}>
                  Request Expires In
                </Typography>
                
                <Typography variant="h4" sx={{ 
                  fontWeight: 600, 
                  fontFamily: 'monospace',
                  textAlign: 'center',
                  color: '#78350f',
                  mb: 1
                }}>
                  {formatCountdown(upiCountdown)}
                </Typography>

                <Box sx={{
                  width: '100%',
                  height: 6,
                  backgroundColor: 'rgba(120, 53, 15, 0.2)',
                  borderRadius: 3,
                  overflow: 'hidden'
                }}>
                  <Box sx={{
                    width: `${(upiCountdown / 180) * 100}%`,
                    height: '100%',
                    backgroundColor: '#f59e0b',
                    borderRadius: 3,
                    transition: 'width 1s linear'
                  }} />
                </Box>
              </Box>
            )}

            {upiPollingActive && (
              <Box sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 2,
                p: 2.5,
                background: 'rgba(59, 130, 246, 0.1)',
                borderRadius: 3,
                border: '1px solid rgba(59, 130, 246, 0.3)',
                flex: 1,
                minWidth: 0
              }}>
                <CircularProgress size={24} sx={{ color: '#3b82f6' }} />
                <Typography sx={{ 
                  color: '#1e40af', 
                  fontWeight: 600,
                  fontSize: '0.95rem'
                }}>
                  Waiting for approval...
                </Typography>
              </Box>
            )}
          </Box>


          {apiError ? (
            <Alert 
              severity="error" 
              sx={{ 
                borderRadius: 3,
                backgroundColor: 'rgba(239, 68, 68, 0.1)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                color: '#dc2626',
                mb: 3,
                '& .MuiAlert-icon': { color: '#ef4444' },
                '& .MuiAlert-message': { fontSize: '0.95rem', fontWeight: 500 }
              }}
            >
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                  {apiError.isServerError ? '🔧 Server Error' : '⚠️ Request Failed'}
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  {apiError.message}
                </Typography>
                {apiError.traceId && (
                  <Typography variant="caption" sx={{ 
                    fontFamily: 'monospace',
                    background: 'rgba(0,0,0,0.1)',
                    p: 0.5,
                    borderRadius: 1,
                    display: 'block',
                    mt: 1
                  }}>
                    Trace ID: {apiError.traceId}
                  </Typography>
                )}
                {apiError.isServerError && (
                  <Typography variant="caption" sx={{ mt: 1, display: 'block', fontStyle: 'italic' }}>
                    Please quote the Trace ID when contacting support if the issue persists.
                  </Typography>
                )}
              </Box>
            </Alert>
          ) : (
            <Alert 
              severity="info" 
              sx={{ 
                borderRadius: 3,
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                border: '1px solid rgba(59, 130, 246, 0.3)',
                color: '#1e40af',
                mb: 3,
                '& .MuiAlert-icon': { color: '#3b82f6' },
                '& .MuiAlert-message': { fontSize: '0.95rem', fontWeight: 500 }
              }}
            >
              Open your UPI app and approve the payment request to complete the transaction
            </Alert>
          )}
        </DialogContent>

        <DialogActions sx={{ 
          justifyContent: 'center', 
          pb: 3,
          pt: 2,
          background: 'rgba(255,255,255,0.8)',
          backdropFilter: 'blur(10px)'
        }}>
          <Button
            variant="outlined"
            onClick={() => {
              stopUpiPolling();
              setUpiCollectData(null);
              setUpiAmount('');
              setCustomerVpa('');
              setUpiCountdown(0);
              setApiError(null);
            }}
            sx={{ 
              px: 4, 
              py: 1.5,
              borderRadius: 3,
              fontWeight: 600,
              fontSize: '1rem',
              borderColor: '#dc2626',
              color: '#dc2626',
              '&:hover': {
                borderColor: '#b91c1c',
                backgroundColor: 'rgba(220, 38, 38, 0.1)'
              }
            }}
          >
            Cancel Request
          </Button>
        </DialogActions>
      </Dialog>
    </Grid>
  );
};

export default UpiCollectComponent;
