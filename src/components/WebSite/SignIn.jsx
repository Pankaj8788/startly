import React, { useState, useEffect, useCallback } from "react";
import {
  Grid,
  Box,
  Typography,
  TextField,
  Button,
  CardMedia,
  Container,
  IconButton,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import ForgotMpin from "../WebSite/ForgotMpin";
import iPaisaMobScreenImage from "../Assets/login/iPaisaMobScreen.png";
import IndianFlag from "../Assets/login/IndianFlag.png";
import EdsomImg from "../Assets/login/EdsomImg.jpeg";
import logo from "../Assets/iPaisaLogo/iPaisaLogo2.png";
import { EdsomIcon, MadeInIndiaIcon } from "../../res/icons";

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
  const [setMpin, setSetMpin] = useState(null);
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
    [navigate, setMpin]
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
        setSetMpin(response.data.setMpin); // Store the setMpin value for later use

        if (response.data.setMpin === false) {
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
    <Grid container style={{ height: "100vh" }}>
      {/* <img src={IndianFlag} alt="Indian Flag" style={{
        position: 'absolute',
        top: '4%',
        right: '2%',
        width: '3%', // Adjust the width as needed
        height: 'auto'
      }} /> */}
      <ToastContainer />
      <Grid item xs={12} md={6} style={leftPanelStyle}>
        <LeftPanel />
      </Grid>
      <Grid item xs={12} md={6} style={rightPanelStyle}>
        <RightPanel
          handleForgotMpinSuccess={handleForgotMpinSuccess} // Pass the handler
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
          mobileNumber={mobileNumber} // Pass mobileNumber to RightPanel
          showResendOtp={showResendOtp}
          otpAttempts={otpAttempts}
        />
      </Grid>
    </Grid>
  );
};

const leftPanelStyle = {
  backgroundColor: "#3029d9",
};

const rightPanelStyle = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexDirection: "column",
  padding: "20px",
};

