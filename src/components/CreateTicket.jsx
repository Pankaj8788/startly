import React from "react";
import {
  Container,
  Box,
  Grid,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  FormControl,
  Button,
  Typography,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";

const validationSchema = Yup.object()
  .shape({
    issueType: Yup.string().required("Issue Type is required"),
    subject: Yup.string().required("Subject is required"),
    remark: Yup.string().required("Remark is required"),
    amount: Yup.number(),
    bankAccount: Yup.string(),
    paymentMode: Yup.string(),
    utrNumber: Yup.number(),
    bankReceipt: Yup.mixed(),
  })
  .when("issueType", {
    is: "offlinebanksissue",
    then: Yup.object().shape({
      amount: Yup.number()
        .required("Amount is required")
        .positive("Amount must be positive"),
      bankAccount: Yup.string().required("Bank Account is required"),
      paymentMode: Yup.string().required("Payment Mode is required"),
      utrNumber: Yup.number()
        .required("UTR Number is required")
        .positive("UTR Number must be positive"),
      bankReceipt: Yup.mixed().required("Bank Receipt is required"),
    }),
  });

const CreateTicket = () => {
  const handleNumberChange = (e) => {
    const { id, value } = e.target;
    const newValue = value.replace(/\D/g, ""); // Replace any non-digit character with an empty string
    formik.setFieldValue(id, newValue);
  };

  const formik = useFormik({
    initialValues: {
      issueType: "",
      subject: "",
      remark: "",
      amount: "",
      bankAccount: "",
      paymentMode: "",
      utrNumber: "",
      bankReceipt: null,
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      await handleSubmit(values, resetForm);
    },
  });

  const handleSubmit = async (values, resetForm) => {
    const formData = new FormData();

    formData.append("issueType", values.issueType);
    formData.append("subject", values.subject);
    formData.append("remark", values.remark);

    if (values.issueType === "offlinebanksissue") {
      formData.append("amount", values.amount);
      formData.append("bankAccount", values.bankAccount);
      formData.append("paymentMode", values.paymentMode);
      formData.append("utrNumber", values.utrNumber);
      formData.append("bankReceipt", values.bankReceipt);
    }

    try {
      const token = sessionStorage.getItem("jwtToken");

      const response = await axios.post(
        "https://testapisupport.ipaisa.co.in/myapp/auth/create",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`, // Add Bearer token to the headers
          },
        }
      );
      resetForm();
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <Container maxWidth="sm" style={{ marginTop: "10%", marginBottom: "3%" }}>
      <Box
        component="form"
        onSubmit={formik.handleSubmit}
        p={2}
        boxShadow={2}
        borderRadius={2}
        style={{ backgroundColor: "white" }}
      >
        <Grid container spacing={3}>
          <Grid item xs={12}>
            <FormControl
              fullWidth
              error={
                formik.touched.issueType && Boolean(formik.errors.issueType)
              }
            >
              <InputLabel id="issue-type-label">Issue Type</InputLabel>
              <Select
                labelId="issue-type-label"
                id="issueType"
                name="issueType"
                value={formik.values.issueType}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                label="Issue Type"
              >
                <MenuItem value="offlinebanksissue">
                  Offline Bank Funds
                </MenuItem>
                <MenuItem value="paymentissue">Payment Issue</MenuItem>
                <MenuItem value="orderissue">Order Issue</MenuItem>
                <MenuItem value="documentsissue">Documents Issue</MenuItem>
                <MenuItem value="withdrawalissue">Withdrawal Issue</MenuItem>
                <MenuItem value="otherissue">Other Issue</MenuItem>
              </Select>
              {formik.touched.issueType && formik.errors.issueType && (
                <Typography color="error">{formik.errors.issueType}</Typography>
              )}
            </FormControl>
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              id="subject"
              name="subject"
              label="Subject"
              value={formik.values.subject}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              variant="outlined"
              placeholder="Enter subject"
              error={formik.touched.subject && Boolean(formik.errors.subject)}
              helperText={formik.touched.subject && formik.errors.subject}
            />
          </Grid>
          {formik.values.issueType !== "offlinebanksissue" && (
            <Grid item xs={12}>
              <TextField
                fullWidth
                id="remark"
                name="remark"
                label="Remark"
                value={formik.values.remark}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                variant="outlined"
                placeholder="Enter your remark"
                multiline
                rows={4}
                error={formik.touched.remark && Boolean(formik.errors.remark)}
                helperText={formik.touched.remark && formik.errors.remark}
              />
            </Grid>
          )}
          {formik.values.issueType === "offlinebanksissue" && (
            <>
              <Grid item xs={12}>
                <Typography variant="h6" style={{ fontWeight: "bold" }}>
                  Offline Bank Issue Details
                </Typography>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  id="amount"
                  name="amount"
                  label="Amount"
                  value={formik.values.amount}
                  onChange={handleNumberChange} // Use the custom handleChange function here
                  onBlur={formik.handleBlur}
                  variant="outlined"
                  placeholder="Enter amount"
                  error={formik.touched.amount && Boolean(formik.errors.amount)}
                  helperText={formik.touched.amount && formik.errors.amount}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControl
                  fullWidth
                  error={
                    formik.touched.bankAccount &&
                    Boolean(formik.errors.bankAccount)
                  }
                >
                  <InputLabel id="bank-account-label">Bank Account</InputLabel>
                  <Select
                    labelId="bank-account-label"
                    id="bankAccount"
                    name="bankAccount"
                    value={formik.values.bankAccount}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    label="Bank Account"
                  >
                    <MenuItem value="account1">Account 1</MenuItem>
                    <MenuItem value="account2">Account 2</MenuItem>
                    <MenuItem value="account3">Account 3</MenuItem>
                  </Select>
                  {formik.touched.bankAccount && formik.errors.bankAccount && (
                    <Typography color="error">
                      {formik.errors.bankAccount}
                    </Typography>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <FormControl
                  fullWidth
                  error={
                    formik.touched.paymentMode &&
                    Boolean(formik.errors.paymentMode)
                  }
                >
                  <InputLabel id="payment-mode-label">Payment Mode</InputLabel>
                  <Select
                    labelId="payment-mode-label"
                    id="paymentMode"
                    name="paymentMode"
                    value={formik.values.paymentMode}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    label="Payment Mode"
                  >
                    <MenuItem value="mode1">Mode 1</MenuItem>
                    <MenuItem value="mode2">Mode 2</MenuItem>
                    <MenuItem value="mode3">Mode 3</MenuItem>
                  </Select>
                  {formik.touched.paymentMode && formik.errors.paymentMode && (
                    <Typography color="error">
                      {formik.errors.paymentMode}
                    </Typography>
                  )}
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  id="utrNumber"
                  name="utrNumber"
                  label="UTR Number"
                  value={formik.values.utrNumber}
                  onChange={handleNumberChange} // Use the custom handleChange function here
                  onBlur={formik.handleBlur}
                  variant="outlined"
                  placeholder="Enter UTR number"
                  error={
                    formik.touched.utrNumber && Boolean(formik.errors.utrNumber)
                  }
                  helperText={
                    formik.touched.utrNumber && formik.errors.utrNumber
                  }
                />
              </Grid>
              <Grid item xs={12} style={{ marginBottom: "2%" }}>
                <Button
                  style={{
                    backgroundColor: "#027BFE",
                    color: "white",
                    textTransform: "none",
                    height: "135%",
                    fontSize: "15px",
                    borderRadius: "9px",
                  }}
                  component="label"
                  fullWidth
                >
                  Upload Bank Receipt
                  <input
                    type="file"
                    name="bankReceipt"
                    hidden
                    onChange={(event) => {
                      formik.setFieldValue(
                        "bankReceipt",
                        event.currentTarget.files[0]
                      );
                    }}
                  />
                </Button>
                {formik.values.bankReceipt && (
                  <Typography variant="body1">
                    Selected File: {formik.values.bankReceipt.name}
                  </Typography>
                )}
                {formik.touched.bankReceipt && formik.errors.bankReceipt && (
                  <Typography color="error">
                    {formik.errors.bankReceipt}
                  </Typography>
                )}
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  id="offlineRemark"
                  name="remark"
                  label="Remark"
                  value={formik.values.remark}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  variant="outlined"
                  placeholder="Enter your remark"
                  multiline
                  rows={4}
                  error={formik.touched.remark && Boolean(formik.errors.remark)}
                  helperText={formik.touched.remark && formik.errors.remark}
                />
              </Grid>
            </>
          )}

          <Grid item xs={12} style={{ marginBottom: "3%" }}>
            <Box display="flex" justifyContent="center" gap={2} height="135%">
              <Button
                onClick={formik.handleReset}
                style={{
                  backgroundColor: "#FF0000",
                  color: "#ffffff",
                  textTransform: "none",
                  width: "50%",
                  borderRadius: "9px",
                }}
              >
                Cancel
              </Button>
              <Button
                onClick={() => handleSubmit(formik.values, formik.resetForm)}
                style={{
                  backgroundColor: "#027BFE",
                  color: "white",
                  fontWeight: "bold",
                  textTransform: "none",
                  width: "50%",
                  borderRadius: "9px",
                }}
              >
                Submit
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default CreateTicket;
