import React, { useEffect, useRef } from 'react';
import { Button, Grid2, Typography, Dialog } from '@mui/material';
import { SuccessPopIcon } from '../../res/icons';
import CloseIcon from '@mui/icons-material/Close';
import { Divider } from '@material-ui/core';
import { BbpsBIcon, PrintIcon } from '../../res/NewWebIcons';
import logo from "../Assets/login/iPaisaLogo2.png";
import bharatConnectSound from '../Services/BharatConnectPaySuccessSound/BharatConnectSound.mp3';

const BillInvoicePopup = ({ handleClose, invoiceData }) => {
    const currentDateTime = new Date().toLocaleString(); // Getting current date and time
    const audioRef = useRef(null);

    // Use provided data or fallback to defaults
    const data = invoiceData || {
        merchantName: "Naitik Vishwakarma",
        merchantMobile: "901XXXX079",
        serviceType: "Electricity Bill",
        serviceProvider: "Maharashtra State Electricity Distbn Co Ltd",
        consumerNumber: "160221081762",
        transactionId: "AM012028X0O2PQBHTHB5",
        billAmount: "370.00",
        transactionStatus: "Success",
        billerId: "1234567899",
        paymentChannel: "iPaisa",
        paymentMode: "Online"
    };

    // Play BharatConnect sound when popup opens
    useEffect(() => {
        // Function to play audio with user interaction
        const playAudio = () => {
            const audio = new Audio(bharatConnectSound);
            audio.volume = 0.7; // Set volume to 70%
            audioRef.current = audio;
            
            // Reset audio to beginning and play
            audio.currentTime = 0;
            audio.play().catch(error => {
                console.log('Audio playback failed:', error);
            });
        };

        // Try to play immediately, but handle the autoplay restriction
        const audio = new Audio(bharatConnectSound);
        audio.volume = 0.7; // Set volume to 70%
        audioRef.current = audio;
        audio.currentTime = 0;
        
        // Attempt to play with user interaction fallback
        const playPromise = audio.play();
        
        if (playPromise !== undefined) {
            playPromise.catch(error => {
                console.log('Autoplay blocked, waiting for user interaction:', error);
                // Add click listener to play on first user interaction
                const handleUserInteraction = () => {
                    playAudio();
                    document.removeEventListener('click', handleUserInteraction);
                    document.removeEventListener('keydown', handleUserInteraction);
                };
                document.addEventListener('click', handleUserInteraction);
                document.addEventListener('keydown', handleUserInteraction);
            });
        }

        // Cleanup function to stop audio when component unmounts
        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
            }
        };
    }, []);

    return (
        <Dialog
            open={true}
            onClose={handleClose}
            PaperProps={{
                style: {
                    width: '400px', // Set your desired width here
                    padding: '2rem' // Adjust padding as needed
                }
            }}
        >
          <Grid2>
            <Grid2>

              {/* Header Section */}
              <Grid2 sx={{display:'flex', justifyContent:'space-between', textAlign:'center', alignContent:'center', alignItems:'center'}}>
                <Grid2 sx={{cursor:'pointer'}}>
                  <PrintIcon />
                </Grid2>

                <Grid2>
                  <Typography style={{fontSize:'18px', fontWeight:'bold', color:'#343C6A'}}>Invoice</Typography>
                </Grid2>

                <Grid2>
                  <CloseIcon style={{cursor:'pointer'}} onClick={handleClose} />
                </Grid2>
              </Grid2>
              <Divider style={{marginTop:'3%', marginBottom:'3%' }}/>

              {/* Logo Section */}
              <Grid2 style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
                <Grid2>
                    <img src={logo} alt="iPaisa Logo" style={{height: 53, width: 53, backgroundColor: 'transparent', borderRadius: '50%'}} />
                </Grid2>
                <Grid2 style={{ display: 'flex', justifyContent: 'center'}}>
                    <BbpsBIcon />
                </Grid2>
              </Grid2>

              {/* Transaction Date Section */}
              <Grid2 style={{ display: 'flex', justifyContent: 'center', marginTop: '2%' }}>
                <Typography style={{ fontWeight: 'bold', fontSize: '12px', color:'#27984C' }}>
                  Transaction Date and Time: {currentDateTime}
                </Typography>
              </Grid2>
              <Divider style={{marginTop:'3%', marginBottom:'3%' }}/>  

              {/* Details Section */}
              <Grid2 container sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth:'100%' }}>
                {/* Left Side (Labels) */}
                <Grid2 container direction="column" spacing={1}>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography color="textSecondary" style={{ fontSize: '10px' }}>Merchant Name</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography color="textSecondary" style={{ fontSize: '10px' }}>Merchant Mobile Number</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography color="textSecondary" style={{ fontSize: '10px' }}>Service Type</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography color="textSecondary" style={{ fontSize: '10px' }}>Service Provider</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography color="textSecondary" style={{ fontSize: '10px' }}>Consumer Number</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography color="textSecondary" style={{ fontSize: '10px' }}>Transaction ID</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography color="textSecondary" style={{ fontSize: '10px' }}>Bill Amount</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography color="textSecondary" style={{ fontSize: '10px' }}>Transaction Status</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography color="textSecondary" style={{ fontSize: '10px' }}>Biller ID</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography color="textSecondary" style={{ fontSize: '10px' }}>B-Connect Txn ID</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography color="textSecondary" style={{ fontSize: '10px' }}>CCF</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography color="textSecondary" style={{ fontSize: '10px' }}>Payment Channel</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography color="textSecondary" style={{ fontSize: '10px' }}>Payment Mode</Typography>
                    </Grid2>
                </Grid2>

                {/* Right Side (Values) */}
                <Grid2 container direction="column" spacing={1}>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography style={{ fontSize: '10px', fontWeight: 'bold' }}>{data.merchantName}</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography style={{ fontSize: '10px', fontWeight: 'bold' }}>{data.merchantMobile}</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography style={{ fontSize: '10px', fontWeight: 'bold' }}>{data.serviceType}</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography style={{ fontSize: '10px', fontWeight: 'bold' }}>{data.serviceProvider}</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography style={{ fontSize: '10px', fontWeight: 'bold' }}>{data.consumerNumber}</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography style={{ fontSize: '10px', fontWeight: 'bold' }}>{data.transactionId}</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography style={{ fontSize: '10px', fontWeight: 'bold' }}>₹{data.billAmount}</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography style={{ fontSize: '10px', fontWeight: 'bold' }}>{data.transactionStatus}</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography style={{ fontSize: '10px', fontWeight: 'bold' }}>{data.billerId}</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography style={{ fontSize: '10px', fontWeight: 'bold' }}>BCTN1234567890FASD	</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography style={{ fontSize: '10px', fontWeight: 'bold' }}>5.00</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography style={{ fontSize: '10px', fontWeight: 'bold' }}>{data.paymentChannel}</Typography>
                    </Grid2>
                    <Grid2 item sx={{ display: 'flex', alignItems: 'center' }}>
                        <Typography style={{ fontSize: '10px', fontWeight: 'bold' }}>{data.paymentMode}</Typography>
                    </Grid2>
                </Grid2>
            </Grid2>

            </Grid2>
          </Grid2>
        </Dialog>
      );
};

export default BillInvoicePopup;
