import React, { useState, useEffect, useCallback } from "react";
import {
  Grid,
  Box,
  Typography,
  TextField,
  Button,
  IconButton,
  Paper,
  Divider,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import LockIcon from "@mui/icons-material/Lock";
import PhoneIcon from "@mui/icons-material/Phone";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import ForgotMpin from "../WebSite/ForgotMpin";

const validationSchema = Yup.object({
  mobileNumber: Yup.string()
    .required("Mobile Number is required")
    .matches(/^\d+$/, "Mobile number must be digits only")
    .length(10, "Mobile number must be exactly 10 digits"),
  mpin: Yup.string()
    .required("MPIN is required")
    .matches(/^\d{0,4}$/, "MPIN must be 0-4 digits long")
    .max(4, "MPIN must be at most 4 digits long"),
});

const setMpinSchema = Yup.object({
  newMpin: Yup.string()
    .required("New MPIN is required")
    .matches(/^\d{0,4}$/, "MPIN must be 0-4 digits long")
    .max(4, "MPIN must be at most 4 digits long"),
  confirmMpin: Yup.string()
    .oneOf([Yup.ref("newMpin"), null], "MPINs must match")
    .required("Confirm MPIN is required"),
});

const otpValidationSchema = Yup.object({
  otp: Yup.string()
    .required("OTP is required")
    .matches(/^\d{6}$/, "OTP must be exactly 6 digits"),
});

const SignIn = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isMobileValid, setIsMobileValid] = useState(null);
  const [showForgotMpin, setShowForgotMpin] = useState(false);
  const [showSetMpin, setShowSetMpin] = useState(false);
  const [showOtpValidation, setShowOtpValidation] = useState(false);
  const [mobileNumber, setMobileNumber] = useState("");
  const [otpAttempts, setOtpAttempts] = useState(0);
  const [showResendOtp, setShowResendOtp] = useState(false);
  const navigate = useNavigate();

  // Handler to reset the forgot MPIN state
  const handleForgotMpinSuccess = () => {
    setShowForgotMpin(false);
    toast.success("Now You Can Login!");
    navigate("/signin"); // Redirect to SignIn page
  };

  useEffect(() => {
    if (isMobileValid === true) {
      toast.success("Mobile number is valid");
    } else if (isMobileValid === false) {
      // toast.error("Mobile number is already registered");
    }
  }, [isMobileValid]);

  const handleLogin = useCallback(
    async (values, { setSubmitting }) => {
      setIsSubmitting(true);
      try {
        const response = await axios.post(
          "https://testapi.ipaisa.co.in/myapp/auth/signin",
          values
        );

        // Check for 'Bad Credentials' response
        if (
          response.data.success === false &&
          response.data.message === "Bad Credentials"
        ) {
          toast.error("Invalid mobile number or MPIN. Please try again.");
          return; // Prevent navigation to dashboard
        }

        // Check for 'INACTIVE' status
        if (response.data.status === "INACTIVE") {
          toast.error("Your account is inactive. Please contact support.");
          return; // Prevent navigation to dashboard
        }

        // Proceed with setting items in sessionStorage and navigating if login is successful
        sessionStorage.setItem("jwtToken", response.data.token);
        sessionStorage.setItem("cmsMerchantApplyStatus", response.data.cmsMerchantApplyStatus);
        sessionStorage.setItem("uType", response.data.userType);
        sessionStorage.setItem(
          "username",
          response.data.firstName + " " + response.data.lastName
        );
        sessionStorage.setItem("bulkPayout", response.data.bulkPayout);
        sessionStorage.setItem("payoutStatus", response.data.payoutStatus);
        sessionStorage.setItem("mobileNumber", values.mobileNumber);
        sessionStorage.setItem("mpin", values.mpin);
        sessionStorage.setItem("userId", response.data.userId);
        sessionStorage.setItem("status", response.data.status);
        sessionStorage.setItem("isTxnMpinSet", response.data.isTxnMpinSet);
        sessionStorage.setItem("commORSur", response.data.commORSur);
        sessionStorage.setItem("firstname", response.data.firstName);
        sessionStorage.setItem("lastname", response.data.lastName);
        sessionStorage.setItem("payinService", response.data.payinService);
        sessionStorage.setItem("payoutService", response.data.payoutService);

        // Only call WhatsApp API if isFirstLogin is true
        if (response.data.isFirstLogin === "TRUE") {
          await axios.post(
            "https://testapi.ipaisa.co.in/myapp/auth/whatsapp/msg",
            {
              to: values.mobileNumber,
              text1: response.data.firstName + " " + response.data.lastName,
              text2: values.mobileNumber,
              text3: values.mpin,
            }
          );
        }

        // Check if the userType is SUBADMIN, then trigger the second API call
        if (response.data.userType === "SUBADMIN") {
          const myAccessResponse = await axios.get(
            "https://testapi.ipaisa.co.in/myapp/auth/myaccess",
            {
              headers: {
                Authorization: `Bearer ${response.data.token}`,
              },
            }
          );

          // Store only the properties that are true
          const myAccessData = myAccessResponse.data;

          // Store truthy values from myAccessData
          if (myAccessData.ftr)
            sessionStorage.setItem("Fund Transfer Report", myAccessData.ftr);
          if (myAccessData.qqr)
            sessionStorage.setItem("Queen QR Trans Report", myAccessData.qqr);
          if (myAccessData.kqr)
            sessionStorage.setItem("King QR Trans Report", myAccessData.kqr);
          if (myAccessData.cc)
            sessionStorage.setItem("Credit Card Report", myAccessData.cc);
          if (myAccessData.ctr)
            sessionStorage.setItem("Completed Transaction Report", myAccessData.ctr);
          if (myAccessData.rmr)
            sessionStorage.setItem("Reverse Money Report", myAccessData.rmr);
          if (myAccessData.cr)
            sessionStorage.setItem("Commission Report", myAccessData.cr);
          if (myAccessData.hwr)
            sessionStorage.setItem("Hierarchy Wise Report", myAccessData.hwr);
          if (myAccessData.pr)
            sessionStorage.setItem("Pending Report", myAccessData.pr);
          if (myAccessData.tpayouts)
            sessionStorage.setItem( "Total Payout Report", myAccessData.tpayouts);
          if (myAccessData.fundTransfer)
            sessionStorage.setItem( "Fund Transfer", myAccessData.fundTransfer);
          if (myAccessData.reverseMoney)
            sessionStorage.setItem( "Reverse Money", myAccessData.reverseMoney);
          if (myAccessData.activateDeactivateAll)
            sessionStorage.setItem( "ActivateDeactivateAll", myAccessData.activateDeactivateAll);
          if (myAccessData.automatePayout)
            sessionStorage.setItem( "AutomatePayout", myAccessData.automatePayout);
          if (myAccessData.partnersList)
            sessionStorage.setItem( "Partners List", myAccessData.partnersList);
          if (myAccessData.manualPayout)
            sessionStorage.setItem( "Manual Payout", myAccessData.manualPayout);
          if (myAccessData.manualApproved)
            sessionStorage.setItem("Manual Approved", myAccessData.manualApproved);
          if (myAccessData.paymentServices)
            sessionStorage.setItem( "Payment Services", myAccessData.paymentServices);
          if (myAccessData.userServices)
            sessionStorage.setItem("User Services", myAccessData.userServices);
          if (myAccessData.setuStaticTxn)
            sessionStorage.setItem("Static QR Transaction Report", myAccessData.setuStaticTxn);
          if (myAccessData.totalStaticQRTxn)
            sessionStorage.setItem("Total Static QR Txn", myAccessData.totalStaticQRTxn);
          
          // Optionally store user info from the 'user' field in the myAccess response if they are truthy
          const user = myAccessData.user;
          if (user.userid) sessionStorage.setItem("subAdminId", user.userid);
          if (user.firstName)
            sessionStorage.setItem("subAdminFirstName", user.firstName);
          if (user.lastName)
            sessionStorage.setItem("subAdminLastName", user.lastName);
          if (user.email) sessionStorage.setItem("subAdminEmail", user.email);
          if (user.mobileNumber)
            sessionStorage.setItem("subAdminMobileNumber", user.mobileNumber);
          if (user.status)
            sessionStorage.setItem("subAdminStatus", user.status);
          if (user.payoutStatus)
            sessionStorage.setItem("subAdminPayoutStatus", user.payoutStatus);
          if (user.walletBalance)
            sessionStorage.setItem("subAdminWalletBalance", user.walletBalance);
          if (user.payoutService)
            sessionStorage.setItem("subAdminPayoutService", user.payoutService);
          if (user.payinService)
            sessionStorage.setItem("subAdminPayinService", user.payinService);
          if (user.isFirstLogin)
            sessionStorage.setItem("subAdminIsFirstLogin", user.isFirstLogin);
        }

        // toast.success("Login successful");
        navigate("/dashboard");
      } catch (error) {
        console.error("Error logging in:", error);
        toast.error("Enter valid Mobile Number or Mpin");
      } finally {
        setIsSubmitting(false);
        setSubmitting(false);
      }
    },
    [navigate]
  );

  const validatemobileno = useCallback(async (mobile) => {
    try {
      const response = await axios.post(
        "https://testapi.ipaisa.co.in/myapp/auth/validatemobilenumber",
        { mobileno: mobile }
      );

      const isValidMobile = response.data.mobileValidate;
      setIsMobileValid(isValidMobile);

      if (isValidMobile) {
        const setMpinValue = response.data.setMpin;

        if (setMpinValue === false) {
          setShowOtpValidation(true); // Show OTP validation first
          setShowSetMpin(false);
        } else {
          setShowSetMpin(false); // Proceed to login with MPIN
          setShowOtpValidation(false);
        }
      } else {
        setShowSetMpin(false); // Mobile number not registered
        setShowOtpValidation(false);
      }
    } catch (error) {
      console.error("Error validating mobile number:", error);
      setIsMobileValid(false);
    }
  }, []);

  const handleValidateOtp = useCallback(
    async (values, { setSubmitting }) => {
      setIsSubmitting(true);
      try {
        const response = await axios.post(
          "https://testapi.ipaisa.co.in/myapp/auth/validateotp",
          { mobileno: mobileNumber, otp: values.otp, service: "NEWUSER" }
        );

        const status = response.data.status;

        switch (status) {
          case "OTP_VALID":
            toast.success("OTP verified successfully");
            setShowOtpValidation(false);
            setShowSetMpin(true); // Now show set MPIN form
            setOtpAttempts(0);
            setShowResendOtp(false);
            break;

          case "OTP_EXPIRED":
            toast.error("OTP expired, please regenerate OTP");
            setShowResendOtp(true);
            break;

          case "OTP_NOT_GENERATED":
            toast.error("OTP not generated, please request a new OTP");
            setShowResendOtp(true);
            break;

          case "INVALID_OTP":
            const newAttempts = otpAttempts + 1;
            setOtpAttempts(newAttempts);
            if (newAttempts >= 3) {
              toast.error("Maximum attempts exceeded. Please request a new OTP");
              setShowResendOtp(true);
              setOtpAttempts(0);
            } else {
              const remainingAttempts = 3 - newAttempts;
              toast.error(`Invalid OTP. ${remainingAttempts} attempts remaining`);
            }
            break;

          case "MAX_ATTEMPTS_EXCEEDED":
            toast.error(response.data.message || "Maximum attempts exceeded");
            setShowResendOtp(true);
            setOtpAttempts(0);
            break;

          default:
            toast.error("Something went wrong. Please try again");
        }
      } catch (error) {
        console.error("Error validating OTP:", error);
        toast.error("Error validating OTP");
      } finally {
        setIsSubmitting(false);
        setSubmitting(false);
      }
    },
    [mobileNumber, otpAttempts]
  );

  const handleResendOtp = useCallback(async () => {
    try {
      setIsSubmitting(true);
      const response = await axios.post(
        "https://testapi.ipaisa.co.in/myapp/auth/otpmsg",
        { mobileNumber: mobileNumber }
      );
      
      if (response.data.success !== false) {
        toast.success("OTP sent successfully");
        setShowResendOtp(false);
        setOtpAttempts(0);
      } else {
        toast.error("Failed to send OTP. Please try again");
      }
    } catch (error) {
      console.error("Error resending OTP:", error);
      toast.error("Error sending OTP");
    } finally {
      setIsSubmitting(false);
    }
  }, [mobileNumber]);

  const handleBackFromOtp = () => {
    setShowOtpValidation(false);
    setIsMobileValid(null);
    setOtpAttempts(0);
    setShowResendOtp(false);
  };

  const handleBackFromSetMpin = () => {
    setShowSetMpin(false);
    setShowOtpValidation(true);
  };

  const handleSetMpin = useCallback(
    async (values, { setSubmitting }) => {
      setIsSubmitting(true);
      try {
        const response = await axios.post(
          "https://testapi.ipaisa.co.in/myapp/auth/setmpin",
          { mobileno: mobileNumber, mpin: values.newMpin }
        );
        if (response.data.success) {
          toast.success("MPIN set successfully");
          setShowSetMpin(false);
          navigate("/signin"); // Redirect to sign-in page
        }
      } catch (error) {
        console.error("Error setting MPIN:", error);
        toast.error("Error setting MPIN");
      } finally {
        setIsSubmitting(false);
        setSubmitting(false);
      }
    },
    [mobileNumber, navigate]
  );

  return (
    <Grid container style={{ height: "100vh", background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}>
      <ToastContainer />
      <Grid
        item
        xs={12}
        md={6}
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "40px 20px",
          color: "white",
        }}
      >
        <LeftPanel />
      </Grid>
      <Grid
        item
        xs={12}
        md={6}
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "40px 20px",
          backgroundColor: "#f8f9fa",
        }}
      >
        <RightPanel
          handleForgotMpinSuccess={handleForgotMpinSuccess}
          showForgotMpin={showForgotMpin}
          setShowForgotMpin={setShowForgotMpin}
          handleLogin={handleLogin}
          validatemobileno={validatemobileno}
          isSubmitting={isSubmitting}
          isMobileValid={isMobileValid}
          showSetMpin={showSetMpin}
          showOtpValidation={showOtpValidation}
          handleSetMpin={handleSetMpin}
          handleValidateOtp={handleValidateOtp}
          handleResendOtp={handleResendOtp}
          handleBackFromOtp={handleBackFromOtp}
          handleBackFromSetMpin={handleBackFromSetMpin}
          setMobileNumber={setMobileNumber}
          mobileNumber={mobileNumber}
          showResendOtp={showResendOtp}
          otpAttempts={otpAttempts}
        />
      </Grid>
    </Grid>
  );
};

