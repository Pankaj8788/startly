import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Grid,
  Checkbox,
  FormControlLabel,
  Link,
  Modal,
  List,
  ListItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
} from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { toast } from 'react-toastify';
import axios from 'axios';

const PaymentGatewayComponent = ({ 
  walletBalance,
  fetchWalletBalance,
  setMoneyaddedpop,
  setMoneyfailedtoadd,
  setOpenIpinModal,
  setOpenSetPasswordModal,
  setPaymentDialogOpen,
  setPaymentUrl,
  setIframeError,
  setCurrentTxnId,
  isLoading,
  setIsLoading
}) => {
  const [isTCChecked, setIsTCChecked] = useState(false);
  const [openTermsModal, setTermsOpenModal] = useState(false);
  const [tc, setTC] = useState([]);
  const [providerName, setProviderName] = useState("");
  const [formValues, setFormValues] = useState({ amount: "", remark: "" });

  const inputHeight = "60px";

  const validationSchema = Yup.object().shape({
    amount: Yup.number()
      .typeError("Amount must be a number")
      .positive("Amount must be positive")
      .required("Amount is required"),
    remark: Yup.string().required("Remark is required"),
  });

  const formik = useFormik({
    initialValues: {
      amount: "",
      remark: "",
    },
    validationSchema,
    onSubmit: (values) => {
      setFormValues(values);
      handleOpenModal();
    },
  });

  const fetchTC = async () => {
    try {
      const token = sessionStorage.getItem("jwtToken");
      const response = await axios.get(
        "https://testapi.ipaisa.co.in/myapp/auth/getTAndC",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          params: { serviceType: "payin" },
        }
      );
      console.log(response.data?.body?.data);
      setTC(response.data?.body?.data || []);
    } catch (error) {
      console.error("Error fetching wallet balance:", error);
    }
  };

  useEffect(() => {
    fetchTC();
  }, []);

  const handleCloseTerms = () => {
    setTermsOpenModal(false);
  };

  const handleTCCheckboxChange = (event) => {
    setIsTCChecked(event.target.checked);
  };

  const handleOpenModal = () => {
    const isTxnMpinSet = sessionStorage.getItem("isTxnMpinSet");

    if (isTxnMpinSet === "False") {
      toast.error("Please set IPin first.");
      setTimeout(() => {
        setOpenSetPasswordModal(true);
      }, 3000);
    } else {
      setOpenIpinModal(true);
      activePg();
    }
  };

  const activePg = async (values) => {
    try {
      const token = sessionStorage.getItem("jwtToken");
      const response = await axios.get(
        "https://testapi.ipaisa.co.in/myapp/auth/get-active-pg-provider",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Check if the response is successful
      if (response.status === 200) {
        const { providerName, status } = response.data.data;
        console.log(providerName, "HEEEEEEEE");
        setProviderName(providerName);
        // Handle different providers
        if (status === "ACTIVE") {
          if (providerName === "RAZORPAY") {
            // await handlePaymentClick(values); // Call Razorpay payment flow
          } else if (providerName === "EASEBUZZ") {
            // await initiatePayment(values); // Call Easebuzz payment flow
          } else if(providerName==="SHDFC")
            {

            } else if(
            providerName === "UCASHFREE" ||
            providerName === "TCASHFREE"
          ) {
            // await initiatePayment(values); // Call Easebuzz payment flow
          } else {
            toast.error(`Payment gateway "${providerName}" is not supported.`);
          }
        } else {
          toast.error(`Payment gateway "${providerName}" is not active.`);
        }
      } else {
        toast.error("No active payment gateway provider found.");
      }
    } catch (error) {
      console.error("Error fetching active payment gateway:", error);
      toast.error(
        "An error occurred while fetching the payment gateway provider."
      );
    }
  };

  const createOrder = async (amount, remark) => {
    try {
      const token = sessionStorage.getItem("jwtToken");
      const response = await axios.post(
        "https://testapi.ipaisa.co.in/myapp/auth/razorpay/create-order",
        { amount, remark },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return response.data;
    } catch (error) {
      console.error("Error creating order:", error);
      toast.error("Failed to create order.");
      return null;
    }
  };

  const createCashOrder = async (amount, remark, cashfreeV) => {
    try {
      const token = sessionStorage.getItem("jwtToken");
      const response = await axios.post(
        "https://testapi.ipaisa.co.in/myapp/auth/cashfree/create-order",
        { amount, remark, cashfreeV },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return response.data;
    } catch (error) {
      console.error("Error creating CashFree order:", error);
      toast.error("Failed to create CashFree order.");
      return null;
    }
  };

  const createHdfcOrder = async (amount, remark) => {
    try {
      console.log("INSIDE CREATE OF HDFC")
      const token = sessionStorage.getItem("jwtToken");
      const integerAmount = Math.round(amount);

      const response = await axios.post(
        "https://testapi.ipaisa.co.in/myapp/auth/hdfc/create-order",
        { amount: integerAmount, remark },
        {
          headers: { 
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
        }
      );

      console.log("HDFC API Response:", response.data)
      console.log("Response structure:", {
        success: response.data?.success,
        message: response.data?.message,
        data: response.data?.data
      })
      
      // Fix the response mapping based on the actual API response structure
      if (response.data && response.data.success && response.data.data) {
        const orderData = response.data.data;
        console.log("HDFC Order Data:", orderData);
        console.log("Available fields in orderData:", Object.keys(orderData));
        console.log("Payment URL field check:", {
          data: orderData.data,
          paymentUrl: orderData.paymentUrl,
          payment_url: orderData.payment_url,
          url: orderData.url,
          gatewayUrl: orderData.gatewayUrl,
          gateway_url: orderData.gateway_url
        });
        
        // Store transaction data in localStorage for status checking (persists across sessions)
        if (orderData.Txn_id) {
          localStorage.setItem("hdfc_txn_id", orderData.Txn_id);
          localStorage.setItem("hdfc_payment_url", orderData.paymentUrl);
          localStorage.setItem("hdfc_amount", amount);
          localStorage.setItem("hdfc_remark", remark);
          console.log("Stored HDFC Txn ID in localStorage:", orderData.Txn_id);
        }
        
        return orderData;
      } else {
        console.error("Invalid HDFC response structure:", response.data);
        toast.error("Invalid response from HDFC order creation");
        return null;
      }
    } catch (error) {
      console.error("Error creating HDFC order:", error);
      toast.error("Failed to create HDFC order.");
      return null;
    }
  };

  // Payment handling RazorPay
  const handlePayment = async (orderData, popupRef) => {
    const openpageURL = `/pgpage?pg=RAZORPAY&orderdata=${encodeURIComponent(JSON.stringify(orderData))}`;
    if (popupRef) {
      popupRef.location = openpageURL;
      popupRef.focus();
      const checkWindowClosed = setInterval(() => {
        if (popupRef.closed) {
          clearInterval(checkWindowClosed);
          fetchWalletBalance();
          txnStatusCheck(orderData?.id, "RAZORPAY");
        }
      }, 1000);
    }
  };

  // CashFree
  const cashFreePayment = async (orderData, pgName, popupRef) => {
    const openpageURL = `/pgpage?pg=${pgName}&orderdata=${encodeURIComponent(JSON.stringify(orderData))}`;
    if (popupRef) {
      popupRef.location = openpageURL;
      popupRef.focus();
      const checkWindowClosed = setInterval(() => {
        if (popupRef.closed) {
          clearInterval(checkWindowClosed);
          fetchWalletBalance();
          txnStatusCheck(orderData?.orderId, pgName);
        }
      }, 1000);
    }
  };

  // Enhanced HDFC with hybrid approach
  const hdfcPayment = async (paymentUrl, popupRef, txnid) => {
    if (!paymentUrl) {
      toast.error("Invalid payment URL");
      if (popupRef) popupRef.close();
      return;
    }

    // For HDFC, directly use window.open as it has strict security policies
    // that prevent iframe embedding and may block direct access
    console.log("HDFC Payment URL:", paymentUrl);
    console.log("HDFC Transaction ID:", txnid);
    
    if (popupRef) {
      // Try to open in the existing popup first
      try {
        popupRef.location = paymentUrl;
        popupRef.focus();
        
        // Monitor the popup - HDFC will redirect to /payment-status
        const checkWindowClosed = setInterval(() => {
          if (popupRef.closed) {
            clearInterval(checkWindowClosed);
            fetchWalletBalance();
            // HDFC will handle the redirect to payment-status page
            console.log("HDFC payment window closed, waiting for redirect to payment-status");
          }
        }, 1000);

        // Auto-close after 5 minutes if not closed
        setTimeout(() => {
          if (!popupRef.closed) {
            popupRef.close();
            console.log("HDFC payment window closed after 5 minutes");
          }
        }, 300000);
      } catch (error) {
        console.error("Error opening HDFC payment:", error);
        // Fallback: try to open in new window
        const newWindow = window.open(paymentUrl, "_blank");
        if (newWindow) {
          newWindow.focus();
          // Monitor the new window
          const checkNewWindowClosed = setInterval(() => {
            if (newWindow.closed) {
              clearInterval(checkNewWindowClosed);
              fetchWalletBalance();
              console.log("HDFC payment window closed, waiting for redirect to payment-status");
            }
          }, 1000);
        } else {
          toast.error("Popup blocked. Please allow popups for this site.");
        }
      }
    } else {
      // Fallback: open in new window if no popup reference
      const newWindow = window.open(paymentUrl, "_blank");
      if (newWindow) {
        newWindow.focus();
        // Monitor the new window
        const checkNewWindowClosed = setInterval(() => {
          if (newWindow.closed) {
            clearInterval(checkNewWindowClosed);
            fetchWalletBalance();
            console.log("HDFC payment window closed, waiting for redirect to payment-status");
          }
        }, 1000);
      } else {
        toast.error("Popup blocked. Please allow popups for this site.");
      }
    }
  };

  // Enhanced Easebuzz with hybrid approach
  const initiatePayment = async (values, popupRef) => {
    try {
      const paymentData = {
        txnid: "iPaisa" + new Date().getTime(),
        amount: values.amount,
        productinfo: "Add Money",
        firstname: "Edsom",
        phone: "8378054080",
        email: "edsomfintech@gmail.com",
        surl: "https://ipaisa.co.in/pgpage",
        furl: "https://ipaisa.co.in/pgpage",
      };

      const token = sessionStorage.getItem("jwtToken");
      const response = await axios.post(
        "https://testapi.ipaisa.co.in/myapp/auth/easebuzz/initiate-payment",
        paymentData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.status === 1) {
        const accessKey = response.data.data;
        const paymentUrl = `https://pay.easebuzz.in/pay/${accessKey}`;
        
        // For Easebuzz, try iframe first
        setPaymentUrl(paymentUrl);
        setPaymentDialogOpen(true);
        
        // Set a timeout to check if iframe loads successfully
        setTimeout(() => {
          // If iframe fails, fall back to window.open
          fallbackToWindowOpen(paymentUrl, popupRef);
        }, 3000);
      } else {
        toast.error("Failed to initiate payment");
        if (popupRef) popupRef.close();
      }
    } catch (error) {
      console.error("Error initiating payment:", error);
      if (popupRef) popupRef.close();
    }
  };

  // Fallback to window.open if iframe fails
  const fallbackToWindowOpen = (paymentUrl, popupRef) => {
    setPaymentDialogOpen(false);
    toast.info("Opening payment gateway in new window...");
    
    if (popupRef) {
      try {
        popupRef.location = paymentUrl;
        popupRef.focus();
        const checkWindowClosed = setInterval(() => {
          if (popupRef.closed) {
            clearInterval(checkWindowClosed);
            fetchWalletBalance();
            if (setCurrentTxnId) {
              handlePaymentStatus(setCurrentTxnId);
            }
          }
        }, 1000);
      } catch (error) {
        console.error("Error in fallback:", error);
        // Final fallback: open in completely new window
        const newWindow = window.open(paymentUrl, "_blank");
        if (newWindow) {
          newWindow.focus();
        } else {
          toast.error("Popup blocked. Please allow popups for this site.");
        }
      }
    } else {
      // No popup reference, open in new window
      const newWindow = window.open(paymentUrl, "_blank");
      if (newWindow) {
        newWindow.focus();
      } else {
        toast.error("Popup blocked. Please allow popups for this site.");
      }
    }
  };

  const handleConfirmPayment = async () => {
    setIsLoading(true);

    setTimeout(async () => {
      setOpenIpinModal(false);
      const activeService = sessionStorage.getItem("payinService");

      // Open a blank popup window immediately (in response to user action)
      const popupRef = window.open("", "_blank");
      if (!popupRef) {
        toast.error("Popup blocked! Please allow popups for this site.");
        setIsLoading(false);
        return;
      }

      if (providerName === activeService) {
        if (activeService === "SHDFC") {
          const { amount, remark } = formValues;
          const orderData = await createHdfcOrder(amount, remark);
          console.log("HDFC Order Data in handleConfirmPayment:", orderData);
          
          // Check for different possible field names for payment URL
          const paymentUrl = orderData?.data || orderData?.paymentUrl || orderData?.payment_url || orderData?.url || orderData?.gatewayUrl || orderData?.gateway_url;
          
          if (orderData && paymentUrl) {
            console.log("Found payment URL:", paymentUrl);
            // Store transaction ID for HDFC
            const txnid = orderData.Txn_id || "iPaisa" + new Date().getTime();
            setCurrentTxnId(txnid);
            
            // Store additional data for status checking in localStorage
            localStorage.setItem("hdfc_payment_url", paymentUrl);
            localStorage.setItem("hdfc_amount", amount);
            localStorage.setItem("hdfc_remark", remark);
            
            await hdfcPayment(paymentUrl, popupRef, txnid);
          } else {
            console.error("No payment URL found in order data:", orderData);
            toast.error("Failed to initiate HDFC payment - No payment URL");
            popupRef.close();
          }
        } else if (providerName === "EASEBUZZ") {
          await initiatePayment(formValues, popupRef);
        } else if (providerName === "RAZORPAY") {
          const { amount, remark } = formValues;
          try {
            const orderData = await createOrder(amount, remark);
            if (orderData) {
              await handlePayment(orderData, popupRef);
            } else {
              toast.error("Order creation failed for RAZORPAY.");
              popupRef.close();
            }
          } catch (error) {
            toast.error("Error during RAZORPAY payment process.");
            popupRef.close();
          }
        } else if (
          providerName === "TCASHFREE" ||
          providerName === "UCASHFREE"
        ) {
          try {
            const { amount, remark } = formValues;
            var orderData;
            if (providerName === "TCASHFREE") {
              orderData = await createCashOrder(amount, remark, "007");
            } else {
              orderData = await createCashOrder(amount, remark, "009");
            }
            if (orderData) {
              await cashFreePayment(orderData, providerName, popupRef);
            } else {
              toast.error("Order creation failed for CASHFREE.");
              popupRef.close();
            }
          } catch (error) {
            toast.error("Error during CASHFREE payment process.");
            popupRef.close();
          }
        } else {
          toast.error("Unsupported payment provider: " + providerName);
          popupRef.close();
        }
      } else {
        toast.error(
          `Mismatch: Active service (${activeService}) does not match provider (${providerName}).`
        );
        popupRef.close();
      }
      setIsLoading(false);
    }, 1000);
  };

  const txnStatusCheck = async (orderNo, pg) => {
    const url =
      "https://testapi.ipaisa.co.in/myapp/auth/get-pg-transaction-status";
    const headers = {
      id: orderNo,
      service: pg,
    };

    try {
      const response = await axios.get(url, { headers });
      if (response.status === 200) {
        const { status, message } = response.data;

        if (
          status?.toLowerCase() === "success" ||
          status?.toLowerCase() === "captured"
        ) {
          toast.success("Funds Added Successfully");
          setMoneyaddedpop(true);
          setMoneyfailedtoadd(false);
          formik.resetForm();
        } else {
          toast.error("Payment failed: " + (message || "Unknown error"));
          setMoneyfailedtoadd(true);
          setMoneyaddedpop(false);
        }
      }
      return response.data;
    } catch (error) {
      console.error("Error checking transaction status:", error);
      return null;
    }
  };

  // RazorPay
  const handlePaymentStatus = async (txnid) => {
    try {
      const token = sessionStorage.getItem("jwtToken");
      const response = await axios.post(
        "https://testapi.ipaisa.co.in/myapp/auth/transaction-api-v2",
        { txnid },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 200) {
        const { status, message } = response.data;

        if (status.toLowerCase() === "success") {
          toast.success("Funds Added Successfully");
          setMoneyaddedpop(true);
          setMoneyfailedtoadd(false);
          formik.resetForm();
        } else {
          toast.error("Payment failed: " + (message || "Unknown error"));
          setMoneyfailedtoadd(true);
          setMoneyaddedpop(false);
        }
        await fetchWalletBalance();
      } else {
        toast.error(
          "Payment failed: " + (response.data.message || "Unknown error")
        );
        setMoneyfailedtoadd(true);
        setMoneyaddedpop(false);
        toast.error("An error occurred while verifying the payment.");
      }
    } catch (error) {
      console.error("Error verifying payment:", error);
      setMoneyfailedtoadd(true);
      setMoneyaddedpop(false);
      toast.error("An error occurred while verifying the payment.");
    }
  };

  const handleAmountChange = (e) => {
    const { name, value } = e.target;
    let validValue = value.replace(/[^0-9]/g, "");
    if (validValue.startsWith("0") && validValue.length > 1) {
      validValue = validValue.replace(/^0+/, "");
    }
    if (validValue === "0") {
      validValue = "";
    }
    formik.setFieldValue(name, validValue);
  };

  const handleCancel = () => {
    formik.resetForm(); // Clear form on Cancel
  };

  return (
    <>
      <form onSubmit={formik.handleSubmit} style={{ width: "100%" }}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <Typography variant="h7">Amount</Typography>
            <TextField
              name="amount"
              type="text"
              value={formik.values.amount}
              onChange={handleAmountChange}
              fullWidth
              required
              InputLabelProps={{ style: { height: "2.5em" } }}
              error={
                formik.touched.amount && Boolean(formik.errors.amount)
              }
              helperText={formik.touched.amount && formik.errors.amount}
            />
          </Grid>
          <Grid item xs={12}>
            <Typography variant="h7">Remark</Typography>
            <TextField
              name="remark"
              value={formik.values.remark}
              onChange={formik.handleChange}
              fullWidth
              required
              InputLabelProps={{ style: { height: "2.5em" } }}
              error={
                formik.touched.remark && Boolean(formik.errors.remark)
              }
              helperText={formik.touched.remark && formik.errors.remark}
            />
          </Grid>
          <Grid item xs={12}>
            <Box display="flex" flexDirection="column" alignItems="start">
              {/* Terms and Conditions Checkbox */}
              <Box display="flex" alignItems="center">
                <Checkbox
                  checked={isTCChecked}
                  onChange={handleTCCheckboxChange}
                  color="primary"
                />
                <Typography variant="body2">
                  I accept the&nbsp;
                  <Link
                    component="button"
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation(); // Prevent any unwanted bubbling
                      setTermsOpenModal(true); // Ensure only the terms modal opens
                    }}
                    style={{
                      color: "#027BFE",
                      textDecoration: "underline",
                    }}
                  >
                    Terms and Conditions
                  </Link>
                </Typography>
              </Box>
            </Box>
            <Box
              display="flex"
              justifyContent="end"
              gap={1}
              marginTop={1}
            >
              <Button
                sx={{
                  border: "1.5px solid #FF0000",
                  color: "#FF0000",
                  textTransform: "none",
                  width: "18%",
                  fontSize: "16px",
                  height: inputHeight,
                  borderRadius: "8px",
                }}
                onClick={handleCancel}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                onClick={handleOpenModal}
                disabled={
                  !(formik.dirty && formik.isValid && isTCChecked)
                } // Disable unless checkbox is checked
                sx={{
                  backgroundColor: "#027BFE",
                  color: "white",
                  textTransform: "none",
                  width: "18%",
                  fontSize: "14px",
                  borderRadius: "8px",
                  height: inputHeight,
                }}
              >
                Add Money
              </Button>
            </Box>
          </Grid>
        </Grid>
      </form>

      {/* Terms and Conditions Modal */}
      <Modal
        open={openTermsModal}
        onClose={handleCloseTerms}
        aria-labelledby="terms-modal-title"
      >
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400,
            bgcolor: "white",
            boxShadow: 24,
            p: 4,
            borderRadius: "8px",
          }}
        >
          <Typography id="terms-modal-title" variant="h6">
            Terms and Conditions
          </Typography>
          {tc.length > 0 ? (
            <List>
              {tc.map((term, index) => (
                <ListItem key={term.id}>
                  <Typography variant="body2">
                    🔹 {term.termsAndConditions}
                  </Typography>
                </ListItem>
              ))}
            </List>
          ) : (
            <Typography variant="body2">
              Currently, there are no terms and conditions available.
            </Typography>
          )}
          <Button
            onClick={handleCloseTerms}
            sx={{
              mt: 2,
              backgroundColor: "#027BFE",
              color: "white",
              textTransform: "none",
            }}
          >
            Close
          </Button>
        </Box>
      </Modal>
    </>
  );
};

export default PaymentGatewayComponent;
