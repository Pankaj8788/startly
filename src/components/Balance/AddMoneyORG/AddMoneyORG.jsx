import React, { useState, useEffect } from "react";
import {
  Backdrop,
  Box,
  Button,
  Container,
  Grid,
  Paper,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Tabs,
  Tab,
} from "@mui/material";
import { toast } from "react-toastify";
import WalletBalanceComponent from "../WalletBalanceComponent";
import { PartnerArrowIcon } from "../../../res/NewWebIcons";
import MoneyAddedSucc from "../MoneyAddedSucc";
import MoneyFailedtoAdd from "../MoneyFailedtoAdd";
import axios from "axios";
import IpinModal from "../../IpaisaMpin/IpinModal";
import SetPasswordModal from "../../IpaisaMpin/SetIPMpin";
import iPaisaLoader from "../../Assets/iPaisaLoaderKamran/iPaisaLoaderKamran.gif";
import QrCodeIcon from '@mui/icons-material/QrCode';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import PaymentIcon from '@mui/icons-material/Payment';

// Import our organized components
import PaymentGatewayComponent from './PaymentGatewayComponent';
import QrPaymentComponent from './QrPaymentComponent';
import UpiCollectComponent from './UpiCollectComponent';
import PaymentPopupsComponent from './PaymentPopupsComponent';

