import React, { useState, useRef } from "react";
import {
  Button,
  TextField,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  Box,
  Grid,
  Container,
  IconButton,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";

const ForgotPin = ({ open, onClose }) => {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetPass, setResetPass] = useState(false);
  const [newPassword, setNewPassword] = useState(["", "", "", ""]);
  const [confirmPassword, setConfirmPassword] = useState(["", "", "", ""]);
  const [passwordError, setPasswordError] = useState("");
  const [otpAttempts, setOtpAttempts] = useState(0);
  const [showResendOtp, setShowResendOtp] = useState(false);
  const newPassRefs = useRef([]);
  const confirmPassRefs = useRef([]);

  const handleResendOtp = async () => {
    const token = sessionStorage.getItem("jwtToken");
    
    if (!token) {
      toast.error("Please login first");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post(
        "https://testapi.ipaisa.co.in/myapp/auth/send-otp",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      
      if (response.status === 200) {
        toast.success("OTP sent successfully");
        setShowResendOtp(false);
        setOtpAttempts(0);
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      toast.error("Failed to send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleOtpSubmit = async () => {
    if (!otp) {
      toast.error("Please enter the OTP.");
      return;
    }

    const token = sessionStorage.getItem("jwtToken");
    const mobileNumber = sessionStorage.getItem("mobileNumber");
    
    if (!token || !mobileNumber) {
      toast.error("Session expired. Please login again.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(
        "https://testapi.ipaisa.co.in/myapp/auth/validateotp",
        { mobileno: mobileNumber, otp, service: "MPIN" }
      );

      const status = response.data.status;

      switch (status) {
        case "OTP_VALID":
          toast.success("OTP verified successfully");
          setResetPass(true);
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
      console.error("Error verifying OTP:", error);
      toast.error("Error verifying OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSetPassword = async () => {
    const mpin = newPassword.join("");
    const confirmMpin = confirmPassword.join("");

    if (mpin.length < 4) {
      setPasswordError("IPIN must be at least 4 digits long.");
      return;
    }

    if (mpin !== confirmMpin) {
      setPasswordError("IPIN must match");
      return;
    }

    setPasswordError("");
    const jwtToken = sessionStorage.getItem("jwtToken");

    if (!jwtToken) {
      toast.error("Session expired. Please login again.");
      return;
    }

    setLoading(true);
    try {
      const response = await axios.put(
        "https://testapi.ipaisa.co.in/myapp/auth/updateMpin",
        { mpin },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${jwtToken}`,
          },
        }
      );

      if (response.data && response.data.body) {
        toast.success(response.data.body.message || "IPIN updated successfully", {
          position: "top-right",
          autoClose: 3000,
        });

        setTimeout(() => {
          onClose(); // Close the modal
        }, 3000);
      }
    } catch (error) {
      setPasswordError("Failed to set IPIN. Please try again.");
      console.error("API Error:", error);
      toast.error("Failed to set IPIN. Please try again.", {
        position: "top-right",
        autoClose: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleNewPasswordChange = (value, index) => {
    if (/^\d$/.test(value)) {
      const updatedPassword = [...newPassword];
      updatedPassword[index] = value;
      setNewPassword(updatedPassword);
      if (index < 3) {
        newPassRefs.current[index + 1].focus();
      }
    }
  };

  const handleConfirmPasswordChange = (value, index) => {
    if (/^\d$/.test(value)) {
      const updatedPassword = [...confirmPassword];
      updatedPassword[index] = value;
      setConfirmPassword(updatedPassword);
      if (index < 3) {
        confirmPassRefs.current[index + 1].focus();
      }
    }
  };

  const handleBackspace = (index, passwordType) => {
    const updatedPassword =
      passwordType === "new" ? [...newPassword] : [...confirmPassword];

    if (updatedPassword[index] !== "") {
      updatedPassword[index] = "";
      if (passwordType === "new") {
        setNewPassword(updatedPassword);
        newPassRefs.current[index].focus();
      } else {
        setConfirmPassword(updatedPassword);
        confirmPassRefs.current[index].focus();
      }
    } else if (index > 0) {
      if (passwordType === "new") {
        newPassRefs.current[index - 1].focus();
      } else {
        confirmPassRefs.current[index - 1].focus();
      }
    }
  };

  const renderPasswordFields = (
    password,
    handleChange,
    handleBackspace,
    refs
  ) => (
    <Grid container spacing={1} justifyContent="center" alignItems="center">
      {password.map((value, index) => (
        <Grid item xs={3} key={index}>
          <TextField
            inputRef={(el) => (refs.current[index] = el)}
            type="password"
            variant="outlined"
            value={value}
            onChange={(e) => handleChange(e.target.value, index)}
            onKeyDown={(e) => {
              if (e.key === "Backspace") {
                handleBackspace(
                  index,
                  password === newPassword ? "new" : "confirm"
                );
              }
            }}
            fullWidth
            required
            InputProps={{
              style: { textAlign: "center" }, // Center text input
            }}
          />
        </Grid>
      ))}
    </Grid>
  );

  const handleBackFromSetIpin = () => {
    setResetPass(false);
    setOtp("");
    setNewPassword(["", "", "", ""]);
    setConfirmPassword(["", "", "", ""]);
    setPasswordError("");
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle>
        {resetPass ? (
          <Box display="flex" alignItems="center">
            <IconButton 
              onClick={handleBackFromSetIpin}
              style={{ color: "#0078FF", marginRight: "8px" }}
            >
              <ArrowBackIcon />
            </IconButton>
            Set New IPIN
          </Box>
        ) : (
          "Verify OTP"
        )}
      </DialogTitle>
      <DialogContent>
        {!resetPass ? (
          <>
            <Typography
              variant="body1"
              style={{ marginBottom: "1.5rem", color: "#666" }}
            >
              Enter the 6-digit OTP sent to your registered mobile number.
            </Typography>
            <TextField
              fullWidth
              label="Enter OTP"
              variant="outlined"
              margin="normal"
              required
              value={otp}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "");
                if (value.length <= 6) {
                  setOtp(value);
                }
              }}
              inputProps={{ 
                maxLength: 6,
                style: { textAlign: "center", fontSize: "18px", letterSpacing: "4px" }
              }}
              style={{ marginBottom: "1.5rem" }}
            />
            <DialogActions>
              <Button onClick={onClose} color="primary">
                Cancel
              </Button>
              {showResendOtp && (
                <Button
                  onClick={handleResendOtp}
                  style={{ 
                    color: "#0078FF", 
                    textTransform: "none",
                    textDecoration: "underline"
                  }}
                  disabled={loading}
                >
                  Resend OTP
                </Button>
              )}
              {loading ? (
                <CircularProgress size={24} style={{ marginLeft: "16px" }} />
              ) : (
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleOtpSubmit}
                  disabled={!otp || otp.length !== 6}
                >
                  Verify OTP
                </Button>
              )}
            </DialogActions>
          </>
        ) : (
          <>
            <Container>
              <Typography variant="h5" align="center" gutterBottom>
                Set IPIN
              </Typography>
              <Box mb={2} display="flex" justifyContent="center">
                {renderPasswordFields(
                  newPassword,
                  handleNewPasswordChange,
                  handleBackspace,
                  newPassRefs
                )}
              </Box>
              <Box mb={2} display="flex" justifyContent="center">
                {renderPasswordFields(
                  confirmPassword,
                  handleConfirmPasswordChange,
                  handleBackspace,
                  confirmPassRefs
                )}
              </Box>
              {passwordError && (
                <Typography variant="body2" color="error" align="center">
                  {passwordError}
                </Typography>
              )}
              <DialogActions>
                <Button onClick={onClose} color="primary">
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleSetPassword}
                  disabled={loading}
                >
                  {loading ? (
                    <CircularProgress size={20} style={{ color: "white" }} />
                  ) : (
                    "Set IPIN"
                  )}
                </Button>
              </DialogActions>
            </Container>
          </>
        )}
      </DialogContent>
      <ToastContainer />
    </Dialog>
  );
};

export default ForgotPin;
