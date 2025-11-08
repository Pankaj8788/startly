import React, { useState, useEffect } from "react";
import {
  Backdrop,
  Box,
  Button,
  Checkbox,
  Container,
  FormControlLabel,
  Grid,
  Link,
  List,
  ListItem,
  Modal,
  Paper,
  TextField,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Alert,
  Tabs,
  Tab,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { toast } from "react-toastify";
import WalletBalanceComponent from "./WalletBalanceComponent";
import { PartnerArrowIcon } from "../../res/NewWebIcons";
import MoneyAddedSucc from "./MoneyAddedSucc";
import MoneyFailedtoAdd from "./MoneyFailedtoAdd";
import axios from "axios";
import IpinModal from "../IpaisaMpin/IpinModal";
import SetPasswordModal from "../IpaisaMpin/SetIPMpin";
import iPaisaLoader from "../Assets/iPaisaLoaderKamran/iPaisaLoaderKamran.gif";
import QrCodeIcon from '@mui/icons-material/QrCode';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import PersonIcon from '@mui/icons-material/Person';
import PaymentIcon from '@mui/icons-material/Payment';

const AddMoneyNewCopy = () => {
  const [walletBalance, setWalletBalance] = useState(0);
  const [txnid, setTxnid] = useState("");
  const [moneyaddedpop, setMoneyaddedpop] = useState(false);
  const [moneyfailedtoadd, setMoneyfailedtoadd] = useState(false);
  const [openIpinModal, setOpenIpinModal] = useState(false);
  const [formValues, setFormValues] = useState({ amount: "", remark: "" });
  const [openSetPasswordModal, setOpenSetPasswordModal] = useState(false);
  const activeService = sessionStorage.getItem("payinService");
  const [isLoading, setIsLoading] = useState(false); // State for loader
  const [isTCChecked, setIsTCChecked] = useState(false);
  const [openTermsModal, setTermsOpenModal] = useState(false);
  const [tc, setTC] = useState([]);
  const [activePG, setActivePG] = useState(null);
  const [orderData, setOrderData] = useState(null);
  const [error, setError] = useState('');
  
  // Hybrid payment states
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [paymentUrl, setPaymentUrl] = useState("");
  const [iframeError, setIframeError] = useState(false);
  const [currentTxnId, setCurrentTxnId] = useState(null);
  
  // Dynamic QR states
  const [activeTab, setActiveTab] = useState(0);
  const [userRole, setUserRole] = useState('');
  const [users, setUsers] = useState([]);
  const [qrAmount, setQrAmount] = useState('');
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [qrLoading, setQrLoading] = useState(false);
  const [qrData, setQrData] = useState(null);
  const [qrPollingActive, setQrPollingActive] = useState(false);
  const [qrTransactionStatus, setQrTransactionStatus] = useState(null);
  const [qrPollingInterval, setQrPollingInterval] = useState(null);
  const [qrPaymentSuccess, setQrPaymentSuccess] = useState(false);
  const [qrPaymentFailed, setQrPaymentFailed] = useState(false);
  const [qrTransactionData, setQrTransactionData] = useState(null);

  // UPI Payment states
  const [upiAmount, setUpiAmount] = useState('');
  const [customerVpa, setCustomerVpa] = useState('');
  const [upiLoading, setUpiLoading] = useState(false);
  const [upiCollectData, setUpiCollectData] = useState(null);
  const [upiPollingActive, setUpiPollingActive] = useState(false);
  const [upiPollingInterval, setUpiPollingInterval] = useState(null);
  const [upiPaymentSuccess, setUpiPaymentSuccess] = useState(false);
  const [upiPaymentFailed, setUpiPaymentFailed] = useState(false);
  const [upiTransactionData, setUpiTransactionData] = useState(null);
  const [upiCountdown, setUpiCountdown] = useState(0);

  // Cleanup polling on component unmount
  useEffect(() => {
    return () => {
      if (qrPollingInterval) {
        clearInterval(qrPollingInterval);
      }
      if (upiPollingInterval) {
        clearInterval(upiPollingInterval);
      }
    };
  }, [qrPollingInterval, upiPollingInterval]);

  // Countdown timer effect for UPI collect
  useEffect(() => {
    let countdownInterval;
    if (upiCountdown > 0 && upiCollectData) {
      countdownInterval = setInterval(() => {
        setUpiCountdown(prev => {
          if (prev <= 1) {
            // Timer expired
            stopUpiPolling();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    
    return () => {
      if (countdownInterval) {
        clearInterval(countdownInterval);
      }
    };
  }, [upiCountdown, upiCollectData]);

  // Format countdown time
  const formatCountdown = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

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
    fetchWalletBalance();
    // activePg();
    fetchTC();
  }, []);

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
            if (currentTxnId) {
              handlePaymentStatus(currentTxnId);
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

      setTxnid(paymentData.txnid);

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
          if (iframeError) {
            // If iframe fails, fall back to window.open
            fallbackToWindowOpen(paymentUrl, popupRef);
          }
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
  const [providerName, setProviderName] = useState("");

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

  //payment and order creation easebuzz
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


  // UPI Collect API function
  const initiateUpiCollect = async () => {
    if (!upiAmount || parseFloat(upiAmount) < 1) {
      setError('Please enter a valid amount for UPI Payment. Minimum amount is ₹1');
      return;
    }
    
    if (!customerVpa || !customerVpa.includes('@')) {
      setError('Please enter a valid UPI ID (e.g., 8177819808-2@ybl)');
      return;
    }

    try {
      setUpiLoading(true);
      setError('');
      const jwtToken = sessionStorage.getItem("jwtToken");
      if (!jwtToken) {
        throw new Error("JWT token not found");
      }

      const response = await fetch(
        'https://testapi.ipaisa.co.in/myapp/auth/setu/collect',
        {
          method: "POST",
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${jwtToken}`,
          },
          body: JSON.stringify({
            customerVpa: customerVpa,
            amount: parseFloat(upiAmount)
          })
        }
      );

      if (!response.ok) {
        let errorMessage = "Failed to initiate UPI collect";
        try {
          const errorData = await response.json();
          if (errorData.body && errorData.body.message) {
            errorMessage = errorData.body.message;
          } else if (errorData.message) {
            errorMessage = errorData.message;
          }
        } catch (parseError) {
          errorMessage = `${errorMessage}: ${response.statusText}`;
        }
        throw new Error(errorMessage);
      }

      const collectResponse = await response.json();
      console.log("UPI Collect Response:", collectResponse);
      
      setUpiCollectData(collectResponse);
      
      // Start countdown timer
      if (collectResponse.expireAfter) {
        setUpiCountdown(collectResponse.expireAfter * 60); // Convert minutes to seconds
      }
      
      // Start polling for transaction status
      if (collectResponse.refId) {
        startUpiPolling(collectResponse.refId);
      }
      
      toast.success("UPI collect request sent successfully! Please check your UPI app to approve the payment.");
    } catch (err) {
      let userFriendlyError = err.message;
      
      if (err.message.includes('Internal Server Error')) {
        userFriendlyError = 'Server error occurred while initiating UPI collect. Please try again later or contact support.';
      } else if (err.message.includes('Failed to fetch')) {
        userFriendlyError = 'Network error. Please check your internet connection and try again.';
      } else if (err.message.includes('JWT token not found')) {
        userFriendlyError = 'Session expired. Please login again.';
      }
      
      setError(userFriendlyError);
    } finally {
      setUpiLoading(false);
    }
  };

  const generateDynamicQR = async () => {

    const userId = sessionStorage.getItem("userId");

    if (!qrAmount || parseFloat(qrAmount) < 100) {
      setError('Please enter a valid amount for QR Payments. Minimum amount is ₹100');
      return;
    }
    try {
      setQrLoading(true);
      setError('');
      const jwtToken = sessionStorage.getItem("jwtToken");
      if (!jwtToken) {
        throw new Error("JWT token not found");
      }

      const response = await fetch(
        `https://testapi.ipaisa.co.in/myapp/auth/setu/generateDynamicQr?userId=${userId}`,
        {
          method: "POST",
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${jwtToken}`,
          },
          body: JSON.stringify({
            amount: parseFloat(qrAmount)
          })
        }
      );

      if (!response.ok) {
        let errorMessage = "Failed to generate Dynamic QR";
        try {
          const errorData = await response.json();
          if (errorData.body && errorData.body.message) {
            errorMessage = errorData.body.message;
          } else if (errorData.message) {
            errorMessage = errorData.message;
          }
        } catch (parseError) {
          errorMessage = `${errorMessage}: ${response.statusText}`;
        }
        throw new Error(errorMessage);
      }

      const qrResponse = await response.json();
      setQrData(qrResponse);
      
      // Extract and store referenceId for transaction status checking
      if (qrResponse.referenceId) {
        console.log("QR referenceId:", qrResponse.referenceId);
        // Store referenceId for later use in transaction status checking
        sessionStorage.setItem("qrReferenceId", qrResponse.referenceId);
        
        // Start automatic polling for transaction status
        startQRPolling(qrResponse.referenceId);
      }
      
      toast.success("Dynamic QR Code generated successfully! Waiting for payment...");
    } catch (err) {
      let userFriendlyError = err.message;
      
      if (err.message.includes('Internal Server Error')) {
        userFriendlyError = 'Server error occurred while generating QR code. Please try again later or contact support.';
      } else if (err.message.includes('Failed to fetch')) {
        userFriendlyError = 'Network error. Please check your internet connection and try again.';
      } else if (err.message.includes('JWT token not found')) {
        userFriendlyError = 'Session expired. Please login again.';
      }
      
      setError(userFriendlyError);
    } finally {
      setQrLoading(false);
    }
  };

  const getDyQRTransactionStatus = async (referenceId) => {
    try {
      const jwtToken = sessionStorage.getItem("jwtToken");
      if (!jwtToken) {
        throw new Error("JWT token not found");
      }

      const response = await fetch(
        `https://testapi.ipaisa.co.in/myapp/auth/setu/getDyQRTransactionStatus?txnId=${referenceId}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          }
        }
      );

      if (!response.ok) {
        let errorMessage = "Failed to check QR transaction status";
        try {
          const errorData = await response.json();
          if (errorData.body && errorData.body.message) {
            errorMessage = errorData.body.message;
          } else if (errorData.message) {
            errorMessage = errorData.message;
          }
        } catch (parseError) {
          errorMessage = `${errorMessage}: ${response.statusText}`;
        }
        throw new Error(errorMessage);
      }

      const statusResponse = await response.json();
      console.log("QR Transaction Status Response:", statusResponse);
      return statusResponse;
    } catch (err) {
      console.error("Error checking QR transaction status:", err);
      throw err;
    }
  };

  // Start polling for QR transaction status
  const startQRPolling = (referenceId) => {
    if (qrPollingInterval) {
      clearInterval(qrPollingInterval);
    }
    
    setQrPollingActive(true);
    console.log("Starting QR polling for referenceId:", referenceId);
    
    const intervalId = setInterval(async () => {
      try {
        const statusResponse = await getDyQRTransactionStatus(referenceId);
        console.log("Polling response:", statusResponse);
        
        // Check if transaction is successful - handle nested response structure
        if (statusResponse && statusResponse.body && statusResponse.body.data && statusResponse.body.data.status) {
          const status = statusResponse.body.data.status.toLowerCase();
          const transactionData = statusResponse.body.data;
          
          if (status === 'success') {
            // Transaction successful
            clearInterval(intervalId);
            setQrPollingActive(false);
            setQrPollingInterval(null);
            
            // Show professional success popup
            setQrTransactionData(transactionData);
            setQrPaymentSuccess(true);
            setQrPaymentFailed(false);
            
            // Refresh wallet balance
            await fetchWalletBalance();
            
            // Reset QR data
            setQrData(null);
            setQrAmount('');
            
          } else if (status === 'failed') {
            // Transaction failed
            clearInterval(intervalId);
            setQrPollingActive(false);
            setQrPollingInterval(null);
            
            // Show professional failure popup
            setQrTransactionData(transactionData);
            setQrPaymentFailed(true);
            setQrPaymentSuccess(false);
            
            // Reset QR data
            setQrData(null);
            setQrAmount('');
          }
          // If status is 'pending' or other, continue polling
        }
      } catch (error) {
        console.error("Error during QR polling:", error);
        // Continue polling even if there's an error, unless it's a critical error
        if (error.message.includes('JWT token not found')) {
          clearInterval(intervalId);
          setQrPollingActive(false);
          setQrPollingInterval(null);
          toast.error("Session expired. Please login again.");
        }
      }
    }, 3000); // Poll every 3 seconds
    
    setQrPollingInterval(intervalId);
    
    // Auto-stop polling after 10 minutes (600 seconds) to prevent infinite polling
    setTimeout(() => {
      if (intervalId) {
        clearInterval(intervalId);
        setQrPollingActive(false);
        setQrPollingInterval(null);
        console.log("QR polling stopped after 10 minutes timeout");
        toast.info("QR code expired. Please generate a new QR code.");
      }
    }, 600000);
  };

  // Stop QR polling
  const stopQRPolling = () => {
    if (qrPollingInterval) {
      clearInterval(qrPollingInterval);
      setQrPollingInterval(null);
    }
    setQrPollingActive(false);
    console.log("QR polling stopped manually");
  };

  // Get UPI Collect transaction status
  const getUpiCollectTransactionStatus = async (refId) => {
    try {
      const token = sessionStorage.getItem("jwtToken");
      if (!token) {
        throw new Error("JWT token not found");
      }

      const response = await fetch(
        `https://testapi.ipaisa.co.in/myapp/auth/setu/getCollectTransactionById/${refId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          }
        }
      );

      if (!response.ok) {
        let errorMessage = "Failed to check UPI collect transaction status";
        try {
          const errorData = await response.json();
          if (errorData.body && errorData.body.message) {
            errorMessage = errorData.body.message;
          } else if (errorData.message) {
            errorMessage = errorData.message;
          }
        } catch (parseError) {
          errorMessage = `${errorMessage}: ${response.statusText}`;
        }
        throw new Error(errorMessage);
      }

      const statusResponse = await response.json();
      console.log("UPI Collect Transaction Status Response:", statusResponse);
      return statusResponse;
    } catch (err) {
      console.error("Error checking UPI collect transaction status:", err);
      throw err;
    }
  };

  // Start polling for UPI Collect transaction status
  const startUpiPolling = (refId) => {
    if (upiPollingInterval) {
      clearInterval(upiPollingInterval);
    }
    
    setUpiPollingActive(true);
    console.log("Starting UPI polling for refId:", refId);
    
    const intervalId = setInterval(async () => {
      try {
        const statusResponse = await getUpiCollectTransactionStatus(refId);
        console.log("UPI Polling response:", statusResponse);
        
        // Check if transaction is successful
        if (statusResponse && statusResponse.data && statusResponse.data.status) {
          const status = statusResponse.data.status.toLowerCase();
          
          if (status === 'success' || status === 'completed') {
            // Transaction successful
            clearInterval(intervalId);
            setUpiPollingActive(false);
            setUpiPollingInterval(null);
            
            // Show professional success popup with proper data structure
            setUpiTransactionData({
              ...statusResponse.data,
              transactionId: statusResponse.data.txnId,
              amount: statusResponse.data.amount,
              customerVpa: statusResponse.data.customerVpa,
              walletBalance: statusResponse.data.user?.walletBalance
            });
            setUpiPaymentSuccess(true);
            setUpiPaymentFailed(false);
            
            // Update wallet balance from response
            if (statusResponse.data.user && statusResponse.data.user.walletBalance) {
              setWalletBalance(statusResponse.data.user.walletBalance);
            } else {
              // Fallback: refresh wallet balance from API
              await fetchWalletBalance();
            }
            
            // Reset UPI data
            setUpiCollectData(null);
            setUpiAmount('');
            setCustomerVpa('');
            setUpiCountdown(0);
            
          } else if (status === 'failed' || status === 'expired') {
            // Transaction failed
            clearInterval(intervalId);
            setUpiPollingActive(false);
            setUpiPollingInterval(null);
            
            // Show professional failure popup with proper data structure
            setUpiTransactionData({
              ...statusResponse.data,
              transactionId: statusResponse.data.txnId,
              amount: statusResponse.data.amount,
              customerVpa: statusResponse.data.customerVpa
            });
            setUpiPaymentFailed(true);
            setUpiPaymentSuccess(false);
            
            // Reset UPI data
            setUpiCollectData(null);
            setUpiAmount('');
            setCustomerVpa('');
            setUpiCountdown(0);
          }
          // If status is 'active' or 'pending', continue polling
        } else if (statusResponse && statusResponse.status) {
          // Fallback for different response structure
          const status = statusResponse.status.toLowerCase();
          
          if (status === 'success' || status === 'completed') {
            clearInterval(intervalId);
            setUpiPollingActive(false);
            setUpiPollingInterval(null);
            
            setUpiTransactionData(statusResponse);
            setUpiPaymentSuccess(true);
            setUpiPaymentFailed(false);
            
            await fetchWalletBalance();
            
            setUpiCollectData(null);
            setUpiAmount('');
            setCustomerVpa('');
            setUpiCountdown(0);
            
          } else if (status === 'failed' || status === 'expired') {
            clearInterval(intervalId);
            setUpiPollingActive(false);
            setUpiPollingInterval(null);
            
            setUpiTransactionData(statusResponse);
            setUpiPaymentFailed(true);
            setUpiPaymentSuccess(false);
            
            setUpiCollectData(null);
            setUpiAmount('');
            setCustomerVpa('');
            setUpiCountdown(0);
          }
        }
      } catch (error) {
        console.error("Error during UPI polling:", error);
        // Continue polling even if there's an error, unless it's a critical error
        if (error.message.includes('JWT token not found')) {
          clearInterval(intervalId);
          setUpiPollingActive(false);
          setUpiPollingInterval(null);
          toast.error("Session expired. Please login again.");
        }
      }
    }, 3000); // Poll every 3 seconds
    
    setUpiPollingInterval(intervalId);
    
    // Auto-stop polling after 3 minutes (180 seconds) to match expireAfter
    setTimeout(() => {
      if (intervalId) {
        clearInterval(intervalId);
        setUpiPollingActive(false);
        setUpiPollingInterval(null);
        setUpiCountdown(0);
        console.log("UPI polling stopped after 3 minutes timeout");
        toast.info("UPI collect request expired. Please try again.");
      }
    }, 180000);
  };

  // Stop UPI polling
  const stopUpiPolling = () => {
    if (upiPollingInterval) {
      clearInterval(upiPollingInterval);
      setUpiPollingInterval(null);
    }
    setUpiPollingActive(false);
    setUpiCountdown(0);
    console.log("UPI polling stopped manually");
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
    // Reset states when switching tabs
    setError('');
    if (newValue === 0) {
      // Reset QR states
      setUserRole('');
      setUsers([]);
      setQrAmount('');
      setQrData(null);
    } else if (newValue === 2) {
      // Reset UPI states
      setUpiAmount('');
      setCustomerVpa('');
      setUpiCollectData(null);
    }
  };

  const inputHeight = "60px";

  return (
    <Box style={{ padding: "2rem", marginTop: "calc(3% + 56px)" }}>
      {/* Loader backdrop */}
      <Backdrop
        sx={{
          color: "#fff",
          zIndex: (theme) => theme.zIndex.drawer + 1,
          display: "flex",
          flexDirection: "column", // GIF aur text ko column-wise align karne ke liye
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
            )}

            {/* QR Payment Tab Content */}
            {activeTab === 1 && (
              <Grid container spacing={2}>
                {/* Amount Input (Centered) */}
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                    <Box sx={{ width: { xs: '100%', sm: '70%', md: '50%' } }}>
                      <TextField
                        fullWidth
                        label="Enter Amount"
                        type="text"
                        value={qrAmount}
                        onChange={(e) => {
                          const value = e.target.value.replace(/[^0-9]/g, '');
                          // remove leading zeros
                          const normalized = value.replace(/^0+(?!$)/, '');
                          setQrAmount(normalized);
                        }}
                        placeholder="Enter amount for QR Payment"
                        inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }}
                        InputProps={{
                          startAdornment: <AccountBalanceWalletIcon sx={{ mr: 1, color: '#666' }} />
                        }}
                      />
                    </Box>
                  </Box>
                </Grid>

                {/* Error Display */}
                {error && (
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                      <Box sx={{ width: { xs: '100%', sm: '70%', md: '50%' } }}>
                        <Alert 
                          severity="error" 
                          sx={{ mb: 2, borderRadius: 3 }}
                          onClose={() => setError('')}
                        >
                          {error}
                        </Alert>
                      </Box>
                    </Box>
                  </Grid>
                )}

                {/* Actions: Cancel (always visible) and Pay Now */}
                <Grid item xs={12}>
                  <Box display="flex" justifyContent="center" gap={2} mt={2}>
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={() => { setQrAmount(''); setQrData(null); setError(''); }}
                      disabled={qrLoading}
                      sx={{ px: 4, py: 1.5, borderRadius: 2, fontWeight: 'bold' }}
                    >
                      Cancel
                    </Button>
                    {!(qrData && qrData.qrCode) && (
                      <Button
                        variant="contained"
                        size="large"
                        onClick={generateDynamicQR}
                        disabled={!qrAmount || qrLoading}
                        sx={{
                          backgroundColor: '#027BFE',
                          '&:hover': { backgroundColor: '#0056b3' },
                          px: 4,
                          py: 1.5,
                          borderRadius: 2,
                          fontSize: '1.1rem',
                          fontWeight: 'bold'
                        }}
                      >
                        {qrLoading ? (
                          <CircularProgress size={24} sx={{ mr: 1 }} />
                        ) : (
                          <QrCodeIcon sx={{ mr: 1 }} />
                        )}
                        {qrLoading ? 'Generating...' : 'Pay Now'}
                      </Button>
                    )}
                  </Box>
                </Grid>
                {/* QR Code Display */}
                {qrData && qrData.qrCode && (
                  <Grid item xs={12}>
                    <Box sx={{ 
                      textAlign: 'center', 
                      mt: 3,
                      p: 3,
                      border: '2px solid #e9ecef',
                      borderRadius: 3,
                      backgroundColor: '#f8f9fa'
                    }}>
                      <Typography variant="h5" sx={{ 
                        fontWeight: 'bold', 
                        color: '#2D3748',
                        mb: 2
                      }}>
                        QR Code Generated Successfully!
                      </Typography>
                      
                      {/* Polling Status Indicator */}
                      {qrPollingActive && (
                        <Box sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 1,
                          mb: 3,
                          p: 2,
                          backgroundColor: '#e3f2fd',
                          borderRadius: 2,
                          border: '1px solid #2196f3'
                        }}>
                          <CircularProgress size={20} sx={{ color: '#2196f3' }} />
                          <Typography sx={{ 
                            color: '#1976d2', 
                            fontWeight: 'medium',
                            fontSize: '0.95rem'
                          }}>
                            Waiting for payment...
                          </Typography>
                        </Box>
                      )}
                      
                      {/* QR Code Image */}
                      <Box sx={{ 
                        display: 'flex', 
                        justifyContent: 'center', 
                        mb: 3,
                        p: 2,
                        background: 'white',
                        borderRadius: 2,
                        boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
                      }}>
                        <img 
                          src={`data:image/png;base64,${qrData.qrCode}`}
                          alt="Dynamic QR Code"
                          style={{
                            maxWidth: '200px',
                            maxHeight: '200px',
                            width: 'auto',
                            height: 'auto'
                          }}
                        />
                      </Box>
                      
                      {/* QR Details */}
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        {qrData.amount > 0 && (
                          <Box sx={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 1,
                            background: 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)',
                            color: 'white',
                            px: 3,
                            py: 1,
                            borderRadius: 3,
                            fontWeight: 'bold',
                            fontSize: '1.1rem',
                            mx: 'auto'
                          }}>
                            <AccountBalanceWalletIcon sx={{ fontSize: 20 }} />
                            Amount: ₹{qrData.amount}
                          </Box>
                        )}
                      </Box>
                    </Box>
                  </Grid>
                )}
              </Grid>
            )}
            
            {/* UPI Payment Tab Content */}
            {activeTab === 2 && (
              <Grid container spacing={2}>
                {/* UPI ID Input (Centered) */}
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                    <Box sx={{ width: { xs: '100%', sm: '70%', md: '50%' } }}>
                      <TextField
                        fullWidth
                        label="Enter UPI ID"
                        type="text"
                        value={customerVpa}
                        onChange={(e) => setCustomerVpa(e.target.value)}
                        placeholder="e.g., 8177819808-2@ybl"
                        InputProps={{
                          startAdornment: <PersonIcon sx={{ mr: 1, color: '#666' }} />
                        }}
                        sx={{ mb: 2 }}
                      />
                    </Box>
                  </Box>
                </Grid>

                {/* Amount Input (Centered) */}
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                    <Box sx={{ width: { xs: '100%', sm: '70%', md: '50%' } }}>
                      <TextField
                        fullWidth
                        label="Enter Amount"
                        type="text"
                        value={upiAmount}
                        onChange={(e) => {
                          const value = e.target.value.replace(/[^0-9]/g, '');
                          const normalized = value.replace(/^0+(?!$)/, '');
                          setUpiAmount(normalized);
                        }}
                        placeholder="Enter amount for UPI Payment"
                        inputProps={{ inputMode: 'numeric', pattern: '[0-9]*' }}
                        InputProps={{
                          startAdornment: <AccountBalanceWalletIcon sx={{ mr: 1, color: '#666' }} />
                        }}
                      />
                    </Box>
                  </Box>
                </Grid>

                {/* Error Display */}
                {error && (
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                      <Box sx={{ width: { xs: '100%', sm: '70%', md: '50%' } }}>
                        <Alert 
                          severity="error" 
                          sx={{ mb: 2, borderRadius: 3 }}
                          onClose={() => setError('')}
                        >
                          {error}
                        </Alert>
                      </Box>
                    </Box>
                  </Grid>
                )}

                {/* Actions: Cancel and Send Request */}
                <Grid item xs={12}>
                  <Box display="flex" justifyContent="center" gap={2} mt={2}>
                    <Button
                      variant="outlined"
                      color="error"
                      onClick={() => { setUpiAmount(''); setCustomerVpa(''); setUpiCollectData(null); setError(''); }}
                      disabled={upiLoading}
                      sx={{ px: 4, py: 1.5, borderRadius: 2, fontWeight: 'bold' }}
                    >
                      Cancel
                    </Button>
                    {!upiCollectData && (
                      <Button
                        variant="contained"
                        size="large"
                        onClick={initiateUpiCollect}
                        disabled={!upiAmount || !customerVpa || upiLoading}
                        sx={{
                          backgroundColor: '#027BFE',
                          '&:hover': { backgroundColor: '#0056b3' },
                          px: 4,
                          py: 1.5,
                          borderRadius: 2,
                          fontSize: '1.1rem',
                          fontWeight: 'bold'
                        }}
                      >
                        {upiLoading ? (
                          <CircularProgress size={24} sx={{ mr: 1 }} />
                        ) : (
                          <PaymentIcon sx={{ mr: 1 }} />
                        )}
                        {upiLoading ? 'Sending...' : 'Send Request'}
                      </Button>
                    )}
                  </Box>
                </Grid>

                {/* UPI Collect Request Details */}
                {upiCollectData && (
                  <Grid item xs={12}>
                    <Box sx={{ 
                      mt: 3,
                      p: 3,
                      border: '2px solid #e9ecef',
                      borderRadius: 3,
                      backgroundColor: '#f8f9fa'
                    }}>
                      <Typography variant="h5" sx={{ 
                        fontWeight: 'bold', 
                        color: '#2D3748',
                        mb: 2,
                        textAlign: 'center'
                      }}>
                        UPI Collect Request Sent Successfully!
                      </Typography>
                      
                      {/* Professional Request Details Card */}
                      <Box sx={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        borderRadius: 3,
                        p: 3,
                        color: 'white',
                        mb: 3,
                        position: 'relative',
                        overflow: 'hidden',
                        '&::before': {
                          content: '""',
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          background: 'rgba(255,255,255,0.1)',
                          backdropFilter: 'blur(10px)'
                        }
                      }}>
                        <Box sx={{ position: 'relative', zIndex: 1 }}>
                          <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="body2" sx={{ opacity: 0.8, mb: 0.5 }}>
                                Request ID
                              </Typography>
                              <Typography variant="h6" sx={{ fontWeight: 600, wordBreak: 'break-all' }}>
                                {upiCollectData.refId}
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="body2" sx={{ opacity: 0.8, mb: 0.5 }}>
                                Amount
                              </Typography>
                              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                ₹{upiCollectData.amount}
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="body2" sx={{ opacity: 0.8, mb: 0.5 }}>
                                Customer UPI ID
                              </Typography>
                              <Typography variant="h6" sx={{ fontWeight: 600, wordBreak: 'break-all' }}>
                                {upiCollectData.customerVpa}
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="body2" sx={{ opacity: 0.8, mb: 0.5 }}>
                                Status
                              </Typography>
                              <Typography variant="h6" sx={{ fontWeight: 600, textTransform: 'capitalize' }}>
                                {upiCollectData.status}
                              </Typography>
                            </Grid>
                          </Grid>
                        </Box>
                      </Box>

                      {/* Countdown Timer */}
                      {upiCountdown > 0 && (
                        <Box sx={{
                          textAlign: 'center',
                          p: 2,
                          background: 'linear-gradient(45deg, #FF6B6B 30%, #FF8E53 90%)',
                          borderRadius: 2,
                          color: 'white',
                          mb: 2
                        }}>
                          <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                            Request Expires In
                          </Typography>
                          <Typography variant="h4" sx={{ fontWeight: 700, fontFamily: 'monospace' }}>
                            {formatCountdown(upiCountdown)}
                          </Typography>
                        </Box>
                      )}

                      {/* Polling Status */}
                      {upiPollingActive && (
                        <Box sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 2,
                          p: 2,
                          background: 'rgba(33, 150, 243, 0.1)',
                          borderRadius: 2,
                          border: '1px solid rgba(33, 150, 243, 0.3)'
                        }}>
                          <CircularProgress size={20} sx={{ color: '#2196F3' }} />
                          <Typography sx={{ color: '#2196F3', fontWeight: 600 }}>
                            Waiting for payment approval...
                          </Typography>
                        </Box>
                      )}

                      {/* Instructions */}
                      <Alert 
                        severity="info" 
                        sx={{ 
                          mt: 2,
                          borderRadius: 2,
                          '& .MuiAlert-message': {
                            fontSize: '0.95rem'
                          }
                        }}
                      >
                        Please open your UPI app and approve the payment request to complete the transaction.
                      </Alert>

                      {/* Cancel Request Button */}
                      <Box sx={{ textAlign: 'center', mt: 2 }}>
                        <Button
                          variant="outlined"
                          color="error"
                          onClick={() => {
                            stopUpiPolling();
                            setUpiCollectData(null);
                            setUpiAmount('');
                            setCustomerVpa('');
                            setUpiCountdown(0);
                          }}
                          sx={{ 
                            px: 3, 
                            py: 1,
                            borderRadius: 2,
                            fontWeight: 600
                          }}
                        >
                          Cancel Request
                        </Button>
                      </Box>
                    </Box>
                  </Grid>
                )}
              </Grid>
            )}
          </Paper>
        </Grid>
      </Grid>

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

      {moneyaddedpop && (
        <MoneyAddedSucc open={moneyaddedpop} handleClose={handleClose} />
      )}
      {moneyfailedtoadd && (
        <MoneyFailedtoAdd open={moneyfailedtoadd} handleClose={handleClose} />
      )}
      {sessionStorage.getItem("isTxnMpinSet") === "False" ? (
        <SetPasswordModal
          open={openSetPasswordModal}
          onClose={() => setOpenSetPasswordModal(false)}
          onMpinValid={handleConfirmPayment}
        />
      ) : (
        <IpinModal
          open={openIpinModal}
          onClose={handleClose}
          onMpinValid={handleConfirmPayment}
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
                Transaction ID: {qrTransactionData?.transactionId?.slice(-8)}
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
                Transaction ID: {qrTransactionData?.transactionId?.slice(-8)}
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
                Transaction ID: {upiTransactionData?.transactionId?.slice(-8)}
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
    </Box>
  );
};

export default AddMoneyNewCopy;