const AddMoneyORG = () => {
  const [walletBalance, setWalletBalance] = useState(0);
  const [txnid, setTxnid] = useState("");
  const [moneyaddedpop, setMoneyaddedpop] = useState(false);
  const [moneyfailedtoadd, setMoneyfailedtoadd] = useState(false);
  const [openIpinModal, setOpenIpinModal] = useState(false);
  const [openSetPasswordModal, setOpenSetPasswordModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Hybrid payment states
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [paymentUrl, setPaymentUrl] = useState("");
  const [iframeError, setIframeError] = useState(false);
  const [currentTxnId, setCurrentTxnId] = useState(null);
  
  // Tab states
  const [activeTab, setActiveTab] = useState(0);
  
  // QR Payment states
  const [qrPaymentSuccess, setQrPaymentSuccess] = useState(false);
  const [qrPaymentFailed, setQrPaymentFailed] = useState(false);
  const [qrTransactionData, setQrTransactionData] = useState(null);

  // UPI Payment states
  const [upiPaymentSuccess, setUpiPaymentSuccess] = useState(false);
  const [upiPaymentFailed, setUpiPaymentFailed] = useState(false);
  const [upiTransactionData, setUpiTransactionData] = useState(null);

  const handleClose = () => {
    setMoneyaddedpop(false);
    setMoneyfailedtoadd(false);
    setOpenIpinModal(false);
    setOpenSetPasswordModal(false);
    setPaymentDialogOpen(false);
    setPaymentUrl("");
    setIframeError(false);
    setCurrentTxnId(null);
  };

  const fetchWalletBalance = async () => {
    try {
      const token = sessionStorage.getItem("jwtToken");
      const response = await axios.get(
        "https://testapi.ipaisa.co.in/myapp/auth/getwalletbalance",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setWalletBalance(response.data.walletBalance);
    } catch (error) {
      console.error("Error fetching wallet balance:", error);
    }
  };

  useEffect(() => {
    fetchWalletBalance();
  }, []);

  // Iframe event handlers
  const handleIframeLoad = () => {
    console.log("Iframe loaded successfully");
    setIframeError(false);
  };

  const handleIframeError = () => {
    console.log("Iframe failed to load, falling back to window.open");
    setIframeError(true);
  };

  const handleClosePaymentDialog = () => {
    setPaymentDialogOpen(false);
    setPaymentUrl("");
    setIframeError(false);
    setCurrentTxnId(null);
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  return (
    <Box style={{ padding: "2rem", marginTop: "calc(3% + 56px)" }}>
      {/* Loader backdrop */}
      <Backdrop
        sx={{
          color: "#fff",
          zIndex: (theme) => theme.zIndex.drawer + 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
        open={isLoading}
      >
        <img src={iPaisaLoader} alt="Loading..." />
        <Typography sx={{ marginTop: "1%", fontSize: "16px" }}>
          Processing...
        </Typography>
      </Backdrop>
      
      <Grid>
        <Grid
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1%",
            justifyContent: "start",
          }}
        >
          <Typography
            color="textSecondary"
            style={{ fontFamily: "sans-serif", fontSize: "13px" }}
          >
            Balance
          </Typography>
          <PartnerArrowIcon />
          <Typography
            color="textSecondary"
            style={{ fontFamily: "sans-serif", fontSize: "13px" }}
          >
            Add Money
          </Typography>
        </Grid>
        <Grid
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "1%",
          }}
        >
          <Grid>
            <Typography
              style={{
                fontWeight: "bold",
                fontFamily: "sans-serif",
                fontSize: "19px",
                color: "#343C6A",
              }}
            >
              {activeTab === 0 ? "Add Money" : activeTab === 1 ? "QR Payment" : "UPI Payment"}
            </Typography>
          </Grid>
        </Grid>
      </Grid>
      
      <Grid container spacing={2} style={{ marginTop: "3%" }}>
        <WalletBalanceComponent walletBalance={walletBalance} />
        <Grid item xs={12} md={8} order={{ xs: 2, md: 1 }}>
          <Paper
            style={{ boxShadow: "none", padding: "2rem", borderRadius: "8px" }}
          >
            {/* Tabs for Add Money, QR Payment, and UPI Payment */}
            <Box sx={{ 
              borderBottom: 1, 
              borderColor: 'divider', 
              mb: 3,
              '& .MuiTabs-root': {
                minHeight: { xs: 'auto', sm: 48 }
              }
            }}>
              <Tabs 
                value={activeTab} 
                onChange={handleTabChange}
                variant="scrollable"
                scrollButtons="auto"
                allowScrollButtonsMobile
                sx={{
                  '& .MuiTabs-flexContainer': {
                    flexDirection: { xs: 'column', sm: 'row' },
                    gap: { xs: 1, sm: 0 }
                  },
                  '& .MuiTab-root': {
                    minHeight: { xs: 56, sm: 48 },
                    padding: { xs: '12px 16px', sm: '12px 24px' },
                    fontSize: { xs: '0.875rem', sm: '0.9375rem' },
                    fontWeight: 600,
                    textTransform: 'none',
                    borderRadius: { xs: '12px', sm: '8px 8px 0 0' },
                    margin: { xs: '0 8px 8px 8px', sm: '0 4px 0 0' },
                    background: { xs: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)', sm: 'transparent' },
                    border: { xs: '1px solid rgba(0,0,0,0.1)', sm: 'none' },
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      background: { 
                        xs: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
                        sm: 'rgba(25, 118, 210, 0.04)' 
                      },
                      color: { xs: 'white', sm: 'inherit' },
                      transform: { xs: 'translateY(-2px)', sm: 'none' },
                      boxShadow: { xs: '0 4px 12px rgba(0,0,0,0.15)', sm: 'none' }
                    },
                    '&.Mui-selected': {
                      background: { 
                        xs: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)', 
                        sm: 'transparent' 
                      },
                      color: { xs: 'white', sm: '#1976d2' },
                      boxShadow: { xs: '0 6px 20px rgba(33, 150, 243, 0.3)', sm: 'none' },
                      '& .MuiSvgIcon-root': {
                        color: { xs: 'white', sm: '#1976d2' }
                      }
                    }
                  },
                  '& .MuiTabs-indicator': {
                    display: { xs: 'none', sm: 'block' },
                    height: 3,
                    borderRadius: '3px 3px 0 0',
                    background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)'
                  },
                  '& .MuiTabs-scrollButtons': {
                    display: { xs: 'none', sm: 'flex' }
                  }
                }}
              >
                <Tab 
                  label="Add Money" 
                  icon={<AccountBalanceWalletIcon />}
                  iconPosition="start"
                />
                <Tab 
                  label="QR Payment" 
                  icon={<QrCodeIcon />}
                  iconPosition="start"
                />
                <Tab 
                  label="UPI Payment" 
                  icon={<PaymentIcon />}
                  iconPosition="start"
                />
              </Tabs>
            </Box>

            {/* Add Money Tab Content */}
            {activeTab === 0 && (
              <PaymentGatewayComponent
                walletBalance={walletBalance}
                fetchWalletBalance={fetchWalletBalance}
                setMoneyaddedpop={setMoneyaddedpop}
                setMoneyfailedtoadd={setMoneyfailedtoadd}
                setOpenIpinModal={setOpenIpinModal}
                setOpenSetPasswordModal={setOpenSetPasswordModal}
                setPaymentDialogOpen={setPaymentDialogOpen}
                setPaymentUrl={setPaymentUrl}
                setIframeError={setIframeError}
                setCurrentTxnId={setCurrentTxnId}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
              />
            )}

            {/* QR Payment Tab Content */}
            {activeTab === 1 && (
              <QrPaymentComponent
                fetchWalletBalance={fetchWalletBalance}
                setQrPaymentSuccess={setQrPaymentSuccess}
                setQrPaymentFailed={setQrPaymentFailed}
                setQrTransactionData={setQrTransactionData}
              />
            )}
            
            {/* UPI Payment Tab Content */}
            {activeTab === 2 && (
              <UpiCollectComponent
                fetchWalletBalance={fetchWalletBalance}
                setUpiPaymentSuccess={setUpiPaymentSuccess}
                setUpiPaymentFailed={setUpiPaymentFailed}
                setUpiTransactionData={setUpiTransactionData}
              />
            )}
          </Paper>
        </Grid>
      </Grid>

      {/* Success/Failure Modals */}
      {moneyaddedpop && (
        <MoneyAddedSucc open={moneyaddedpop} handleClose={handleClose} />
      )}
      {moneyfailedtoadd && (
        <MoneyFailedtoAdd open={moneyfailedtoadd} handleClose={handleClose} />
      )}
      
      {/* MPIN Modals */}
      {sessionStorage.getItem("isTxnMpinSet") === "False" ? (
        <SetPasswordModal
          open={openSetPasswordModal}
          onClose={() => setOpenSetPasswordModal(false)}
          onMpinValid={() => {}} // This will be handled by PaymentGatewayComponent
        />
      ) : (
        <IpinModal
          open={openIpinModal}
          onClose={handleClose}
          onMpinValid={() => {}} // This will be handled by PaymentGatewayComponent
        />
      )}

      {/* Payment Gateway Dialog - Hybrid Approach */}
      <Dialog
        open={paymentDialogOpen}
        onClose={handleClosePaymentDialog}
        maxWidth="md"
        fullWidth
        PaperProps={{
          style: { height: "80vh" }
        }}
      >
        <DialogTitle>
          Payment Gateway
          <Button
            onClick={handleClosePaymentDialog}
            style={{ float: "right", marginTop: "-8px" }}
          >
            ✕
          </Button>
        </DialogTitle>
        <DialogContent>
          {iframeError && (
            <Alert severity="warning" style={{ marginBottom: "1rem" }}>
              Payment gateway cannot be displayed in this window. Opening in new window...
            </Alert>
          )}

          {paymentUrl && !iframeError && (
            <iframe
              src={paymentUrl}
              width="100%"
              height="100%"
              frameBorder="0"
              onLoad={handleIframeLoad}
              onError={handleIframeError}
              style={{ minHeight: "400px" }}
              title="Payment Gateway"
            />
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClosePaymentDialog} color="primary">
            Close
          </Button>
        </DialogActions>
      </Dialog>

      {/* Payment Success/Failure Popups */}
      <PaymentPopupsComponent
        qrPaymentSuccess={qrPaymentSuccess}
        setQrPaymentSuccess={setQrPaymentSuccess}
        qrPaymentFailed={qrPaymentFailed}
        setQrPaymentFailed={setQrPaymentFailed}
        qrTransactionData={qrTransactionData}
        upiPaymentSuccess={upiPaymentSuccess}
        setUpiPaymentSuccess={setUpiPaymentSuccess}
        upiPaymentFailed={upiPaymentFailed}
        setUpiPaymentFailed={setUpiPaymentFailed}
        upiTransactionData={upiTransactionData}
      />
    </Box>
  );
};

export default AddMoneyORG;