// Left Panel - Modern Branding
const LeftPanel = React.memo(() => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100%",
        maxWidth: "450px",
        perspective: "1000px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Animated Background Elements */}
      <Box
        sx={{
          position: "absolute",
          width: "300px",
          height: "300px",
          background: "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)",
          borderRadius: "50%",
          top: "10%",
          left: "5%",
          animation: "float 6s ease-in-out infinite",
          "@keyframes float": {
            "0%, 100%": { transform: "translateY(0px)" },
            "50%": { transform: "translateY(20px)" },
          },
        }}
      />
      <Box
        sx={{
          position: "absolute",
          width: "250px",
          height: "250px",
          background: "radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%)",
          borderRadius: "50%",
          bottom: "15%",
          right: "10%",
          animation: "float 8s ease-in-out infinite reverse",
        }}
      />

      {/* Premium Logo Container */}
      <Box
        sx={{
          position: "relative",
          zIndex: 2,
          marginBottom: "40px",
          animation: "slideDown 0.8s ease-out",
          "@keyframes slideDown": {
            "0%": { opacity: 0, transform: "translateY(-30px)" },
            "100%": { opacity: 1, transform: "translateY(0)" },
          },
        }}
      >
        <Box
          sx={{
            width: 110,
            height: 110,
            borderRadius: "24px",
            background: "rgba(255, 255, 255, 0.15)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backdropFilter: "blur(20px)",
            border: "2px solid rgba(255, 255, 255, 0.25)",
            boxShadow: "0 8px 40px rgba(0, 0, 0, 0.3)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Gradient Border Animation */}
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%)",
              animation: "shimmer 3s infinite",
              "@keyframes shimmer": {
                "0%": { transform: "translateX(-100%)" },
                "100%": { transform: "translateX(100%)" },
              },
            }}
          />
          <TrendingUpIcon sx={{ fontSize: 64, color: "white", position: "relative", zIndex: 1 }} />
        </Box>
      </Box>

      {/* Brand Name and Tagline */}
      <Typography
        variant="h2"
        sx={{
          color: "white",
          fontWeight: 800,
          marginBottom: "12px",
          textAlign: "center",
          fontSize: { xs: "2.5rem", md: "3.5rem" },
          letterSpacing: "-1px",
          background: "linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.85) 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
          animation: "fadeInUp 0.8s ease-out 0.2s both",
          "@keyframes fadeInUp": {
            "0%": { opacity: 0, transform: "translateY(20px)" },
            "100%": { opacity: 1, transform: "translateY(0)" },
          },
        }}
      >
        Startly
      </Typography>

      <Typography
        sx={{
          color: "rgba(255, 255, 255, 0.9)",
          marginBottom: "16px",
          textAlign: "center",
          fontWeight: 500,
          fontSize: "1.15rem",
          letterSpacing: "1.5px",
          animation: "fadeInUp 0.8s ease-out 0.3s both",
          "@keyframes fadeInUp": {
            "0%": { opacity: 0, transform: "translateY(20px)" },
            "100%": { opacity: 1, transform: "translateY(0)" },
          },
        }}
      >
        Digital Payments
      </Typography>

      <Divider
        sx={{
          width: "80px",
          height: "3px",
          background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)",
          marginBottom: "40px",
          borderRadius: "2px",
          animation: "fadeInUp 0.8s ease-out 0.4s both",
          "@keyframes fadeInUp": {
            "0%": { opacity: 0, transform: "translateY(20px)" },
            "100%": { opacity: 1, transform: "translateY(0)" },
          },
        }}
      />

      {/* Company Tagline */}
      <Typography
        sx={{
          color: "rgba(255, 255, 255, 0.75)",
          marginBottom: "36px",
          textAlign: "center",
          fontSize: "0.95rem",
          fontWeight: 400,
          maxWidth: "320px",
          lineHeight: 1.6,
          animation: "fadeInUp 0.8s ease-out 0.45s both",
          "@keyframes fadeInUp": {
            "0%": { opacity: 0, transform: "translateY(20px)" },
            "100%": { opacity: 1, transform: "translateY(0)" },
          },
        }}
      >
        Secure, Fast & Compliant Digital Payment Solutions for Modern India
      </Typography>

      {/* Features */}
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "18px",
          width: "100%",
          position: "relative",
          zIndex: 2,
          animation: "fadeInUp 0.8s ease-out 0.5s both",
          "@keyframes fadeInUp": {
            "0%": { opacity: 0, transform: "translateY(20px)" },
            "100%": { opacity: 1, transform: "translateY(0)" },
          },
        }}
      >
        <FeatureItem icon="⚡" title="Ultra Fast" description="Instant transactions" />
        <FeatureItem icon="�" title="Bank-Level Security" description="256-bit encryption" />
        <FeatureItem icon="✅" title="RBI Compliant" description="Fully regulated" />
      </Box>
    </Box>
  );
});

