import React, { useState } from "react";
import axios from "axios";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";

const PaymentContainer = ({ txnid, onClose, paymentUrlcon }) => {
  const [paymentUrl, setPaymentUrl] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchPaymentUrl = async () => {
    try {
      const response = await axios.post(
        "https://testapi.ipaisa.co.in/myapp/auth/transaction-api-v2",
        { txnid },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response.data.status === 1) {
        setPaymentUrl(response.data.paymentUrl); // Adjust according to the API response
      } else {
        console.error("Error fetching payment URL");
      }
    } catch (error) {
      console.error("Error fetching payment URL:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch the payment URL when the component is rendered
  if (loading) {
    fetchPaymentUrl();
  }

  return (
    <Dialog open={true} onClose={onClose}>
      <DialogTitle>Payment</DialogTitle>
      <DialogContent>
        {loading ? (
          <p>Loading...</p>
        ) : (
          paymentUrl && (
            <iframe
              title="Payment Gateway"
              src={paymentUrl}
              width="100%"
              height="500px"
              frameBorder="0"
            ></iframe>
          )
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="primary">
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default PaymentContainer;
