import React from "react";
import {
  Dialog,
  DialogContent,
  Typography,
  Button,
  Box,
  Grid,
  Divider,
} from "@mui/material";

const PaymentConfirmationModal = ({ 
  open, 
  onClose, 
  onProceedToPay, 
  billDetails, 
  walletBalance = 1000 
}) => {
  return (
    <Dialog 
      open={open} 
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        style: {
          borderRadius: "16px",
          padding: "8px",
        }
      }}
    >
      <DialogContent style={{ padding: "24px" }}>
        {/* Header */}
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6" style={{ fontWeight: "600", color: "#333" }}>
            Electricity Bill Payment
          </Typography>
          <Box style={{ 
            backgroundColor: "#007BFF", 
            color: "white", 
            padding: "4px 8px", 
            borderRadius: "4px",
            fontSize: "12px"
          }}>
            Bharat Connect
          </Box>
        </Box>

        {/* Main Content Layout - Left: Bill Details, Right: Wallet */}
        <Grid container spacing={3}>
          {/* Left Side - Bill Details */}
          <Grid item xs={12} md={7}>
            <Typography variant="h6" style={{ fontWeight: "600", marginBottom: "16px" }}>
              Confirm your payment
            </Typography>

            {/* Payment Details */}
            <Grid container spacing={2} style={{ marginBottom: "16px" }}>
              <Grid item xs={6}>
                <Typography variant="body2" color="textSecondary">
                  Consumer Number
                </Typography>
                <Typography variant="body1" style={{ fontWeight: "500" }}>
                  {billDetails?.CustomerParamsDetails?.[0]?.Value || "N/A"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="body2" color="textSecondary">
                  BU
                </Typography>
                <Typography variant="body1" style={{ fontWeight: "500" }}>
                  {billDetails?.BillNumber?.slice(-4) || "N/A"}
                </Typography>
              </Grid>
            </Grid>

            <Grid container spacing={2} style={{ marginBottom: "16px" }}>
              <Grid item xs={12}>
                <Typography variant="body2" color="textSecondary">
                  Customer Name
                </Typography>
                <Typography variant="body1" style={{ fontWeight: "500" }}>
                  {billDetails?.CustomerName || "N/A"}
                </Typography>
              </Grid>
            </Grid>

            <Grid container spacing={2} style={{ marginBottom: "16px" }}>
              <Grid item xs={6}>
                <Typography variant="body2" color="textSecondary">
                  Bill Date
                </Typography>
                <Typography variant="body1" style={{ fontWeight: "500" }}>
                  {billDetails?.BillPeriod || "Dec-24"}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="body2" color="textSecondary">
                  Due Date
                </Typography>
                <Typography variant="body1" style={{ fontWeight: "500" }}>
                  {billDetails?.BillDueDate || "30-12-2024"}
                </Typography>
              </Grid>
            </Grid>

            <Grid container spacing={2} style={{ marginBottom: "24px" }}>
              <Grid item xs={6}>
                <Typography variant="body2" color="textSecondary">
                  Amount
                </Typography>
                <Typography variant="body1" style={{ fontWeight: "600", fontSize: "18px" }}>
                  ₹{billDetails?.BillAmount || "0"}
                </Typography>
              </Grid>
            </Grid>

            {/* Proceed to Pay Button */}
            <Button
              variant="contained"
              fullWidth
              onClick={onProceedToPay}
              style={{
                backgroundColor: "#007BFF",
                color: "white",
                padding: "12px",
                borderRadius: "8px",
                fontWeight: "600",
                textTransform: "none"
              }}
            >
              Proceed to Pay
            </Button>
          </Grid>

          {/* Right Side - Wallet Balance */}
          <Grid item xs={12} md={5}>
            <Box 
              style={{
                backgroundColor: "#007BFF",
                borderRadius: "12px",
                padding: "16px",
                color: "white",
                textAlign: "center",
                height: "fit-content"
              }}
            >
              <Typography variant="h6" style={{ fontWeight: "600", marginBottom: "8px" }}>
                Wallet Balance
              </Typography>
              <Typography variant="h4" style={{ fontWeight: "700", marginBottom: "12px" }}>
                ₹{walletBalance}
              </Typography>
              <Button
                variant="contained"
                fullWidth
                style={{
                  backgroundColor: "white",
                  color: "#007BFF",
                  fontWeight: "600",
                  textTransform: "none",
                  borderRadius: "8px"
                }}
              >
                Update Wallet
              </Button>
            </Box>
          </Grid>
        </Grid>
      </DialogContent>
    </Dialog>
  );
};

export default PaymentConfirmationModal;