const FeatureItem = ({ icon, title, description }) => (
  <Box sx={{ display: "flex", gap: "15px", alignItems: "flex-start" }}>
    <Typography sx={{ fontSize: "28px" }}>{icon}</Typography>
    <Box>
      <Typography
        sx={{
          color: "white",
          fontWeight: 600,
          marginBottom: "4px",
        }}
      >
        {title}
      </Typography>
      <Typography
        sx={{
          color: "rgba(255, 255, 255, 0.7)",
          fontSize: "0.9rem",
        }}
      >
        {description}
      </Typography>
    </Box>
  </Box>
);

// Right Panel - Sign In Form
const RightPanel = React.memo(
  ({
    handleForgotMpinSuccess,
    showForgotMpin,
    setShowForgotMpin,
    handleLogin,
    validatemobileno,
    isSubmitting,
    isMobileValid,
    showSetMpin,
    showOtpValidation,
    handleSetMpin,
    handleValidateOtp,
    handleResendOtp,
    handleBackFromOtp,
    handleBackFromSetMpin,
    setMobileNumber,
    mobileNumber,
    showResendOtp,
    otpAttempts,
  }) => (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        maxWidth: "420px",
        padding: "40px 30px",
        borderRadius: "12px",
        backgroundColor: "white",
        boxShadow: "0 8px 32px rgba(102, 126, 234, 0.1)",
      }}
    >
      {/* Startly Logo & Header */}
      {!showForgotMpin && !showOtpValidation && !showSetMpin && (
        <Box sx={{ textAlign: "center", marginBottom: "30px" }}>
          <Box
            sx={{
              width: 60,
              height: 60,
              borderRadius: "12px",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 16px",
              boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
            }}
          >
            <TrendingUpIcon sx={{ color: "white", fontSize: 32 }} />
          </Box>
          <Typography
            variant="h5"
            sx={{
              color: "#667eea",
              fontWeight: 700,
              marginBottom: "8px",
            }}
          >
            Startly
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: "#666",
              marginBottom: "20px",
            }}
          >
            Ecosystem Pvt Ltd
          </Typography>
        </Box>
      )}

      {showForgotMpin ? (
        <ForgotMpin handleMpinSuccess={handleForgotMpinSuccess} />
      ) : showOtpValidation ? (
        <OtpValidationForm
          handleValidateOtp={handleValidateOtp}
          handleResendOtp={handleResendOtp}
          handleBackFromOtp={handleBackFromOtp}
          isSubmitting={isSubmitting}
          showResendOtp={showResendOtp}
          mobileNumber={mobileNumber}
          otpAttempts={otpAttempts}
        />
      ) : showSetMpin ? (
        <SetMpinForm
          handleSetMpin={handleSetMpin}
          handleBackFromSetMpin={handleBackFromSetMpin}
          isSubmitting={isSubmitting}
        />
      ) : (
        <SignInForm
          handleLogin={handleLogin}
          validatemobileno={validatemobileno}
          isSubmitting={isSubmitting}
          isMobileValid={isMobileValid}
          setShowForgotMpin={setShowForgotMpin}
          setMobileNumber={setMobileNumber}
        />
      )}
    </Paper>
  )
);

