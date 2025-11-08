import React, { useState, useRef } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Grid,
  TextField,
  Typography,
  CircularProgress,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import ResetPassword from "./ResetMpin";
import ForgotPin from "./ForgotPin";

const IpinModal = ({ open, onClose, onMpinValid }) => {
  const [mpinValue, setMpinValue] = useState(["", "", "", ""]);
  const [errorMessage, setErrorMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [showForgotPin, setShowForgotPin] = useState(false); // State for showing ForgotPin component
  const [showMpin, setShowMpin] = useState(false); // State for toggling visibility of MPIN
  const [mpinAttempts, setMpinAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const inputRefs = useRef([]);
  const navigate = useNavigate();

  const handleInputChange = (value, index) => {
    if (/^\d$/.test(value)) {
      const newMpin = [...mpinValue];
      newMpin[index] = value;
      setMpinValue(newMpin);

      if (index < mpinValue.length - 1) {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  const handleKeyDown = (event, index) => {
    if (event.key === "Backspace") {
      const newMpin = [...mpinValue];
      if (newMpin[index] !== "") {
        newMpin[index] = "";
        setMpinValue(newMpin);
        inputRefs.current[index].focus();
      } else if (index > 0) {
        inputRefs.current[index - 1].focus();
      }
    }
  };

  const handleSubmit = async () => {
    const mpin = mpinValue.join("");
    const token = sessionStorage.getItem("jwtToken");

    if (isLocked) {
      toast.error("Account is locked. Please reset your IPIN.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "https://testapi.ipaisa.co.in/myapp/auth/validateTxnMpin",
        {
          mpin,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const status = response.data.body.status;
      const message = response.data.body.message;

      switch (status) {
        case "SUCCESS":
          toast.success(message);
          onMpinValid(); // Call the payout API
          setMpinValue(["", "", "", ""]);
          setMpinAttempts(0);
          setErrorMessage("");
          handleDialogClose();
          break;

        case "INVALID":
          toast.error(message);
          setErrorMessage(message);
          const newAttempts = mpinAttempts + 1;
          setMpinAttempts(newAttempts);
          break;

        case "TEMP_LOCK":
          toast.error(message);
          setErrorMessage(message);
          setMpinAttempts(0);
          // Could add a timer here for 5 minutes
          break;

        case "LOCKED":
          toast.error(message);
          setErrorMessage(message);
          setIsLocked(true);
          setMpinAttempts(0);
          break;

        default:
          toast.error("Something went wrong. Please try again.");
          setErrorMessage("Something went wrong. Please try again.");
      }
    } catch (error) {
      if (error.response) {
        const status = error.response.data?.body?.status;
        const message = error.response.data?.body?.message;

        if (error.response.status === 404) {
          toast.error(message || "IPIN not set for user");
          setErrorMessage("Please set your IPIN first!");
        } else if (status === "INVALID") {
          toast.error(message);
          setErrorMessage(message);
          const newAttempts = mpinAttempts + 1;
          setMpinAttempts(newAttempts);
        } else if (status === "TEMP_LOCK") {
          toast.error(message);
          setErrorMessage(message);
          setMpinAttempts(0);
        } else if (status === "LOCKED") {
          toast.error(message);
          setErrorMessage(message);
          setIsLocked(true);
          setMpinAttempts(0);
        } else {
          setErrorMessage("An error occurred. Please try again.");
        }
      } else {
        setErrorMessage("An error occurred. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDialogClose = () => {
    setMpinValue(["", "", "", ""]);
    setErrorMessage("");
    setShowForgotPin(false); // Reset ForgotPin visibility
    setMpinAttempts(0);
    setIsLocked(false);
    onClose();
  };

  const handleErrorClick = () => {
    navigate("/mpinlanding");
  };

  const handleForgotPinClick = async () => {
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
        setShowForgotPin(true); // Show the ForgotPin modal
      }
    } catch (error) {
      console.error("Error sending OTP:", error);
      toast.error("Failed to send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputHeight = "50px";

  return (
    <>
      <Dialog open={open} onClose={handleDialogClose} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ padding: "3%" }}>
          IPIN
          <IconButton
            aria-label="close"
            onClick={handleDialogClose}
            sx={{
              position: "absolute",
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          <Grid
            container
            justifyContent="center"
            alignItems="center"
            spacing={2}
          >
            {/* 4 MPIN Boxes */}
            {mpinValue.map((digit, index) => (
              <Grid item key={index} xs={2.4}>
                {" "}
                {/* Adjust width to fit 4 boxes in a row */}
                <TextField
                  fullWidth
                  variant="outlined"
                  type={showMpin ? "text" : "password"} // Toggle visibility based on state
                  inputProps={{ maxLength: 1, style: { textAlign: "center" } }}
                  value={digit}
                  onChange={(e) => handleInputChange(e.target.value, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  inputRef={(el) => (inputRefs.current[index] = el)}
                />
              </Grid>
            ))}

            {/* Eye Icon to Toggle MPIN Visibility */}
            <Grid
              item
              xs={1.2}
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                marginLeft: "10%",
              }}
            >
              <IconButton onClick={() => setShowMpin(!showMpin)}>
                {showMpin ? <VisibilityOffIcon /> : <VisibilityIcon />}
              </IconButton>
            </Grid>
          </Grid>

          {/* Error Message */}
          {errorMessage && (
            <Typography
              variant="body2"
              color="error"
              style={{
                marginTop: "1rem",
                display: "flex",
                alignItems: "center",
                cursor: "pointer",
              }}
              onClick={handleErrorClick}
            >
              ⚠️ {errorMessage}
            </Typography>
          )}

          {/* Forgot IPIN Link */}
          <Typography
            variant="body2"
            color="primary"
            style={{
              marginTop: "1rem",
              display: "flex",
              alignItems: "center",
              cursor: "pointer",
            }}
            onClick={() => handleForgotPinClick()}
          >
            Forgot IPIN?
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() => setMpinValue(["", "", "", ""])}
            sx={{
              textTransform: "none",
              width: "18%",
              height: "50px",
              borderRadius: "8px",
              color: "#808080",
              border: "1px solid #D9D9D9",
            }}
          >
            Clear
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={loading}
            sx={{
              backgroundColor: "#027BFE",
              color: "white",
              textTransform: "none",
              width: { xs: "100%", md: "18%" },
              fontSize: "16px",
              borderRadius: "8px",
              height: inputHeight,
              "&:hover": {
                backgroundColor: "#027BFE",
                color: "#FFFFFF",
              },
            }}
          >
            {loading ? (
              <CircularProgress size={24} style={{ color: "#FFFFFF" }} />
            ) : (
              "Submit"
            )}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Render ForgotPin modal if showForgotPin is true */}
      {showForgotPin && (
        <ForgotPin open={showForgotPin} onClose={handleDialogClose} />
      )}
    </>
  );
};

export default IpinModal;