const LeftPanel = React.memo(() => (
  <div>
    <div style={{ textAlign: "center", marginTop: "1%" }}>
      <img
        src={iPaisaMobScreenImage}
        style={{ maxWidth: "62.5%" }}
        alt="Screenshots"
      />
    </div>
  </div>
));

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
    <>
      {/* <Container style={{ marginTop: 'calc(3% + 56px)' }}>
  <Grid sx={{  marginTop: {xs: '-13%', md:'-5%'}, marginRight: {xs: '95%', md:'100%'}, display:'flex',         position: 'absolute',
}}>
    <EdsomIcon/>
  </Grid>
  </Container> */}

      <Box
        display="flex"
        justifyContent="space-between"
        width="100%"
        alignItems="center"
        mb={2}
      >
        {/* <EdsomIcon style={{ marginRight: 'auto', marginLeft: 0 }} /> */}
        <img
          src={EdsomImg}
          alt="Edsom Logo"
          style={{
            marginRight: "auto",
            marginLeft: 0,
            width: "7%",
            height: "auto",
          }}
        />
        <img
          src={IndianFlag}
          alt="Indian Flag"
          style={{
            width: "6%",
            height: "auto",
          }}
        />
      </Box>

      <Box
        display="flex"
        flexDirection="column"
        alignItems="center"
        justifyContent="center"
        width="100%"
        maxWidth="400px"
        padding="0px 20px 20px 20px"
        sx={{ paddingTop: { xs: "", md: "6%" } }}
      >
        <CardMedia
          component="img"
          image={logo}
          alt="iPaisa Logo"
          style={{ backgroundColor: "transparent", borderRadius: "50%" }}
          sx={{
            height: { xs: 50, md: 80 },
            width: { xs: 50, md: 80 },
            mt: { xs: 1, md: 1 },
            // marginRight: { xs: "10px", md: "10px" }, // Adjusted to ensure space between logo and text
          }}
        />
        <Typography
          variant="h5"
          style={{
            marginBottom: "1%",
            color: "#0078FF",
            fontWeight: "bold",
            textAlign: "center",
            marginTop: "1%",
          }}
        >
          Sign In
        </Typography>
        <Typography
          variant="subtitle1"
          style={{ marginBottom: "2%", textAlign: "center" }}
        >
          Welcome to iPaisa
        </Typography>
        {showForgotMpin ? (
          <ForgotMpin handleMpinSuccess={handleForgotMpinSuccess} /> // Pass the handler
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
      </Box>
    </>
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
        const numericValue = value.replace(/\D/g, ""); // Remove non-numeric characters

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
        <Form style={{ width: "90%" }} autoComplete="off">
          <Field
            as={TextField}
            variant="outlined"
            margin="normal"
            required
            fullWidth
            id="mobileNumber"
            label="Mobile Number"
            name="mobileNumber"
            autoComplete="off"
            autoFocus
            InputLabelProps={{ shrink: true }}
            helperText={<ErrorMessage name="mobileNumber" />}
            error={touched.mobileNumber && Boolean(errors.mobileNumber)}
            onChange={(e) => handleInputChange(e, "mobileNumber", 10)}
          />
          <Field
            as={TextField}
            variant="outlined"
            margin="normal"
            required
            fullWidth
            name="mpin"
            label="MPIN"
            type="password"
            id="mpin"
            autoComplete="off"
            InputLabelProps={{ shrink: true }}
            helperText={<ErrorMessage name="mpin" />}
            error={touched.mpin && Boolean(errors.mpin)}
            onChange={(e) => handleInputChange(e, "mpin", 4)}
          />
          <Box
            display="flex"
            justifyContent="flex-end"
            width="100%"
            marginBottom="2%"
          >
            <Button
              style={{ color: "#0078FF", textTransform: "none" }}
              onClick={() => setShowForgotMpin(true)}
            >
              Forgot MPIN?
            </Button>
          </Box>
          <Button
            type="submit"
            fullWidth
            variant="contained"
            style={{
              height: "50px",
              backgroundColor: "#0078FF",
              borderRadius: "5px",
              fontWeight: "1000",
              textTransform: "none",
            }}
            disabled={isSubmitting || isMobileValid === false}
          >
            Login
          </Button>
          <Box
            display="flex"
            justifyContent="center"
            width="100%"
            marginTop="5%"
          >
            <MadeInIndiaIcon style={{ width: "15%", height: "auto" }} />
          </Box>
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
  otpAttempts 
}) => (
  <Box style={{ width: "100%" }}>
    {/* Back Button */}
    <Box display="flex" justifyContent="flex-start" width="100%" mb={2}>
      <IconButton 
        onClick={handleBackFromOtp}
        style={{ color: "#0078FF" }}
      >
        <ArrowBackIcon />
      </IconButton>
    </Box>
    
    <Typography
      variant="h6"
      style={{
        marginBottom: "2%",
        color: "#0078FF",
        fontWeight: "bold",
        textAlign: "center",
      }}
    >
      Verify OTP
    </Typography>
    <Typography
      variant="body2"
      style={{ 
        marginBottom: "4%", 
        textAlign: "center",
        color: "#666"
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
              autoComplete="off"
              autoFocus
              InputLabelProps={{ shrink: true }}
              helperText={<ErrorMessage name="otp" />}
              error={touched.otp && Boolean(errors.otp)}
              onChange={handleInputChange}
              inputProps={{ 
                maxLength: 6,
                style: { textAlign: "center", fontSize: "18px", letterSpacing: "4px" }
              }}
            />
            
            <Button
              type="submit"
              fullWidth
              variant="contained"
              style={{
                height: "50px",
                backgroundColor: "#0078FF",
                borderRadius: "5px",
                fontWeight: "1000",
                textTransform: "none",
                marginTop: "16px",
                marginBottom: "16px"
              }}
              disabled={isSubmitting}
            >
              Verify OTP
            </Button>
            
            {showResendOtp && (
              <Box display="flex" justifyContent="center" width="100%">
                <Button
                  onClick={handleResendOtp}
                  style={{ 
                    color: "#0078FF", 
                    textTransform: "none",
                    textDecoration: "underline"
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
        style={{ color: "#0078FF" }}
      >
        <ArrowBackIcon />
      </IconButton>
    </Box>
    
    <Typography
      variant="h6"
      style={{
        marginBottom: "2%",
        color: "#0078FF",
        fontWeight: "bold",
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
          const numericValue = value.replace(/\D/g, ""); // Remove non-numeric characters

          if (numericValue.length <= maxLength) {
            setFieldValue(field, numericValue);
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
            id="newMpin"
            label="New MPIN"
            name="newMpin"
            type="password"
            autoComplete="off"
            InputLabelProps={{ shrink: true }}
            helperText={<ErrorMessage name="newMpin" />}
            error={touched.newMpin && Boolean(errors.newMpin)}
            onChange={(e) => handleInputChange(e, "newMpin", 4)}
          />
          <Field
            as={TextField}
            variant="outlined"
            margin="normal"
            required
            fullWidth
            id="confirmMpin"
            label="Confirm MPIN"
            name="confirmMpin"
            type="password"
            autoComplete="off"
            InputLabelProps={{ shrink: true }}
            helperText={<ErrorMessage name="confirmMpin" />}
            error={touched.confirmMpin && Boolean(errors.confirmMpin)}
            onChange={(e) => handleInputChange(e, "confirmMpin", 4)}
          />
          <Button
            type="submit"
            fullWidth
            variant="contained"
            style={{
              height: "50px",
              backgroundColor: "#0078FF",
              borderRadius: "5px",
              fontWeight: "1000",
              textTransform: "none",
            }}
            disabled={isSubmitting}
          >
            Set MPIN
          </Button>
          </Form>
        );
      }}
    </Formik>
  </Box>
);

export default SignIn;
