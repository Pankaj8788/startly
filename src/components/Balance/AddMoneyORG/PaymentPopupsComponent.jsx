import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
} from '@mui/material';

const PaymentPopupsComponent = ({
  // QR Payment popups
  qrPaymentSuccess,
  setQrPaymentSuccess,
  qrPaymentFailed,
  setQrPaymentFailed,
  qrTransactionData,
  
  // UPI Payment popups
  upiPaymentSuccess,
  setUpiPaymentSuccess,
  upiPaymentFailed,
  setUpiPaymentFailed,
  upiTransactionData,
}) => {
  return (
    <>
      {/* Professional QR Payment Success Popup */}
      <Dialog
        open={qrPaymentSuccess}
        onClose={() => setQrPaymentSuccess(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
            background: 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)',
            color: 'white',
            textAlign: 'center',
            animation: 'slideInUp 0.5s ease-out',
            '@keyframes slideInUp': {
              '0%': {
                transform: 'translateY(100px)',
                opacity: 0
              },
              '100%': {
                transform: 'translateY(0)',
                opacity: 1
              }
            }
          }
        }}
      >
        <DialogContent sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
            {/* Success Icon with Animation */}
            <Box sx={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              backgroundColor: 'rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: 'bounce 1s ease-in-out',
              '@keyframes bounce': {
                '0%, 20%, 60%, 100%': { transform: 'translateY(0)' },
                '40%': { transform: 'translateY(-10px)' },
                '80%': { transform: 'translateY(-5px)' }
              }
            }}>
              <Box sx={{
                fontSize: '3rem',
                animation: 'checkmark 0.8s ease-in-out 0.3s both',
                '@keyframes checkmark': {
                  '0%': { transform: 'scale(0)' },
                  '50%': { transform: 'scale(1.2)' },
                  '100%': { transform: 'scale(1)' }
                }
              }}>
                ✓
              </Box>
            </Box>

            {/* Success Message */}
            <Typography variant="h4" sx={{ 
              fontWeight: 'bold',
              mb: 1,
              animation: 'fadeInUp 0.6s ease-out 0.2s both',
              '@keyframes fadeInUp': {
                '0%': { opacity: 0, transform: 'translateY(20px)' },
                '100%': { opacity: 1, transform: 'translateY(0)' }
              }
            }}>
              Payment Successful!
            </Typography>

            <Typography variant="h6" sx={{ 
              opacity: 0.9,
              animation: 'fadeInUp 0.6s ease-out 0.4s both'
            }}>
              ₹{qrTransactionData?.amount} added to your wallet
            </Typography>

            {/* Transaction Details */}
            <Box sx={{
              backgroundColor: 'rgba(255,255,255,0.1)',
              borderRadius: 2,
              p: 2,
              width: '100%',
              animation: 'fadeInUp 0.6s ease-out 0.6s both'
            }}>
              <Typography variant="body2" sx={{ opacity: 0.8, mb: 1 }}>
                Transaction ID: {qrTransactionData?.transactionId}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                {new Date().toLocaleString()}
              </Typography>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
          <Button
            onClick={() => setQrPaymentSuccess(false)}
            variant="contained"
            sx={{
              backgroundColor: 'rgba(255,255,255,0.2)',
              color: 'white',
              px: 4,
              py: 1.5,
              borderRadius: 3,
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.3)'
              },
              animation: 'fadeInUp 0.6s ease-out 0.8s both'
            }}
          >
            Done
          </Button>
        </DialogActions>
      </Dialog>

      {/* Professional QR Payment Failed Popup */}
      <Dialog
        open={qrPaymentFailed}
        onClose={() => setQrPaymentFailed(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
            background: 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)',
            color: 'white',
            textAlign: 'center',
            animation: 'slideInUp 0.5s ease-out'
          }
        }}
      >
        <DialogContent sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
            {/* Failed Icon with Animation */}
            <Box sx={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              backgroundColor: 'rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: 'shake 0.8s ease-in-out',
              '@keyframes shake': {
                '0%, 100%': { transform: 'translateX(0)' },
                '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-5px)' },
                '20%, 40%, 60%, 80%': { transform: 'translateX(5px)' }
              }
            }}>
              <Box sx={{
                fontSize: '3rem',
                animation: 'fadeIn 0.8s ease-in-out 0.3s both',
                '@keyframes fadeIn': {
                  '0%': { opacity: 0 },
                  '100%': { opacity: 1 }
                }
              }}>
                ✕
              </Box>
            </Box>

            {/* Failed Message */}
            <Typography variant="h4" sx={{ 
              fontWeight: 'bold',
              mb: 1,
              animation: 'fadeInUp 0.6s ease-out 0.2s both'
            }}>
              Payment Failed!
            </Typography>

            <Typography variant="h6" sx={{ 
              opacity: 0.9,
              animation: 'fadeInUp 0.6s ease-out 0.4s both'
            }}>
              Transaction could not be completed
            </Typography>

            {/* Transaction Details */}
            <Box sx={{
              backgroundColor: 'rgba(255,255,255,0.1)',
              borderRadius: 2,
              p: 2,
              width: '100%',
              animation: 'fadeInUp 0.6s ease-out 0.6s both'
            }}>
              <Typography variant="body2" sx={{ opacity: 0.8, mb: 1 }}>
                Transaction ID: {qrTransactionData?.transactionId}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8, mb: 1 }}>
                Amount: ₹{qrTransactionData?.amount}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                Please try again or contact support
              </Typography>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3, gap: 2 }}>
          <Button
            onClick={() => setQrPaymentFailed(false)}
            variant="contained"
            sx={{
              backgroundColor: 'rgba(255,255,255,0.2)',
              color: 'white',
              px: 3,
              py: 1.5,
              borderRadius: 3,
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.3)'
              },
              animation: 'fadeInUp 0.6s ease-out 0.8s both'
            }}
          >
            Try Again
          </Button>
          <Button
            onClick={() => setQrPaymentFailed(false)}
            variant="outlined"
            sx={{
              borderColor: 'rgba(255,255,255,0.3)',
              color: 'white',
              px: 3,
              py: 1.5,
              borderRadius: 3,
              '&:hover': {
                borderColor: 'rgba(255,255,255,0.5)',
                backgroundColor: 'rgba(255,255,255,0.1)'
              },
              animation: 'fadeInUp 0.6s ease-out 0.8s both'
            }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Professional UPI Payment Success Popup */}
      <Dialog
        open={upiPaymentSuccess}
        onClose={() => setUpiPaymentSuccess(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
            background: 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)',
            color: 'white',
            textAlign: 'center',
            animation: 'slideInUp 0.5s ease-out',
            '@keyframes slideInUp': {
              '0%': { transform: 'translateY(100%)', opacity: 0 },
              '100%': { transform: 'translateY(0)', opacity: 1 }
            }
          }
        }}
      >
        <DialogContent sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
            {/* Success Icon with Animation */}
            <Box sx={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              backgroundColor: 'rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: 'bounce 1s ease-in-out',
              '@keyframes bounce': {
                '0%, 20%, 50%, 80%, 100%': { transform: 'translateY(0)' },
                '40%': { transform: 'translateY(-20px)' },
                '60%': { transform: 'translateY(-10px)' }
              }
            }}>
              <Box sx={{
                fontSize: '3rem',
                animation: 'checkmark 0.8s ease-in-out 0.3s both',
                '@keyframes checkmark': {
                  '0%': { transform: 'scale(0)' },
                  '50%': { transform: 'scale(1.2)' },
                  '100%': { transform: 'scale(1)' }
                }
              }}>
                ✓
              </Box>
            </Box>

            {/* Success Message */}
            <Typography variant="h4" sx={{ 
              fontWeight: 'bold',
              mb: 1,
              animation: 'fadeInUp 0.6s ease-out 0.2s both',
              '@keyframes fadeInUp': {
                '0%': { opacity: 0, transform: 'translateY(20px)' },
                '100%': { opacity: 1, transform: 'translateY(0)' }
              }
            }}>
              UPI Payment Successful!
            </Typography>

            <Typography variant="h6" sx={{ 
              opacity: 0.9,
              animation: 'fadeInUp 0.6s ease-out 0.4s both'
            }}>
              ₹{upiTransactionData?.amount}
            </Typography>

            {/* Transaction Details */}
            <Box sx={{
              backgroundColor: 'rgba(255,255,255,0.1)',
              borderRadius: 2,
              p: 2,
              width: '100%',
              animation: 'fadeInUp 0.6s ease-out 0.6s both'
            }}>
              <Typography variant="body2" sx={{ opacity: 0.8, mb: 1 }}>
                Transaction ID: {upiTransactionData?.transactionId}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8, mb: 1 }}>
                UPI ID: {upiTransactionData?.customerVpa}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                {new Date().toLocaleString()}
              </Typography>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3 }}>
          <Button
            onClick={() => setUpiPaymentSuccess(false)}
            variant="contained"
            sx={{
              backgroundColor: 'rgba(255,255,255,0.2)',
              color: 'white',
              px: 4,
              py: 1.5,
              borderRadius: 3,
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.3)'
              },
              animation: 'fadeInUp 0.6s ease-out 0.8s both'
            }}
          >
            Done
          </Button>
        </DialogActions>
      </Dialog>

      {/* Professional UPI Payment Failed Popup */}
      <Dialog
        open={upiPaymentFailed}
        onClose={() => setUpiPaymentFailed(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
            background: 'linear-gradient(135deg, #f44336 0%, #d32f2f 100%)',
            color: 'white',
            textAlign: 'center',
            animation: 'slideInUp 0.5s ease-out'
          }
        }}
      >
        <DialogContent sx={{ p: 4 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
            {/* Failed Icon with Animation */}
            <Box sx={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              backgroundColor: 'rgba(255,255,255,0.2)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: 'shake 0.8s ease-in-out',
              '@keyframes shake': {
                '0%, 100%': { transform: 'translateX(0)' },
                '10%, 30%, 50%, 70%, 90%': { transform: 'translateX(-5px)' },
                '20%, 40%, 60%, 80%': { transform: 'translateX(5px)' }
              }
            }}>
              <Box sx={{
                fontSize: '3rem',
                animation: 'fadeIn 0.8s ease-in-out 0.3s both',
                '@keyframes fadeIn': {
                  '0%': { opacity: 0 },
                  '100%': { opacity: 1 }
                }
              }}>
                ✕
              </Box>
            </Box>

            {/* Failed Message */}
            <Typography variant="h4" sx={{ 
              fontWeight: 'bold',
              mb: 1,
              animation: 'fadeInUp 0.6s ease-out 0.2s both'
            }}>
              UPI Payment Failed!
            </Typography>

            <Typography variant="h6" sx={{ 
              opacity: 0.9,
              animation: 'fadeInUp 0.6s ease-out 0.4s both'
            }}>
              Transaction could not be completed
            </Typography>
            <Typography variant="h6" sx={{ 
              opacity: 0.9,
              animation: 'fadeInUp 0.6s ease-out 0.4s both'
            }}>
                {upiTransactionData?.npciRespDesc}
            </Typography>

            {/* Transaction Details */}
            <Box sx={{
              backgroundColor: 'rgba(255,255,255,0.1)',
              borderRadius: 2,
              p: 2,
              width: '100%',
              animation: 'fadeInUp 0.6s ease-out 0.6s both'
            }}>
              <Typography variant="body2" sx={{ opacity: 0.8, mb: 1 }}>
                Transaction ID: {upiTransactionData?.transactionId}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8, mb: 1 }}>
                Amount: ₹{upiTransactionData?.amount}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8, mb: 1 }}>
                UPI ID: {upiTransactionData?.customerVpa}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                Please try again or contact support
              </Typography>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center', pb: 3, gap: 2 }}>
          <Button
            onClick={() => setUpiPaymentFailed(false)}
            variant="contained"
            sx={{
              backgroundColor: 'rgba(255,255,255,0.2)',
              color: 'white',
              px: 3,
              py: 1.5,
              borderRadius: 3,
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.3)'
              },
              animation: 'fadeInUp 0.6s ease-out 0.8s both'
            }}
          >
            Try Again
          </Button>
          <Button
            onClick={() => setUpiPaymentFailed(false)}
            variant="outlined"
            sx={{
              borderColor: 'rgba(255,255,255,0.3)',
              color: 'white',
              px: 3,
              py: 1.5,
              borderRadius: 3,
              '&:hover': {
                borderColor: 'rgba(255,255,255,0.5)',
                backgroundColor: 'rgba(255,255,255,0.1)'
              },
              animation: 'fadeInUp 0.6s ease-out 0.8s both'
            }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default PaymentPopupsComponent;
