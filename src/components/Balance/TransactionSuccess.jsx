import React from 'react';
import { Box, Typography, Modal, Card, CardContent, IconButton, Dialog } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SuccessGif from '../Assets/TransactionSuccessandFailed/SuccessGif.gif';
import CloseIcon from '@mui/icons-material/Close';

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 300,
  bgcolor: 'background.paper',
  boxShadow: 24,
  p: 2,
  borderRadius: 2,
  outline: 'none',
};

const successIconStyle = {
  backgroundColor: '#027BFE',
  borderRadius: '50%',
  padding: '10px',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: 60,
  height: 60,
  margin: '-40px auto 0',
  border: '5px solid #027BFE',
};

const TransactionSuccess = ({ open, handleClose }) => {
  return (
      <Card open={open} onClose={handleClose} aria-labelledby="transaction-success-title" sx={{ ...modalStyle, width: { xs: '80%', sm: '50%', md: '25%' }, background: 'white' }}>
        <CardContent>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <IconButton onClick={handleClose} sx={{ p: 0 }}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Box sx={{ textAlign: 'center', mb: 2 }}>
            <Typography id="transaction-success-title" variant="h6" sx={{ mt: 5, mb: 2, color: '#027BFE', fontWeight: 'bold' }}>
              Transaction Successful
            </Typography>
            <Box sx={successIconStyle}>
              <img src={SuccessGif} style={{ height: '100%', width: '100%', borderRadius: '50%' }} alt="Success Gif" />
            </Box>
          </Box>
          <Typography sx={{ textAlign: 'center', px: 2, color: '#027BFE', mt: 2 }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </Typography>
        </CardContent>
      </Card>
  );
};

export default TransactionSuccess;
