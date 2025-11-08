import {
  Box,
  Button,
  Checkbox,
  Grid,
  Link,
  Modal,
  Paper,
  TextField,
  Typography,
  CircularProgress,
} from "@mui/material";
import React, { useState, useEffect } from "react";
import { Formik, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import { addBeneficiary } from "../api";
import BankAutocomplete from "../BankAutocomplete";
import axios from "axios";
import Swal from "sweetalert2";
import IpinModal from "../../IpaisaMpin/IpinModal";
import SetPasswordModal from "../../IpaisaMpin/SetIPMpin";

const AddBeneficiaryForm = ({ onBeneficiaryAdded }) => {
  const [ifscCode, setIfscCode] = useState("");
  const [name, setName] = useState("");
  const [isTCChecked, setIsTCChecked] = useState(false);
  const [openTermsModal, setTermsOpenModal] = useState(false);
  const [tc, setTC] = useState([]);
  const [openSetPasswordModal, setOpenSetPasswordModal] = useState(false);
  const [isIpinModalOpen, setIpinModalOpen] = useState(false);
  const [pendingSubmission, setPendingSubmission] = useState(null);
  const [loadingPay, setLoadingPay] = useState(false);
  const [verificationSuccess, setVerificationSuccess] = useState(true); // Set to true for direct add
  const [errors, setErrors] = useState({});
  const [isIfscManual, setIsIfscManual] = useState(false); // Add missing state

  const validationSchema = Yup.object({
    bankName: Yup.string().required("Bank Name is required"),
    branch: Yup.string().required("Branch is required"),
    ifsc: Yup.string().matches(/^[A-Z]{4}0[A-Z0-9]{6}$/, "Invalid IFSC code"),
    accountNumber: Yup.string().required("Account Number is required"),
  });

  const initialValues = {
    name: "",
    bankName: "",
    branch: "",
    ifsc: ifscCode,
    accountNumber: "",
    amount: "",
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
          params: { serviceType: "payout" },
        }
      );
      setTC(response.data?.body?.data || []);
    } catch (error) {
      console.error("Error fetching T&C:", error);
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

  const handleCancel = (resetForm) => {
    resetForm();
    setName("");
    setIfscCode("");
    setVerificationSuccess(true);
    setIsTCChecked(false);
    setErrors({});
    setIsIfscManual(false);
  };

  const handlePay = async (values) => {
    setPendingSubmission(values);
    try {
      if (sessionStorage.getItem("isTxnMpinSet") === "False") {
        setOpenSetPasswordModal(true);
      } else {
        setIpinModalOpen(true);
      }
    } catch (error) {
      console.error("Error:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to process request",
      });
    }
  };

  const handleIpinValid = async (ipin) => {
    setIpinModalOpen(false);
    setOpenSetPasswordModal(false);

    if (!pendingSubmission) return;

    setLoadingPay(true);
    const values = pendingSubmission;

    const payload = {
      name: name,
      payeeaccountNumber: values.accountNumber,
      bankIfsc: ifscCode,
      transferMode: "IMPS",
      transferAmount: values.amount,
      remarks: "testing",
      purpose: "REIMBURSEMENT",
      payeraccountNumber: "120664700000021",
    };

    try {
      const token = sessionStorage.getItem("jwtToken");
      const response = await axios.post(
        "https://testapi.ipaisa.co.in/myapp/auth/instantpay/payout",
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.status === 200) {
        if (response.data.message === "Success") {
          Swal.fire({
            icon: "success",
            title: "Payment Successful",
            text: "Your payment has been processed successfully!",
          });
          // Clear form
          values.amount = "";
          setName("");
          setIfscCode("");
          setVerificationSuccess(true);
          setIsTCChecked(false);
        } else if (response.data.message === "Pending") {
          Swal.fire({
            title: "Transaction Processing",
            text: "Your Transaction is under processing.. Please check your updated status in reports",
            icon: "info",
          });
        } else if (response.data.message === "Failed") {
          Swal.fire({
            icon: "error",
            title: "Payment Failed",
            text: "Your payment could not be processed. Please try again.",
          });
        } else {
          Swal.fire({
            title: "Transaction onHold..!!",
            text: "Can't Process Your Request.. Please Try Again After Sometime..",
            icon: "question",
            timer: 2000,
          });
        }
      } else if (response.status === 402) {
        Swal.fire({
          icon: "warning",
          title: "Insufficient Balance",
          text: "You don't have sufficient balance for this transaction.",
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Payment Failed",
          text: "Your payment could not be processed. Please try again.",
        });
      }
    } catch (error) {
      console.error("Error during payout:", error);
      Swal.fire({
        icon: "error",
        title: "Payment Error",
        text: "An error occurred during payment processing.",
      });
    } finally {
      setLoadingPay(false);
      setPendingSubmission(null);
    }
  };

  const handleCloseModal = () => {
    setIpinModalOpen(false);
    setOpenSetPasswordModal(false);
  };

  const onSubmit = (values, { setSubmitting, resetForm }) => {
    const { amount, ...updatedValues } = values;
    const finalValues = { ...updatedValues, ifsc: ifscCode, name: name };

    addBeneficiary(
      finalValues,
      setSubmitting,
      () => {
        onBeneficiaryAdded(); // Callback to refresh the table
        resetForm();
        setName("");
        setIfscCode("");
        setVerificationSuccess(true);
        setIsTCChecked(false);
        setIsIfscManual(false);
      },
      null, // setAddbenesuccess - not used with SweetAlert2
      null, // setFailedtoaddbene - not used with SweetAlert2
      null, // setAccPresentPopup - not used with SweetAlert2
      null  // setErrorMessage - not used with SweetAlert2
    );
  };

  const lineHeight = "56px";
  const lineHeight2 = "50px";

  return (
    <Paper
      style={{
        boxShadow: "none",
        padding: "2rem",
        borderRadius: "8px",
      }}
    >
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={onSubmit}
      >
        {({
          values,
          handleChange,
          handleBlur,
          isSubmitting,
          setFieldValue,
          resetForm,
        }) => (
          <Form>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  variant="outlined"
                  id="name"
                  name="name"
                  label="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  helperText={
                    <ErrorMessage
                      name="name"
                      component="div"
                      style={{ color: "red" }}
                    />
                  }
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <BankAutocomplete
                  values={values}
                  handleChange={handleChange}
                  setIfscCode={setIfscCode}
                  setIsIfscManual={setIsIfscManual}
                />
              </Grid>

              <Grid
                item
                xs={12}
                sm={6}
                sx={{ marginTop: { xs: "0%", md: "1.5%" } }}
              >
                <TextField
                  fullWidth
                  variant="outlined"
                  id="branch"
                  name="branch"
                  label="Branch"
                  value={values.branch}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  helperText={
                    <ErrorMessage
                      name="branch"
                      component="div"
                      style={{ color: "red" }}
                    />
                  }
                />
              </Grid>

              <Grid
                item
                xs={12}
                sm={6}
                sx={{ marginTop: { xs: "0%", md: "1.5%" } }}
              >
                <TextField
                  fullWidth
                  variant="outlined"
                  id="ifsc"
                  name="ifsc"
                  label="IFSC Code"
                  value={ifscCode}
                  onChange={(e) => setIfscCode(e.target.value)}
                  onBlur={handleBlur}
                  helperText={
                    <ErrorMessage
                      name="ifsc"
                      component="div"
                      style={{ color: "red" }}
                    />
                  }
                />
              </Grid>

              <Grid
                item
                xs={12}
                sm={6}
                sx={{ marginTop: { xs: "0%", md: "1.5%" } }}
              >
                <TextField
                  fullWidth
                  variant="outlined"
                  id="accountNumber"
                  name="accountNumber"
                  label="Account Number"
                  value={values.accountNumber}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  helperText={
                    <ErrorMessage
                      name="accountNumber"
                      component="div"
                      style={{ color: "red" }}
                    />
                  }
                />
              </Grid>

              <Grid item xs={12} sm={6}>
                <Box display="flex" flexDirection="column" alignItems="start">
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
                          event.stopPropagation();
                          setTermsOpenModal(true);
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
              </Grid>

              {/* <Grid
                item
                xs={12}
                sm={7}
                style={{ display: "flex", alignItems: "center" }}
              >
                <TextField
                  fullWidth
                  variant="outlined"
                  id="amount"
                  name="amount"
                  label="Amount"
                  type="number"
                  value={values.amount}
                  onChange={(e) => {
                    const enteredAmount = Number(e.target.value);
                    handleChange(e);

                    if (enteredAmount > 105000) {
                      setErrors({
                        ...errors,
                        amount: "Amount exceeds the maximum limit (Max: ₹105,000)",
                      });
                    } else {
                      setErrors({ ...errors, amount: "" });
                    }
                  }}
                  onBlur={handleBlur}
                  error={Boolean(errors.amount)}
                  helperText={errors.amount ? errors.amount : ""}
                />

                <Button
                  sx={{
                    backgroundColor: "#027BFE",
                    color: "white",
                    fontSize: "16px",
                    height: "56px",
                    textTransform: "none",
                    borderRadius: "9px",
                    marginLeft: "1rem",
                  }}
                  onClick={() => handlePay(values)}
                  disabled={
                    !isTCChecked ||
                    !verificationSuccess ||
                    loadingPay ||
                    values.amount > 105000
                  }
                >
                  {loadingPay ? (
                    <CircularProgress sx={{ color: "white" }} size={24} />
                  ) : (
                    "Pay"
                  )}
                </Button>
              </Grid> */}

              <Grid item xs={12} sx={{ marginTop: { xs: "0%", md: "1%" } }}>
                <Box display="flex" justifyContent="end" gap={2}>
                  <Button
                    sx={{
                      border: "1.5px solid #FF0000",
                      color: "#FF0000",
                      textTransform: "none",
                      fontSize: "16px",
                      height: lineHeight2,
                      width: { xs: "100%", md: "16%" },
                      borderRadius: "9px",
                    }}
                    onClick={() => handleCancel(resetForm)}
                  >
                    Cancel
                  </Button>

                  <Button
                    type="submit"
                    sx={{
                      backgroundColor: "#027BFE",
                      color: "white",
                      fontSize: "16px",
                      height: lineHeight2,
                      textTransform: "none",
                      width: { xs: "100%", md: "16%" },
                      "&:hover": {
                        backgroundColor: "#027BFE",
                        color: "#FFFFFF",
                      },
                      borderRadius: "9px",
                    }}
                    disabled={!isTCChecked}
                  >
                    {isSubmitting ? "Adding..." : "Add"}
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </Form>
        )}
      </Formik>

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
            maxHeight: "80vh",
            overflow: "auto",
          }}
        >
          <Typography id="terms-modal-title" variant="h6" gutterBottom>
            Terms and Conditions
          </Typography>
          {tc.map((term, index) => (
            <Typography key={index} variant="body2" paragraph>
              {term}
            </Typography>
          ))}
          <Button
            onClick={handleCloseTerms}
            sx={{
              backgroundColor: "#027BFE",
              color: "white",
              mt: 2,
            }}
          >
            Close
          </Button>
        </Box>
      </Modal>

      {/* IPIN Modal */}
      <IpinModal
        open={isIpinModalOpen}
        onClose={handleCloseModal}
        onIpinValid={handleIpinValid}
      />

      {/* Set Password Modal */}
      <SetPasswordModal
        open={openSetPasswordModal}
        onClose={handleCloseModal}
        onPasswordSet={handleIpinValid}
      />
    </Paper>
  );
};

export default AddBeneficiaryForm;
