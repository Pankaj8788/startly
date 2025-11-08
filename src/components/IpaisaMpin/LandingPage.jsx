import React from 'react';
import { Container, Grid, Typography, Avatar, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import avatarImage from '../../res/NewWebIcons/check.svg';
import avatarImage2 from '../../res/NewWebIcons/password-check.svg';

const LandingPage = () => {
    const navigate = useNavigate(); // Initialize the navigate function

    // Get isTxnMpinSet from sessionStorage
    const isTxnMpinSet = sessionStorage.getItem('isTxnMpinSet') === 'True'; // Compare string value

    const handleSetPasswordClick = () => {
        navigate('/setipaisampin'); // Navigate to the Set Password route
    };

    const handleForgotPasswordClick = () => {
        navigate('/forgotipaisampin'); // Navigate to the Forgot Password route
    };

    return (
        <Container maxWidth="lg" sx={{ marginTop: '2rem', position: 'relative' }}>
            <Typography variant="h4" align="center" sx={{ marginBottom: '2rem' }}>
                Welcome to Our Service
            </Typography>

            <Grid
                container
                justifyContent="center"
                sx={{
                    width: '1080px',
                    height: '221px',
                    position: 'relative',
                    marginTop: '10%',
                    marginLeft: '2%',
                    gap: '0px',
                    borderRadius: '12px',
                    backgroundColor: 'white',
                    justifyContent: 'space-evenly',
                    opacity: 1,
                }}
            >
                {/* Conditionally render Set Password button */}
                {!isTxnMpinSet && (
                    <Grid
                        item
                        onClick={handleSetPasswordClick}
                        sx={{
                            width: '151px',
                            height: '161px',
                            position: 'relative',
                            marginTop: '2%',
                            marginLeft: '2%',
                            padding: '24px 0px 0px 0px',
                            gap: '10px',
                            borderRadius: '6px',
                            backgroundColor: '#FAFAFA',
                            opacity: 1,
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}
                    >
                        <Avatar
                            alt="User Avatar"
                            src={avatarImage}
                            sx={{
                                width: '24px',
                                height: '24px',
                                opacity: 1,
                            }}
                        />
                        <Button sx={{ marginTop: '10%' }}>
                            <Typography variant="body2" align="center">
                                Set Password
                            </Typography>
                        </Button>
                    </Grid>
                )}

                {/* Conditionally render Forgot Password button */}
                {isTxnMpinSet && (
                    <Grid
                        item
                        onClick={handleForgotPasswordClick}
                        sx={{
                            width: '151px',
                            height: '161px',
                            position: 'relative',
                            marginTop: '2%',
                            marginLeft: '2%',
                            padding: '24px 0px 0px 0px',
                            gap: '10px',
                            borderRadius: '6px',
                            backgroundColor: '#FAFAFA',
                            opacity: 1,
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                        }}
                    >
                        <Avatar
                            alt="Password Check Avatar"
                            src={avatarImage2}
                            sx={{
                                width: '24px',
                                height: '24px',
                                opacity: 1,
                            }}
                        />
                        <Button sx={{ marginTop: '10%' }}>
                            <Typography variant="body2" align="center">
                                Forgot Password
                            </Typography>
                        </Button>
                    </Grid>
                )}

                <Grid item xs={12} sx={{ color: 'white', textAlign: 'center', padding: '1rem' }}>
                    <Typography variant="h6">Your Content Here</Typography>
                </Grid>
            </Grid>
        </Container>
    );
};

export default LandingPage;
