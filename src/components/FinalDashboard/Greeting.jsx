import React from 'react';
import { Paper, Typography, Grid } from '@mui/material';
import imagePath from '../Assets/Dashboard/urban-202.gif'; // Update the path as needed

const Greeting = () => {
    // Retrieve uType from sessionStorage
    const uType = sessionStorage.getItem('uType') || 'User';
    const username = sessionStorage.getItem('username') || 'User';

    const date = new Date();
    const hour = date.getHours();
    let greeting;

    if (hour >= 16) {
        greeting = "Good Evening";
    } else if (hour >= 12) {
        greeting = "Good Afternoon";
    } else {
        greeting = "Good Morning";
    }

    return (
        <Paper
            elevation={3}
            style={{
                padding: '1rem',
                backgroundColor: '#3F64E4',
                color: '#fff',
                borderRadius: '14px',
                textAlign: 'start',
                // border:'4px solid #FFFFFF'
            }}
        >
            <Grid container style={{ display: 'flex', justifyContent: 'space-between', alignContent: 'center', alignItems: 'center' }}>
                <Grid item>
                    {/* <Typography style={{ fontSize: '20px', fontWeight: 'bold' }}>Hello, {username}!</Typography> */}
                    <Typography style={{ fontSize: '20px', fontWeight: 'bold' }}>
                             {greeting}, {username}
                    </Typography>
                    <Typography style={{ fontSize: '14px', fontWeight: 'lighter', paddingTop: '1%' }}>
                        Welcome, <span style={{fontWeight:'bold', fontSize:'18px'}}>{uType}</span> : Ready to Take Charge
                    </Typography>
                </Grid>
                <Grid item>
                    <img
                        src={imagePath}
                        alt='Urban'
                        style={{
                            maxWidth: '100px', // Set a fixed max width for the image
                            height: 'auto',    // Ensures the image scales proportionally
                            objectFit: 'cover'
                        }}
                    />
                </Grid>
            </Grid>
        </Paper>
    );
};

export default Greeting;
