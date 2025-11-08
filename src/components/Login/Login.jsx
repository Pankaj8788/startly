import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Button,
  TextField,
  Link,
  Container,
  Typography,
  Box,
  Grid,
  Dialog,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import * as Yup from "yup";
import loginscreen from "../Assets/login/groupscreen.png";
import { Formik, Form, Field, ErrorMessage } from "formik";
import ForgotMpin from "./ForgotMpin";

const Login = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openForgotMpin, setOpenForgotMpin] = useState(false);
  const [openSetMpin, setOpenSetMpin] = useState(false);
  const [isMobileValid, setIsMobileValid] = useState(null);
  const [mobileno, setmobileno] = useState("");
  const navigate = useNavigate();

  // const handleCreateAccount = () => {
  //   navigate("/register");
  // };

  const handleLogin = async (values, { setSubmitting }) => {
    setIsSubmitting(true);
    try {
      const response = await axios.post(
        "https://testapi.ipaisa.co.in/myapp/auth/login",
        values
      );
      console.log("Login API response:", response.data);
      // Save JWT token in local storage
      sessionStorage.setItem("jwtToken", response.data.token);
      // toast.success("Login successful");

      // Open modal to set and confirm MPIN
      setOpenSetMpin(true);
    } catch (error) {
      console.error("Error logging in:", error);
      toast.error("Error logging in");
    } finally {
      setIsSubmitting(false);
      setSubmitting(false);
    }
  };

  const validationSchema = Yup.object().shape({
    mobileno: Yup.string()
      .required("Mobile number is required")
      .matches(/^\d+$/, "Mobile number must be digits only")
      .length(10, "Mobile number must be exactly 10 digits"),
    mpin: Yup.string()
      .required("MPIN is required")
      .matches(/^\d{0,4}$/, "MPIN must be 0-4 digits long")
      .max(4, "MPIN must be at most 4 digits long"),
  });

  const handleInputChange = (event, field, setFieldValue) => {
    const { value } = event.target;
    if (field === "mobileno") {
      const newValue = value.replace(/\D/g, "").slice(0, 10);
      setFieldValue(field, newValue);
      setmobileno(newValue);
    } else if (field === "mpin") {
      const newValue = value.replace(/\D/g, "").slice(0, 4);
      setFieldValue(field, newValue);
    }
  };

  useEffect(() => {
    if (mobileno.length === 10) {
      const timeoutId = setTimeout(() => {
        validatemobileno(mobileno);
      }, 3000);

      return () => clearTimeout(timeoutId);
    }
  }, [mobileno]);

  const validatemobileno = async (mobile) => {
    try {
      const response = await axios.post(
        "https://testapi.ipaisa.co.in/myapp/auth/validatemobilenumber",
        { mobileno }
      );
      if (response.data.isValid) {
        // toast.success("Mobile number is valid");
        setIsMobileValid(true);
      } else {
        toast.error("Invalid mobile number");
        setIsMobileValid(false);
      }
    } catch (error) {
      setOpenSetMpin(true);
      console.error("Error validating mobile number:", error);
      toast.error("Error validating mobile number");
      setIsMobileValid(false);
    }
  };

  const handleSetMpinSubmit = async (values) => {
    try {
      const response = await axios.post(
        // "https://testapi.ipaisa.co.in/myappapi/auth/set-mpin",
        "https://testapi.ipaisa.co.in/myapp/auth/set-mpin",

        values
      );
      toast.success("MPIN set successfully");
      setOpenSetMpin(false);
      // Navigate to the next page or handle as needed
    } catch (error) {
      console.error("Error setting MPIN:", error);
      toast.error("Error setting MPIN");
    }
  };

  return (
    <Container
      maxWidth="lg"
      style={{
        width: "100%",
        borderRadius: 2,
        padding: "1%",
      }}
    >
      <ToastContainer />
      <Grid
        container
        alignItems="center"
        justifyContent="flex-end"
        style={{
          margin: "0%",
          minHeight: "100%",
          borderRadius: 2,
          marginTop: "5%",
        }}
      >
        <Grid item xs={12} md={6}>
          <Box
            display="flex"
            justifyContent="center"
            alignItems="center"
            height="100%"
          >
            <img
              src={loginscreen}
              alt="Login Illustration"
              style={{ width: "100%", height: "auto" }}
            />
          </Box>
        </Grid>
        <Grid
          item
          xs={12}
          md={6}
          sx={{
            backgroundColor: "#f5f5f5",
            padding: 3,
            borderRadius: 2,
            marginTop: "5%",
          }}
        >
          <Box
            display="flex"
            flexDirection="column"
            alignItems="center"
            justifyContent="center"
            height="100%"
          >
            <Typography variant="h4" gutterBottom>
              Login
            </Typography>
            <Formik
              initialValues={{ mobileno: "", mpin: "" }}
              validationSchema={validationSchema}
              onSubmit={handleLogin}
            >
              {({ setFieldValue }) => (
                <Form
                  style={{
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <Grid container spacing={2} justifyContent="center">
                    <Grid item xs={12} md={9} lg={7}>
                      <Field
                        as={TextField}
                        variant="outlined"
                        margin="normal"
                        required
                        fullWidth
                        id="mobileno"
                        label="Mobile Number"
                        name="mobileno"
                        autoComplete="tel"
                        autoFocus
                        onChange={(e) =>
                          handleInputChange(e, "mobileno", setFieldValue)
                        }
                        helperText={
                          <ErrorMessage
                            name="mobileno"
                            component="div"
                            className="error-message"
                          />
                        }
                      />
                    </Grid>
                    <Grid item xs={12} md={9} lg={7}>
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
                        autoComplete="current-password"
                        onChange={(e) =>
                          handleInputChange(e, "mpin", setFieldValue)
                        }
                        helperText={
                          <ErrorMessage
                            name="mpin"
                            component="div"
                            className="error-message"
                          />
                        }
                      />
                    </Grid>
                    <Grid
                      item
                      xs={12}
                      md={9}
                      lg={7}
                      display="flex"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Link
                        href="#"
                        variant="body2"
                        onClick={() => setOpenForgotMpin(true)}
                      >
                        Forgot MPIN?
                      </Link>
                      <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        disabled={isSubmitting || isMobileValid}
                      >
                        {isSubmitting ? "Logging in..." : "Login"}
                      </Button>
                    </Grid>
                  </Grid>
                </Form>
              )}
            </Formik>
          </Box>
          {/* <Box display="flex" justifyContent="center" mt={2}>
            <Typography variant="body2">
              Create an account?{" "}
              <Link
                component="button"
                variant="body2"
                onClick={handleCreateAccount}
              >
                Click here
              </Link>
            </Typography>
          </Box> */}
        </Grid>
      </Grid>
      <Dialog
        open={openForgotMpin}
        onClose={() => setOpenForgotMpin(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle style={{ textAlign: "center", marginBottom: "-5%" }}>
          Forgot MPIN
        </DialogTitle>
        <DialogContent
          style={{
            alignContent: "center",
            alignItems: "center",
            marginLeft: "10%",
          }}
        >
          <Box
            display="flex"
            flexDirection="column"
            alignItems="flex-end"
            justifyContent="space-between"
          >
            <ForgotMpin />
          </Box>
        </DialogContent>
      </Dialog>

      <Dialog
        open={openSetMpin}
        onClose={() => setOpenSetMpin(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle style={{ textAlign: "center" }}>Set New MPIN</DialogTitle>
        <DialogContent>
          <Formik
            initialValues={{ newMpin: "", confirmMpin: "", mobileno: "" }}
            validationSchema={Yup.object().shape({
              newMpin: Yup.string()
                .required("New MPIN is required")
                .matches(/^\d{4}$/, "MPIN must be exactly 4 digits"),
              confirmMpin: Yup.string()
                .oneOf([Yup.ref("newMpin"), null], "MPINs must match")
                .required("Confirm MPIN is required"),
            })}
            onSubmit={handleSetMpinSubmit}
          >
            {({ setFieldValue }) => (
              <Form>
                <Field
                  as={TextField}
                  variant="outlined"
                  margin="normal"
                  required
                  fullWidth
                  name="newMpin"
                  label="New MPIN"
                  type="password"
                  onChange={(e) =>
                    handleInputChange(e, "newMpin", setFieldValue)
                  }
                  helperText={
                    <ErrorMessage
                      name="newMpin"
                      component="div"
                      className="error-message"
                    />
                  }
                />
                <Field
                  as={TextField}
                  variant="outlined"
                  margin="normal"
                  required
                  fullWidth
                  name="confirmMpin"
                  label="Confirm MPIN"
                  type="password"
                  onChange={(e) =>
                    handleInputChange(e, "confirmMpin", setFieldValue)
                  }
                  helperText={
                    <ErrorMessage
                      name="confirmMpin"
                      component="div"
                      className="error-message"
                    />
                  }
                />
                <Box display="flex" justifyContent="flex-end" mt={2}>
                  <Button type="submit" variant="contained" color="primary">
                    Set MPIN
                  </Button>
                </Box>
              </Form>
            )}
          </Formik>
        </DialogContent>
      </Dialog>
    </Container>
  );
};

export default Login;