const SignInForm = ({
  handleLogin,
  validatemobileno,
  isSubmitting,
  isMobileValid,
  setShowForgotMpin,
  setMobileNumber,
}) => (
  <Formik
    initialValues={{ mobileNumber: "", mpin: "" }}
    validationSchema={validationSchema}
    onSubmit={handleLogin}
  >
    {({ errors, touched, setFieldValue }) => {
      const handleInputChange = (e, field, maxLength) => {
        const value = e.target.value;
        const numericValue = value.replace(/\D/g, "");

        if (numericValue.length <= maxLength) {
          setFieldValue(field, numericValue);
          if (field === "mobileNumber") {
            setMobileNumber(numericValue);
            if (numericValue.length === 10) {
              validatemobileno(numericValue);
            }
          }
        }
      };

      return (
        <Form style={{ width: "100%" }} autoComplete="off">
          {/* Mobile Number Input */}
          <Box sx={{ marginBottom: "20px" }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "8px",
              }}
            >
              <PhoneIcon sx={{ color: "#667eea", fontSize: 20 }} />
              <Typography
                variant="body2"
                sx={{ fontWeight: 600, color: "#333" }}
              >
                Mobile Number
              </Typography>
            </Box>
            <Field
              as={TextField}
              variant="outlined"
              fullWidth
              id="mobileNumber"
              name="mobileNumber"
              placeholder="Enter 10-digit mobile number"
              autoComplete="off"
              autoFocus
              InputLabelProps={{ shrink: true }}
              helperText={<ErrorMessage name="mobileNumber" />}
              error={touched.mobileNumber && Boolean(errors.mobileNumber)}
              onChange={(e) => handleInputChange(e, "mobileNumber", 10)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                  backgroundColor: "#f5f7ff",
                  "& fieldset": {
                    borderColor: "#e0e0e0",
                  },
                  "&:hover fieldset": {
                    borderColor: "#667eea",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#667eea",
                    borderWidth: "2px",
                  },
                },
              }}
            />
          </Box>

          {/* MPIN Input */}
          <Box sx={{ marginBottom: "16px" }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "8px",
              }}
            >
              <LockIcon sx={{ color: "#667eea", fontSize: 20 }} />
              <Typography
                variant="body2"
                sx={{ fontWeight: 600, color: "#333" }}
              >
                MPIN
              </Typography>
            </Box>
            <Field
              as={TextField}
              variant="outlined"
              fullWidth
              name="mpin"
              placeholder="Enter 4-digit MPIN"
              type="password"
              id="mpin"
              autoComplete="off"
              InputLabelProps={{ shrink: true }}
              helperText={<ErrorMessage name="mpin" />}
              error={touched.mpin && Boolean(errors.mpin)}
              onChange={(e) => handleInputChange(e, "mpin", 4)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                  backgroundColor: "#f5f7ff",
                  "& fieldset": {
                    borderColor: "#e0e0e0",
                  },
                  "&:hover fieldset": {
                    borderColor: "#667eea",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#667eea",
                    borderWidth: "2px",
                  },
                },
              }}
            />
          </Box>

          {/* Forgot MPIN Link */}
          <Box display="flex" justifyContent="flex-end" marginBottom="24px">
            <Button
              onClick={() => setShowForgotMpin(true)}
              sx={{
                color: "#667eea",
                textTransform: "none",
                fontSize: "0.9rem",
                fontWeight: 500,
                padding: 0,
                "&:hover": {
                  textDecoration: "underline",
                  backgroundColor: "transparent",
                },
              }}
            >
              Forgot MPIN?
            </Button>
          </Box>

          {/* Login Button */}
          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{
              height: "48px",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              borderRadius: "8px",
              fontWeight: 700,
              textTransform: "none",
              fontSize: "1rem",
              boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "translateY(-2px)",
                boxShadow: "0 6px 20px rgba(102, 126, 234, 0.5)",
              },
              "&:disabled": {
                background: "#ccc",
                boxShadow: "none",
              },
            }}
            disabled={isSubmitting || isMobileValid === false}
          >
            {isSubmitting ? "Logging in..." : "Sign In"}
          </Button>
        </Form>
      );
    }}
  </Formik>
);

