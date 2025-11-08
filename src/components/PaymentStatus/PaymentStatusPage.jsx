import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Button,
  Grid,
  CircularProgress,
  Alert,
} from "@mui/material";
import {
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  Schedule as ScheduleIcon,
  Download as DownloadIcon,
} from "@mui/icons-material";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import jsPDF from "jspdf";

const PaymentStatusPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [capturedData, setCapturedData] = useState({});
  const [pdfLoading, setPdfLoading] = useState(false);

  // Function to capture all possible data transmission methods
  const captureAllData = () => {
    const data = {};

    console.log('🔍 === PAYMENT STATUS PAGE DATA CAPTURE ===');
    console.log('📍 Current URL:', window.location.href);
    console.log('📍 Current pathname:', window.location.pathname);
    console.log('📍 Current search:', window.location.search);
    console.log('📍 Current hash:', window.location.hash);

    // 1. URL Query Parameters
    const urlParams = new URLSearchParams(window.location.search);
    const queryData = {};
    for (const [key, value] of urlParams.entries()) {
      queryData[key] = value;
    }
    data.queryParams = queryData;
    console.log('📋 URL Query Parameters:', queryData);

    // 2. URL Hash Parameters
    const hashParams = new URLSearchParams(window.location.hash.substring(1));
    const hashData = {};
    for (const [key, value] of hashParams.entries()) {
      hashData[key] = value;
    }
    data.hashParams = hashData;
    console.log('🔗 URL Hash Parameters:', hashData);

    // 3. POST Data (if any)
    console.log('📤 POST Data: Not available in client-side redirect');

    // 4. Session Storage
    const sessionData = {};
    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i);
      if (key) {
        try {
          sessionData[key] = sessionStorage.getItem(key);
        } catch (e) {
          sessionData[key] = 'Error reading value';
        }
      }
    }
    data.sessionStorage = sessionData;
    console.log('💾 Session Storage:', sessionData);

    // 5. Local Storage
    const localData = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key) {
        try {
          localData[key] = localStorage.getItem(key);
        } catch (e) {
          localData[key] = 'Error reading value';
        }
      }
    }
    data.localStorage = localData;
    console.log('🏠 Local Storage:', localData);

    // 6. Cookies
    const cookies = document.cookie.split(';').reduce((acc, cookie) => {
      const [key, value] = cookie.trim().split('=');
      if (key) {
        acc[key] = value;
      }
      return acc;
    }, {});
    data.cookies = cookies;
    console.log('🍪 Cookies:', cookies);

    // 7. Referrer
    data.referrer = document.referrer;
    console.log('↩️ Referrer:', document.referrer);

    // 8. User Agent
    data.userAgent = navigator.userAgent;
    console.log('🖥️ User Agent:', navigator.userAgent);

    // 9. Document Title (in case HDFC sets it)
    data.documentTitle = document.title;
    console.log('📄 Document Title:', document.title);

    // 10. Meta Tags (in case HDFC sets them)
    const metaTags = {};
    document.querySelectorAll('meta').forEach(meta => {
      const name = meta.getAttribute('name') || meta.getAttribute('property');
      const content = meta.getAttribute('content');
      if (name && content) {
        metaTags[name] = content;
      }
    });
    data.metaTags = metaTags;
    console.log('🏷️ Meta Tags:', metaTags);

    // 11. All URL parts
    data.urlParts = {
      protocol: window.location.protocol,
      host: window.location.host,
      hostname: window.location.hostname,
      port: window.location.port,
      pathname: window.location.pathname,
      search: window.location.search,
      hash: window.location.hash,
      origin: window.location.origin,
      href: window.location.href
    };
    console.log('🔗 URL Parts:', data.urlParts);

    // 12. Location state (if passed via React Router)
    if (location.state) {
      data.locationState = location.state;
      console.log('📍 Location State:', location.state);
    }

    // 13. Check for common HDFC parameters
    const hdfcParams = {
      orderId: queryData.orderId || queryData.order_id || queryData.orderid || queryData.ORDERID,
      txnId: queryData.txnId || queryData.txn_id || queryData.txnid || queryData.TXNID,
      amount: queryData.amount || queryData.AMOUNT || queryData.Amount,
      status: queryData.status || queryData.STATUS || queryData.Status,
      responseCode: queryData.responseCode || queryData.response_code || queryData.RESPONSECODE,
      responseMessage: queryData.responseMessage || queryData.response_message || queryData.RESPONSEMESSAGE,
      merchantId: queryData.merchantId || queryData.merchant_id || queryData.MERCHANTID,
      paymentMode: queryData.paymentMode || queryData.payment_mode || queryData.PAYMENTMODE,
      bankRefNo: queryData.bankRefNo || queryData.bank_ref_no || queryData.BANKREFNO,
      authCode: queryData.authCode || queryData.auth_code || queryData.AUTHCODE,
      checksum: queryData.checksum || queryData.CHECKSUM,
      currency: queryData.currency || queryData.CURRENCY,
      timestamp: queryData.timestamp || queryData.TIMESTAMP,
      returnUrl: queryData.returnUrl || queryData.return_url || queryData.RETURNURL
    };
    data.hdfcParams = hdfcParams;
    console.log('🏦 HDFC Specific Parameters:', hdfcParams);

    // 14. Check for hidden form fields (in case HDFC posts form data)
    const hiddenFields = {};
    document.querySelectorAll('input[type="hidden"]').forEach(input => {
      hiddenFields[input.name] = input.value;
    });
    data.hiddenFields = hiddenFields;
    console.log('👻 Hidden Form Fields:', hiddenFields);

    // 15. Check for any forms on the page
    const forms = [];
    document.querySelectorAll('form').forEach(form => {
      const formData = {};
      form.querySelectorAll('input, select, textarea').forEach(input => {
        formData[input.name] = input.value;
      });
      forms.push({
        action: form.action,
        method: form.method,
        data: formData
      });
    });
    data.forms = forms;
    console.log('📝 Forms on page:', forms);

    // 16. Check for any script tags with payment data
    const scriptData = {};
    document.querySelectorAll('script').forEach(script => {
      const content = script.textContent || script.innerHTML;
      if (content && (content.includes('payment') || content.includes('order') || content.includes('transaction'))) {
        scriptData[script.id || 'script_' + Math.random()] = content.substring(0, 200) + '...';
      }
    });
    data.scriptData = scriptData;
    console.log('📜 Script Data:', scriptData);

    // 17. Check for any data attributes on body or html
    const dataAttributes = {};
    const body = document.body;
    const html = document.documentElement;
    
    for (let attr of body.attributes) {
      if (attr.name.startsWith('data-')) {
        dataAttributes[attr.name] = attr.value;
      }
    }
    for (let attr of html.attributes) {
      if (attr.name.startsWith('data-')) {
        dataAttributes[attr.name] = attr.value;
      }
    }
    data.dataAttributes = dataAttributes;
    console.log('🏷️ Data Attributes:', dataAttributes);

    // 18. Check for any global variables that might contain payment data
    const globalVars = {};
    const possibleVars = [
      'paymentData', 'orderData', 'transactionData', 'hdfcData', 
      'paymentResponse', 'orderResponse', 'transactionResponse',
      'paymentStatus', 'orderStatus', 'transactionStatus',
      'paymentResult', 'orderResult', 'transactionResult'
    ];
    
    possibleVars.forEach(varName => {
      if (window[varName]) {
        globalVars[varName] = window[varName];
      }
    });
    data.globalVars = globalVars;
    console.log('🌍 Global Variables:', globalVars);

    // 19. Check for any elements with payment-related IDs or classes
    const paymentElements = {};
    const paymentSelectors = [
      '[id*="payment"]', '[id*="order"]', '[id*="transaction"]',
      '[class*="payment"]', '[class*="order"]', '[class*="transaction"]',
      '[id*="hdfc"]', '[class*="hdfc"]'
    ];
    
    paymentSelectors.forEach(selector => {
      const elements = document.querySelectorAll(selector);
      elements.forEach((el, index) => {
        const key = `${selector}_${index}`;
        paymentElements[key] = {
          tagName: el.tagName,
          id: el.id,
          className: el.className,
          textContent: el.textContent?.substring(0, 100),
          innerHTML: el.innerHTML?.substring(0, 100)
        };
      });
    });
    data.paymentElements = paymentElements;
    console.log('🔍 Payment-related Elements:', paymentElements);

    // 20. Check for any iframes that might contain payment data
    const iframes = [];
    document.querySelectorAll('iframe').forEach(iframe => {
      iframes.push({
        src: iframe.src,
        name: iframe.name,
        id: iframe.id,
        title: iframe.title
      });
    });
    data.iframes = iframes;
    console.log('🖼️ Iframes:', iframes);

    // 21. Check for any messages or alerts on the page
    const messages = [];
    const messageSelectors = [
      '.message', '.alert', '.notification', '.error', '.success',
      '[role="alert"]', '[role="status"]', '.toast', '.popup'
    ];
    
    messageSelectors.forEach(selector => {
      const elements = document.querySelectorAll(selector);
      elements.forEach(el => {
        messages.push({
          selector: selector,
          text: el.textContent?.trim(),
          className: el.className
        });
      });
    });
    data.messages = messages;
    console.log('💬 Messages/Alerts:', messages);

    // 22. Check for any payment-related text in the page content
    const pageContent = document.body.textContent || '';
    const paymentKeywords = ['payment', 'order', 'transaction', 'success', 'failed', 'amount', 'reference'];
    const foundKeywords = {};
    
    paymentKeywords.forEach(keyword => {
      const regex = new RegExp(`${keyword}[\\s\\w]*[:=]\\s*([\\w\\d\\s\\-\\.]+)`, 'gi');
      const matches = pageContent.match(regex);
      if (matches) {
        foundKeywords[keyword] = matches.slice(0, 5); // Limit to first 5 matches
      }
    });
    data.paymentKeywords = foundKeywords;
    console.log('🔍 Payment Keywords in Page Content:', foundKeywords);

    setCapturedData(data);
    return data;
  };

  // Fetch payment status from backend using captured data
  const fetchPaymentStatus = async (orderId, txnId) => {
    try {
      const token = sessionStorage.getItem("jwtToken");
      const response = await axios.post(
        "https://testapi.ipaisa.co.in/myapp/auth/transaction-api-v2",
        { 
          orderId: orderId,
          txnid: txnId 
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return response.data;
    } catch (error) {
      console.error("Error fetching payment status:", error);
      throw error;
    }
  };

  // HDFC specific status check API
  const fetchHdfcPaymentStatus = async (txnId) => {
    try {
      const token = sessionStorage.getItem("jwtToken");
      console.log("Calling HDFC status check API with txnId:", txnId);
      
      const response = await axios.get(
        `https://testapi.ipaisa.co.in/myapp/auth/hdfc/${txnId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
        }
      );

      console.log("HDFC Status API Response:", response.data);
      return response.data;
    } catch (error) {
      console.error("Error fetching HDFC payment status:", error);
      throw error;
    }
  };

  useEffect(() => {
    const initializePaymentStatus = async () => {
      try {
        setLoading(true);
        setError(null);
        
        console.log('🚀 === PAYMENT STATUS PAGE INITIALIZED ===');
        
        // Add a small delay for better UX
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Capture all possible data
        const allData = captureAllData();
        
        // Check for HDFC transaction ID in localStorage FIRST (highest priority)
        const hdfcTxnId = localStorage.getItem("hdfc_txn_id");
        const hdfcAmount = localStorage.getItem("hdfc_amount");
        const hdfcRemark = localStorage.getItem("hdfc_remark");
        
        if (hdfcTxnId) {
          console.log('✅ Found HDFC transaction ID in localStorage:', hdfcTxnId);
          try {
            console.log('🔄 Fetching HDFC payment status...');
            const hdfcStatusData = await fetchHdfcPaymentStatus(hdfcTxnId);
            console.log('✅ HDFC status data:', hdfcStatusData);
            
            // Set payment status with HDFC data from API response
            const hdfcData = hdfcStatusData.data || hdfcStatusData;
            const status = hdfcData.status || hdfcStatusData.status;
            const statusText = getStatusText(status);
            const statusColor = getStatusColor(status);
            
            setPaymentStatus({
              orderId: hdfcData.orderId,
              txnId: hdfcData.txnId || hdfcTxnId,
              txnUuid: hdfcData.txnUuid,
              status: status,
              statusText: statusText,
              statusColor: statusColor,
              gateway: hdfcData.gateway,
              paymentMethod: hdfcData.paymentMethod,
              paymentMethodType: hdfcData.paymentMethodType,
              authType: hdfcData.authType,
              amount: hdfcData.txnAmount || hdfcAmount,
              netAmount: hdfcData.netAmount,
              currency: hdfcData.currency,
              nameOnCard: hdfcData.nameOnCard,
              cardType: hdfcData.cardType,
              cardBrand: hdfcData.cardBrand,
              cardIssuer: hdfcData.cardIssuer,
              lastFourDigits: hdfcData.lastFourDigits,
              remark: hdfcData.remark || hdfcRemark,
              transactionDate: hdfcData.createdAt ? new Date(hdfcData.createdAt).toLocaleString('en-IN', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
              }) : new Date().toLocaleString('en-IN', {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                hour12: true
              }),
              updatedAt: hdfcData.updatedAt
            });
            
            // Clear HDFC data from localStorage after successful fetch
            localStorage.removeItem("hdfc_txn_id");
            localStorage.removeItem("hdfc_amount");
            localStorage.removeItem("hdfc_remark");
            localStorage.removeItem("hdfc_payment_url");
            
            console.log('✅ HDFC payment status loaded successfully');
            
          } catch (error) {
            console.error('❌ Error fetching HDFC status data:', error);
            setError("Failed to fetch HDFC payment status. Please try again or contact support.");
            return;
          }
        } else {
          // Try to extract payment details from other sources (for non-HDFC payments)
          let paymentDetails = null;
          
          // Priority 1: URL Query Parameters (most common for other gateways)
          if (allData.hdfcParams.orderId && allData.hdfcParams.txnId) {
            paymentDetails = {
              orderId: allData.hdfcParams.orderId,
              txnId: allData.hdfcParams.txnId,
              amount: allData.hdfcParams.amount,
              status: allData.hdfcParams.status,
              responseCode: allData.hdfcParams.responseCode,
              responseMessage: allData.hdfcParams.responseMessage,
              paymentMode: allData.hdfcParams.paymentMode,
              bankRefNo: allData.hdfcParams.bankRefNo,
              authCode: allData.hdfcParams.authCode,
              merchantId: allData.hdfcParams.merchantId,
              currency: allData.hdfcParams.currency,
              timestamp: allData.hdfcParams.timestamp
            };
            console.log('✅ Payment details found in URL parameters:', paymentDetails);
          }
          // Priority 2: Hidden Form Fields
          else if (Object.keys(allData.hiddenFields).length > 0) {
            paymentDetails = allData.hiddenFields;
            console.log('✅ Payment details found in hidden form fields:', paymentDetails);
          }
          // Priority 3: Global Variables
          else if (Object.keys(allData.globalVars).length > 0) {
            paymentDetails = allData.globalVars;
            console.log('✅ Payment details found in global variables:', paymentDetails);
          }
          // Priority 4: Session Storage
          else if (allData.sessionStorage.paymentDetails) {
            try {
              paymentDetails = JSON.parse(allData.sessionStorage.paymentDetails);
              console.log('✅ Payment details found in session storage:', paymentDetails);
            } catch (e) {
              console.log('❌ Error parsing session storage payment details:', e);
            }
          }
          // Priority 5: Local Storage
          else if (allData.localStorage.paymentDetails) {
            try {
              paymentDetails = JSON.parse(allData.localStorage.paymentDetails);
              console.log('✅ Payment details found in local storage:', paymentDetails);
            } catch (e) {
              console.log('❌ Error parsing local storage payment details:', e);
            }
          }
          // Priority 6: Location State
          else if (allData.locationState) {
            paymentDetails = allData.locationState;
            console.log('✅ Payment details found in location state:', paymentDetails);
          }
          
          if (!paymentDetails) {
            console.log('❌ No payment details found in any source');
            console.log('💡 This might be a test redirect from HDFC. You can manually enter test data below.');
            setError("No payment details found. This might be a test redirect from HDFC. You can manually enter test data below.");
            setLoading(false);
            return;
          }

          // Set payment status based on captured data
          const status = paymentDetails.status || paymentDetails.responseCode;
          const statusText = getStatusText(status);
          const statusColor = getStatusColor(status);
          
          setPaymentStatus({
            ...paymentDetails,
            status: status,
            statusText: statusText,
            statusColor: statusColor,
            transactionDate: paymentDetails.timestamp || new Date().toLocaleString('en-IN', {
              day: '2-digit',
              month: '2-digit',
              year: 'numeric',
              hour: '2-digit',
              minute: '2-digit',
              hour12: true
            })
          });

          console.log('✅ Payment status set:', paymentStatus);

          // Try to fetch additional details from backend if we have orderId and txnId (for other payment gateways)
          if (paymentDetails.orderId && paymentDetails.txnId) {
            try {
              console.log('🔄 Fetching backend payment status...');
              const backendData = await fetchPaymentStatus(paymentDetails.orderId, paymentDetails.txnId);
              console.log('✅ Backend payment data:', backendData);
              
              // Merge backend data with captured data
              setPaymentStatus(prev => ({
                ...prev,
                ...backendData
              }));
            } catch (error) {
              console.log('⚠️ Could not fetch backend data, using captured data only');
            }
          }
        }

      } catch (error) {
        console.error("Error initializing payment status:", error);
        setError("Failed to process payment status. Please contact support.");
      } finally {
        setLoading(false);
      }
    };

    initializePaymentStatus();

    // Set up a mutation observer to watch for dynamic content changes
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'childList' || mutation.type === 'attributes') {
          console.log('🔄 DOM changed, checking for new payment data...');
          // Re-capture data if DOM changes
          setTimeout(() => {
            const newData = captureAllData();
            console.log('🔄 New data after DOM change:', newData);
          }, 1000);
        }
      });
    });

    // Start observing
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['data-*', 'value', 'content']
    });

    // Cleanup observer on unmount
    return () => {
      observer.disconnect();
      // Clear HDFC data when component unmounts
      localStorage.removeItem("hdfc_txn_id");
      localStorage.removeItem("hdfc_payment_url");
      localStorage.removeItem("hdfc_amount");
      localStorage.removeItem("hdfc_remark");
    };
  }, []);

  const handleDownloadPDF = () => {
    setPdfLoading(true);
    try {
      // Create new PDF document
      const doc = new jsPDF();
      
      // Set font and colors
      doc.setFont("helvetica");
      doc.setFontSize(20);
      doc.setTextColor(25, 118, 210);
      
      // Title
      doc.text("Payment Receipt", 105, 20, { align: "center" });
      
      // Add line separator
      doc.setDrawColor(25, 118, 210);
      doc.line(20, 30, 190, 30);
      
      // Reset font for content
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);
      
      let yPosition = 50;
      
      // Transaction Details Section
      doc.setFontSize(14);
      doc.setFont("helvetica", "bold");
      doc.text("Transaction Details", 20, yPosition);
      yPosition += 10;
      
      doc.setFontSize(10);
      doc.setFont("helvetica", "normal");
      
              // Add transaction details
        const details = [
          { label: "Order ID", value: paymentStatus?.orderId || 'N/A' },
          { label: "Transaction ID", value: paymentStatus?.txnId || 'N/A' },
          { label: "Status", value: paymentStatus?.statusText || 'N/A' },
          { label: "Amount", value: `₹${paymentStatus?.amount || 'N/A'}` },
          { label: "Currency", value: paymentStatus?.currency || 'N/A' },
          { label: "Payment Method", value: paymentStatus?.paymentMethod || 'N/A' },
          { label: "Card Type", value: paymentStatus?.cardType || 'N/A' },
          { label: "Card Brand", value: paymentStatus?.cardBrand || 'N/A' },
          { label: "Card Issuer", value: paymentStatus?.cardIssuer || 'N/A' },
          { label: "Last 4 Digits", value: `****${paymentStatus?.lastFourDigits || 'N/A'}` },
          { label: "Name on Card", value: paymentStatus?.nameOnCard || 'N/A' },
          { label: "Authentication Type", value: paymentStatus?.authType || 'N/A' },
          { label: "Remark", value: paymentStatus?.remark || 'N/A' },
          { label: "Transaction Time", value: paymentStatus?.updatedAt ? new Date(paymentStatus.updatedAt).toLocaleString('en-IN') : 'N/A' }
        ];
      
      details.forEach((detail, index) => {
        if (yPosition > 270) {
          doc.addPage();
          yPosition = 20;
        }
        
        doc.setFont("helvetica", "bold");
        doc.text(`${detail.label}:`, 20, yPosition);
        doc.setFont("helvetica", "normal");
        doc.text(detail.value, 80, yPosition);
        yPosition += 8;
      });
      
      // Add footer
      doc.setFontSize(8);
      doc.setTextColor(128, 128, 128);
      doc.text(`Generated on: ${new Date().toLocaleString('en-IN')}`, 20, 280);
      doc.text(`Transaction ID: ${paymentStatus?.txnId || 'N/A'}`, 20, 285);
      
      // Save the PDF
      const fileName = `payment_receipt_${paymentStatus?.txnId || 'receipt'}.pdf`;
      doc.save(fileName);
      
      toast.success("PDF receipt downloaded successfully!");
    } catch (error) {
      console.error("Error generating PDF:", error);
      toast.error("Failed to generate PDF. Please try again.");
    } finally {
      setPdfLoading(false);
    }
  };

  const handleGoBack = () => {
    navigate("/dashboard");
  };

  const handleRetry = () => {
    setError(null);
    setLoading(true);
    // Re-trigger the useEffect by updating a state
    setTimeout(() => {
      window.location.reload();
    }, 100);
  };

  const handleClose = () => {
    // Clear all HDFC data from localStorage
    localStorage.removeItem("hdfc_txn_id");
    localStorage.removeItem("hdfc_payment_url");
    localStorage.removeItem("hdfc_amount");
    localStorage.removeItem("hdfc_remark");
    console.log("Cleared HDFC data from localStorage");
    window.close();
  };

  const getStatusIcon = (status) => {
    const statusLower = status?.toLowerCase();
    
    if (statusLower === "success" || statusLower === "captured" || statusLower === "completed" || statusLower === "0300") {
      return <CheckCircleIcon sx={{ fontSize: 80, color: "#4CAF50" }} />;
    } else if (statusLower === "failed" || statusLower === "cancelled" || statusLower === "declined" || statusLower === "0399") {
      return <CancelIcon sx={{ fontSize: 80, color: "#F44336" }} />;
    } else {
      return <ScheduleIcon sx={{ fontSize: 80, color: "#FF9800" }} />;
    }
  };

  const getStatusColor = (status) => {
    const statusLower = status?.toLowerCase();
    
    if (statusLower === "success" || statusLower === "captured" || statusLower === "completed" || statusLower === "0300") {
      return "#4CAF50";
    } else if (statusLower === "failed" || statusLower === "cancelled" || statusLower === "declined" || statusLower === "0399") {
      return "#F44336";
    } else if (statusLower === "pending_vbv" || statusLower === "pending" || statusLower === "processing") {
      return "#FF9800";
    } else {
      return "#FF9800";
    }
  };

  const getStatusText = (status) => {
    const statusLower = status?.toLowerCase();
    
    if (statusLower === "success" || statusLower === "captured" || statusLower === "completed" || statusLower === "0300") {
      return "Payment Successful";
    } else if (statusLower === "failed" || statusLower === "cancelled" || statusLower === "declined" || statusLower === "0399") {
      return "Payment Failed";
    } else if (statusLower === "pending_vbv" || statusLower === "pending") {
      return "Payment Pending - 3D Secure Authentication";
    } else if (statusLower === "processing") {
      return "Payment Processing";
    } else {
      return "Payment Pending";
    }
  };

  if (loading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#f5f5f5",
          padding: 2,
        }}
      >
        <CircularProgress size={60} sx={{ mb: 2 }} />
        <Typography variant="h6" sx={{ mb: 1, color: "#1976d2" }}>
          Processing Payment Status
        </Typography>
        <Typography variant="body2" color="textSecondary" sx={{ textAlign: "center", maxWidth: 400 }}>
          Please wait while we fetch your payment details from HDFC Bank using transaction ID: {localStorage.getItem("hdfc_txn_id") || "..."}
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: "#f5f5f5",
          padding: 2,
        }}
      >
        <Paper
          elevation={4}
          sx={{
            maxWidth: 600,
            width: "100%",
            padding: 4,
            textAlign: "center",
            borderRadius: 2,
          }}
        >
          <Alert severity="info" sx={{ mb: 3 }}>
            <Typography variant="h6" sx={{ mb: 1 }}>
              No Payment Data Found
            </Typography>
            <Typography variant="body2">
              This might be a test redirect from HDFC. You can manually enter test data below to see how the payment status page will look.
            </Typography>
          </Alert>

          <Typography variant="h6" sx={{ mb: 2 }}>
            Test Payment Data
          </Typography>
          
          <Button
            variant="contained"
            onClick={() => {
              const testData = {
                orderId: 'TEST_ORDER_' + Date.now(),
                txnId: 'TEST_TXN_' + Date.now(),
                amount: '1000.00',
                status: 'success',
                responseCode: '0300',
                responseMessage: 'Transaction successful',
                paymentMode: 'CARD',
                bankRefNo: 'BANK_REF_' + Date.now(),
                authCode: 'AUTH_' + Date.now(),
                merchantId: 'TEST_MERCHANT',
                currency: 'INR',
                timestamp: new Date().toLocaleString('en-IN')
              };
              
              setPaymentStatus({
                ...testData,
                statusText: 'Payment Successful',
                statusColor: '#4CAF50',
                transactionDate: testData.timestamp
              });
              
              setError(null);
            }}
            sx={{ mb: 2 }}
          >
            Load Test Success Data
          </Button>

          <Button
            variant="contained"
            color="error"
            onClick={() => {
              const testData = {
                orderId: 'TEST_ORDER_' + Date.now(),
                txnId: 'TEST_TXN_' + Date.now(),
                amount: '1000.00',
                status: 'failed',
                responseCode: '0399',
                responseMessage: 'Transaction failed',
                paymentMode: 'CARD',
                bankRefNo: 'BANK_REF_' + Date.now(),
                authCode: 'AUTH_' + Date.now(),
                merchantId: 'TEST_MERCHANT',
                currency: 'INR',
                timestamp: new Date().toLocaleString('en-IN')
              };
              
              setPaymentStatus({
                ...testData,
                statusText: 'Payment Failed',
                statusColor: '#F44336',
                transactionDate: testData.timestamp
              });
              
              setError(null);
            }}
            sx={{ mb: 2, ml: 2 }}
          >
            Load Test Failed Data
          </Button>

          <Box sx={{ mt: 3, p: 2, backgroundColor: '#f8f9fa', borderRadius: 1 }}>
            <Typography variant="body2" color="textSecondary" sx={{ mb: 1 }}>
              <strong>Debug Information:</strong>
            </Typography>
            <Typography variant="body2" color="textSecondary" sx={{ fontSize: '0.8rem' }}>
              Referrer: {document.referrer || 'None'}<br/>
              URL: {window.location.href}<br/>
              User Agent: {navigator.userAgent.substring(0, 100)}...
            </Typography>
          </Box>

          <Box sx={{ display: "flex", gap: 2, justifyContent: "center", mt: 2 }}>
            <Button
              variant="contained"
              onClick={handleRetry}
              sx={{
                backgroundColor: "#1976d2",
                "&:hover": { backgroundColor: "#1565c0" },
              }}
            >
              Retry
            </Button>
            <Button
              variant="outlined"
              onClick={handleClose}
              sx={{
                borderColor: "#666",
                color: "#666",
                "&:hover": { 
                  borderColor: "#333",
                  backgroundColor: "rgba(102, 102, 102, 0.04)"
                },
              }}
            >
              Close
            </Button>
          </Box>
        </Paper>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f5f5f5",
        padding: 2,
      }}
    >
      <Paper
        elevation={4}
        sx={{
          maxWidth: 500,
          width: "100%",
          padding: 4,
          textAlign: "center",
          borderRadius: 2,
        }}
      >
        {/* Status Icon */}
        <Box sx={{ mb: 3 }}>
          {getStatusIcon(paymentStatus?.status)}
        </Box>

        {/* Status Text */}
        <Typography
          variant="h4"
          sx={{
            fontWeight: "bold",
            color: getStatusColor(paymentStatus?.status),
            mb: 3,
          }}
        >
          {paymentStatus?.statusText || getStatusText(paymentStatus?.status)}
        </Typography>

        {/* Transaction Details */}
        <Paper
          elevation={1}
          sx={{
            padding: 3,
            backgroundColor: "#f8f9fa",
            borderRadius: 2,
            mb: 3,
          }}
        >
          <Typography variant="h6" sx={{ mb: 2, fontWeight: "bold" }}>
            Transaction Details
          </Typography>
          
          <Grid container spacing={2} sx={{ textAlign: "left" }}>
            <Grid item xs={6}>
              <Typography variant="body2" color="textSecondary">
                Order ID
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: "medium", wordBreak: "break-all" }}>
                {paymentStatus?.orderId || "N/A"}
              </Typography>
            </Grid>

            <Grid item xs={6}>
              <Typography variant="body2" color="textSecondary">
                Transaction ID
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: "medium", wordBreak: "break-all" }}>
                {paymentStatus?.txnId || "N/A"}
              </Typography>
            </Grid>

            <Grid item xs={6}>
              <Typography variant="body2" color="textSecondary">
                Amount
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: "medium" }}>
                ₹{paymentStatus?.amount || "N/A"}
              </Typography>
            </Grid>

            <Grid item xs={6}>
              <Typography variant="body2" color="textSecondary">
                Currency
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: "medium" }}>
                {paymentStatus?.currency || "N/A"}
              </Typography>
            </Grid>

            <Grid item xs={6}>
              <Typography variant="body2" color="textSecondary">
                Payment Method
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: "medium" }}>
                {paymentStatus?.paymentMethod || "N/A"}
              </Typography>
            </Grid>

            <Grid item xs={6}>
              <Typography variant="body2" color="textSecondary">
                Card Type
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: "medium" }}>
                {paymentStatus?.cardType || "N/A"}
              </Typography>
            </Grid>

            <Grid item xs={6}>
              <Typography variant="body2" color="textSecondary">
                Card Brand
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: "medium" }}>
                {paymentStatus?.cardBrand || "N/A"}
              </Typography>
            </Grid>

            <Grid item xs={6}>
              <Typography variant="body2" color="textSecondary">
                Card Issuer
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: "medium" }}>
                {paymentStatus?.cardIssuer || "N/A"}
              </Typography>
            </Grid>

            <Grid item xs={6}>
              <Typography variant="body2" color="textSecondary">
                Last 4 Digits
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: "medium" }}>
                ****{paymentStatus?.lastFourDigits || "N/A"}
              </Typography>
            </Grid>

            <Grid item xs={6}>
              <Typography variant="body2" color="textSecondary">
                Name on Card
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: "medium" }}>
                {paymentStatus?.nameOnCard || "N/A"}
              </Typography>
            </Grid>

            <Grid item xs={6}>
              <Typography variant="body2" color="textSecondary">
                Authentication Type
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: "medium" }}>
                {paymentStatus?.authType || "N/A"}
              </Typography>
            </Grid>

            <Grid item xs={12}>
              <Typography variant="body2" color="textSecondary">
                Remark
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: "medium" }}>
                {paymentStatus?.remark || "N/A"}
              </Typography>
            </Grid>

            <Grid item xs={12}>
              <Typography variant="body2" color="textSecondary">
                Transaction Time
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: "medium" }}>
                {paymentStatus?.updatedAt ? new Date(paymentStatus.updatedAt).toLocaleString('en-IN') : "N/A"}
              </Typography>
            </Grid>
          </Grid>
        </Paper>

        {/* Action Buttons */}
        <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
          <Button
            variant="contained"
            startIcon={pdfLoading ? <CircularProgress size={16} color="inherit" /> : <DownloadIcon />}
            onClick={handleDownloadPDF}
            disabled={pdfLoading}
            sx={{
              backgroundColor: "#1976d2",
              "&:hover": { backgroundColor: "#1565c0" },
            }}
          >
            {pdfLoading ? "Generating PDF..." : "Download PDF"}
          </Button>
          
          <Button
            variant="outlined"
            onClick={handleClose}
            sx={{
              borderColor: "#666",
              color: "#666",
              "&:hover": { 
                borderColor: "#333",
                backgroundColor: "rgba(102, 102, 102, 0.04)"
              },
            }}
          >
            Close
          </Button>
        </Box>


      </Paper>
    </Box>
  );
};

export default PaymentStatusPage; 