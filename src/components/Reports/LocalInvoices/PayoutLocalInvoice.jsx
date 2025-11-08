//This is not official Invoice it is temprary invoice

import { Grid, Container, Paper } from '@material-ui/core';
import { Button, Divider, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import React from 'react';
import { PrintIcon } from '../../../res/NewWebIcons';
import html2pdf from 'html2pdf.js'; // Ensure html2pdf is imported if used here
// import logo from "../../Assets/login/iPaisaLogo2.png";
import logo from "./DramchaReceiptImg.jpeg";
import TrendingFlatIcon from '@mui/icons-material/TrendingFlat';
import { Colors } from '.././Colors';


const PayoutReportInvoice = ({ data }) => {
    const userID = sessionStorage.getItem('userId');
    const userName = sessionStorage.getItem('username');

    if (!data) return null;

    console.log('Generating PDF for transaction:', data.txnReferenceId);

    const formatAddress = (address) => {
        return `${address?.address || ''}, ${address?.city || ''}, ${address?.state || ''} - ${address?.pincode || ''}, ${address?.country || ''}`;
    };

    return (
        <Container 
            style={{ 
                padding: '1rem', 
                width: '100%', 
                maxWidth: '1000px', 
                boxSizing: 'border-box',
                backgroundColor: '#f0f0f0', // Set the background color here
                minHeight: '90vh', // Ensure the background color covers the full height
                borderRadius:'14px'
            }}
        >
            <Paper 
                elevation={3}
                style={{
                    paddingTop:'5%',
                    padding: '2rem',
                    backgroundColor: '#C6FCFF',
                    boxSizing: 'border-box',
                    color: Colors.textColor ,               
                }}
            >
                <Grid style={{display:'flex', justifyContent:'center'}}>
                    <Typography style={{fontSize:'18px', fontWeight:"bold", marginTop:'-2%'}}>Payout Receipt </Typography>
                </Grid>
                <Grid style={{marginTop:'1%'}}>
                    <Grid style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Grid>
                            <Grid style={{display:'flex', alignItems:'center', gap:'6%'}}>
                                <img src={logo} alt="iPaisa Logo" style={{ height: 85, width: 85, backgroundColor: 'transparent', borderRadius: '50%' }} />
                                {/* <Typography style={{ fontWeight: 'bold', fontSize: '28px' }}>iPaisa</Typography> */}
                            </Grid> 
                        </Grid>  
                    </Grid>     
                    <Grid style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop:'1%' }}>
                        <Grid style={{marginTop:'2%'}}>
                            <Typography style={{ fontSize: '14px', fontWeight: 'bold', textAlign:"start" }}>
                                {new Date(data.timestamp).toLocaleDateString() || 'N/A'}
                            </Typography>
                            <Typography style={{ fontSize: '14px', fontWeight: 'bold', textAlign:"start" }}>
                                {new Date(data.timestamp).toLocaleTimeString() || 'N/A'}
                            </Typography>
                        </Grid>           
                        <Grid style={{display:'flex', alignItems:'center'}}>
                            <Grid style={{textAlign:'end'}}>
                                <Typography style={{fontSize:"16px", fontWeight:'bold' }}>To :</Typography>
                                <Typography style={{fontSize:'18px'}}>{data.payeeName}</Typography>
                            </Grid>
                        </Grid>
                    </Grid>
                    

                {/* <Grid style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:"3%"}}>
                    <Grid>
                        <Typography style={{ fontSize: '14px', fontWeight: 'bold', textAlign:"start" }}>
                            {new Date(data.timestamp).toLocaleDateString() || 'N/A'}
                        </Typography>
                        <Typography style={{ fontSize: '14px', fontWeight: 'bold', textAlign:"start" }}>
                            {new Date(data.timestamp).toLocaleTimeString() || 'N/A'}
                        </Typography>
                    </Grid>
                    <Grid style={{textAlign:'start'}}>
                        <Typography style={{fontSize:"16px", fontWeight:'bold' }}>To :</Typography>
                        <Typography style={{fontSize:'18px'}}>{data.payeeName}</Typography>
                    </Grid>
                </Grid> */}

                    <TableContainer style={{ marginTop: '5%' }}>
                        <Table aria-label="transaction table" style={{ tableLayout: 'fixed', width: '100%' }}>
                            <TableHead>
                                <TableRow>
                                    <TableCell style={{ fontWeight:"bold", width: '8%', fontSize:'10px', color: Colors.textColor}}>Status</TableCell>
                                    {/* <TableCell style={{ fontWeight:"bold", width: '15%', fontSize:'10px', paddingLeft:'2%', color: Colors.textColor }}>Txn ID</TableCell> */}
                                    <TableCell style={{ fontWeight:"bold", width: '15%', fontSize:'10px', paddingLeft:'3%', color: Colors.textColor }}>UTR No.</TableCell>
                                    <TableCell style={{ fontWeight:"bold", width: '10%', fontSize:'10px', color: Colors.textColor}}>Account No.</TableCell>
                                    <TableCell style={{ fontWeight:"bold", width: '10%', fontSize:'10px', color: Colors.textColor}}>IFSC Code</TableCell>
                                    <TableCell style={{ fontWeight:"bold", width: '12%', fontSize:'10px', paddingLeft:'8%', color: Colors.textColor}}>Account Name</TableCell>
                                    <TableCell style={{ fontWeight:"bold", width: '12%', fontSize:'10px', paddingLeft:'8%', color: Colors.textColor}}>Mode</TableCell>
                                    <TableCell style={{ fontWeight:"bold", width: '10%', fontSize:'10px', paddingLeft:'8%', color: Colors.textColor}}>Amount</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                <TableRow>
                                    <TableCell style={{fontSize:'10px', textAlign: 'start', color: Colors.textColor}}>
                                        {data.status === 'Transaction Successful' ? 'Successful'
                                            : data.status === 'Transaction Pending' ? 'Pending'
                                                : data.status === 'REFUND' ? 'Refund'
                                                    : data.status === 'Transaction Failed' ? 'Failed'
                                                        : data.status || 'N/A'} {/* Default value if no match */}
                                    </TableCell>
                                    {/* <TableCell style={{fontSize:'10px', paddingLeft:'3%', color: Colors.textColor}}>{data.externalRef || 'N/A'}</TableCell> */}
                                    <TableCell style={{fontSize:'10px', paddingLeft:'3%', color: Colors.textColor}}>{data.txnReferenceId|| 'N/A'}</TableCell>
                                    <TableCell style={{fontSize:'10px', color: Colors.textColor}}>{data.payeeAccount || 'N/A'}</TableCell>
                                    <TableCell style={{fontSize:'10px', color: Colors.textColor}}>{data.payerName || 'N/A'}</TableCell>
                                    <TableCell style={{fontSize:'10px', paddingLeft:'8%', color: Colors.textColor}}>{data.payeeName || 'N/A'}</TableCell>                                                          
                                    <TableCell style={{fontSize:'10px', paddingLeft:'8%', color: Colors.textColor}}>{data.transfer_mode || 'N/A'}</TableCell>                                                          
                                    <TableCell style={{fontSize:'10px', paddingLeft:'9%', color: Colors.textColor}}>{data.txnValue || 'N/A'}</TableCell>                                  
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableContainer>

                    <Grid style={{ marginTop:'4%', display:'flex', alignItems:'center', justifyContent:'space-between'}}>
                    <Grid>
                        <Typography style={{ fontWeight:"bold", fontSize:"22px" }}>DRACHMA FINANCIAL SERVICES PRIVATE LIMITED</Typography>
                        <Typography style={{ fontWeight:'bold', fontSize:'14px' }}>
                            Thank you for transacting with us!
                        </Typography>
                        <Typography color='textSecondary' style={{fontSize:'12px', color: Colors.textColor}}>
                            This is a system generated receipt hence does not require any signature.
                        </Typography>
                        <Typography color='textSecondary' style={{fontSize:'12px', color: Colors.textColor}}>
                            Queries? Write to caredrachma@gmail.com
                        </Typography>
                    </Grid>
                    <Grid>
                        <Divider/>
                        <Grid>
                            <Typography style={{ fontWeight:'bold' }}>Total Amount : {data.txnValue}</Typography>
                        </Grid>
                    </Grid>
                </Grid>
                </Grid>
            </Paper>
        </Container>
    );
}

export default PayoutReportInvoice;