const OtpValidationForm = ({
  handleValidateOtp,
  handleResendOtp,
  handleBackFromOtp,
  isSubmitting,
  showResendOtp,
  mobileNumber,
  otpAttempts,
}) => (
  <Box style={{ width: "100%" }}>
    {/* Back Button */}
    <Box display="flex" justifyContent="flex-start" width="100%" mb={2}>
      <IconButton
        onClick={handleBackFromOtp}
        sx={{
          color: "#667eea",
          backgroundColor: "#f5f7ff",
          "&:hover": {
            backgroundColor: "#e8ecff",
          },
        }}
      >
        <ArrowBackIcon />
      </IconButton>
    </Box>

    <Typography
      variant="h6"
      sx={{
        marginBottom: "8px",
        color: "#333",
        fontWeight: 700,
        textAlign: "center",
      }}
    >
      Verify OTP
    </Typography>
    <Typography
      variant="body2"
      sx={{
        marginBottom: "24px",
        textAlign: "center",
        color: "#666",
      }}
    >
      Enter the 6-digit OTP sent to {mobileNumber}
    </Typography>

    <Formik
      initialValues={{ otp: "" }}
      validationSchema={otpValidationSchema}
      onSubmit={handleValidateOtp}
    >
      {({ errors, touched, setFieldValue }) => {
        const handleInputChange = (e) => {
          const value = e.target.value;
          const numericValue = value.replace(/\D/g, "");

          if (numericValue.length <= 6) {
            setFieldValue("otp", numericValue);
          }
        };

        return (
          <Form style={{ width: "100%" }} autoComplete="off">
            <Field
              as={TextField}
              variant="outlined"
              margin="normal"
              required
              fullWidth
              id="otp"
              label="Enter OTP"
              name="otp"
              placeholder="000000"
              autoComplete="off"
              autoFocus
              InputLabelProps={{ shrink: true }}
              helperText={<ErrorMessage name="otp" />}
              error={touched.otp && Boolean(errors.otp)}
              onChange={handleInputChange}
              inputProps={{
                maxLength: 6,
                style: {
                  textAlign: "center",
                  fontSize: "20px",
                  letterSpacing: "8px",
                  fontWeight: 600,
                },
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "8px",
                  backgroundColor: "#f5f7ff",
                  "& fieldset": {
                    borderColor: "#e0e0e0",
                  },
                  "&:hover fieldset": {
                    borderColor: "#667eea",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#667eea",
                    borderWidth: "2px",
                  },
                },
              }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                height: "48px",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                borderRadius: "8px",
                fontWeight: 700,
                textTransform: "none",
                fontSize: "1rem",
                marginTop: "24px",
                marginBottom: "16px",
                boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 6px 20px rgba(102, 126, 234, 0.5)",
                },
              }}
              disabled={isSubmitting}
            >
              Verify OTP
            </Button>

            {showResendOtp && (
              <Box display="flex" justifyContent="center" width="100%">
                <Button
                  onClick={handleResendOtp}
                  sx={{
                    color: "#667eea",
                    textTransform: "none",
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    textDecoration: "underline",
                    "&:hover": {
                      backgroundColor: "transparent",
                    },
                  }}
                  disabled={isSubmitting}
                >
                  Resend OTP
                </Button>
              </Box>
            )}
          </Form>
        );
      }}
    </Formik>
  </Box>
);

const SetMpinForm = ({ handleSetMpin, handleBackFromSetMpin, isSubmitting }) => (
  <Box style={{ width: "100%" }}>
    {/* Back Button */}
    <Box display="flex" justifyContent="flex-start" width="100%" mb={2}>
      <IconButton
        onClick={handleBackFromSetMpin}
        sx={{
          color: "#667eea",
          backgroundColor: "#f5f7ff",
          "&:hover": {
            backgroundColor: "#e8ecff",
          },
        }}
      >
        <ArrowBackIcon />
      </IconButton>
    </Box>

    <Typography
      variant="h6"
      sx={{
        marginBottom: "24px",
        color: "#333",
        fontWeight: 700,
        textAlign: "center",
      }}
    >
      Set Your MPIN
    </Typography>

    <Formik
      initialValues={{ newMpin: "", confirmMpin: "" }}
      validationSchema={setMpinSchema}
      onSubmit={handleSetMpin}
    >
      {({ errors, touched, setFieldValue }) => {
        const handleInputChange = (e, field, maxLength) => {
          const value = e.target.value;
          const numericValue = value.replace(/\D/g, "");

          if (numericValue.length <= maxLength) {
            setFieldValue(field, numericValue);
          }
        };

        return (
          <Form style={{ width: "100%" }} autoComplete="off">
            <Box sx={{ marginBottom: "20px" }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "8px",
                }}
              >
                <LockIcon sx={{ color: "#667eea", fontSize: 20 }} />
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 600, color: "#333" }}
                >
                  New MPIN
                </Typography>
              </Box>
              <Field
                as={TextField}
                variant="outlined"
                fullWidth
                id="newMpin"
                name="newMpin"
                placeholder="Enter 4-digit MPIN"
                type="password"
                autoComplete="off"
                InputLabelProps={{ shrink: true }}
                helperText={<ErrorMessage name="newMpin" />}
                error={touched.newMpin && Boolean(errors.newMpin)}
                onChange={(e) => handleInputChange(e, "newMpin", 4)}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                    backgroundColor: "#f5f7ff",
                    "& fieldset": {
                      borderColor: "#e0e0e0",
                    },
                    "&:hover fieldset": {
                      borderColor: "#667eea",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#667eea",
                      borderWidth: "2px",
                    },
                  },
                }}
              />
            </Box>

            <Box sx={{ marginBottom: "24px" }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  marginBottom: "8px",
                }}
              >
                <LockIcon sx={{ color: "#667eea", fontSize: 20 }} />
                <Typography
                  variant="body2"
                  sx={{ fontWeight: 600, color: "#333" }}
                >
                  Confirm MPIN
                </Typography>
              </Box>
              <Field
                as={TextField}
                variant="outlined"
                fullWidth
                id="confirmMpin"
                name="confirmMpin"
                placeholder="Re-enter 4-digit MPIN"
                type="password"
                autoComplete="off"
                InputLabelProps={{ shrink: true }}
                helperText={<ErrorMessage name="confirmMpin" />}
                error={touched.confirmMpin && Boolean(errors.confirmMpin)}
                onChange={(e) => handleInputChange(e, "confirmMpin", 4)}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "8px",
                    backgroundColor: "#f5f7ff",
                    "& fieldset": {
                      borderColor: "#e0e0e0",
                    },
                    "&:hover fieldset": {
                      borderColor: "#667eea",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#667eea",
                      borderWidth: "2px",
                    },
                  },
                }}
              />
            </Box>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{
                height: "48px",
                background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                borderRadius: "8px",
                fontWeight: 700,
                textTransform: "none",
                fontSize: "1rem",
                boxShadow: "0 4px 15px rgba(102, 126, 234, 0.4)",
                transition: "all 0.3s ease",
                "&:hover": {
                  transform: "translateY(-2px)",
                  boxShadow: "0 6px 20px rgba(102, 126, 234, 0.5)",
                },
              }}
              disabled={isSubmitting}
            >
              {isSubmitting ? "Setting MPIN..." : "Set MPIN"}
            </Button>
          </Form>
        );
      }}
    </Formik>
  </Box>
);

export default SignIn;
