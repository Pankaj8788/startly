import {
  Box,
  Button,
  Checkbox,
  Container,
  Grid,
  IconButton,
  InputBase,
  Link,
  List,
  ListItem,
  Modal,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState, useEffect } from "react";
import { Formik, Form, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import { toast } from "react-toastify";
import { makeStyles } from "@mui/styles";
import { getBankDetails, addBeneficiary, verifyBankDetails } from "./api";
import { PartnerArrowIcon } from "../../res/NewWebIcons";
import Failedtoverify from "./Failedtoverify";
import Successtoverify from "./Successtoverify";
import AddBeneSuccessPop from "./AddBeneSuccessPop";
import Failedtoaddbene from "./Failedtoaddbene";
import AccPresentPopup from "./AccPresentPopup";
import { CircularProgress } from "@mui/material";
import { useDispatch } from "react-redux";
import { initiatePayout } from "../../redux/actions/payoutActions";
import PayoutPopup from "./PayoutPopup";
import PayoutFailedPopup from "./PayoutFailedPopup";
import InsufficiantB from "./InsufficiantB";
import DeleteBeneficiarySucc from "./DeleteBeneficiarySucc";
import DeleteBeneficiaryFail from "./DeleteBeneficiaryFail";
import { Delete } from "@mui/icons-material";
import axios from "axios";
import BankAutocomplete from "./BankAutocomplete";
import Swal from "sweetalert2";
import IpinModal from "../IpaisaMpin/IpinModal";
import SetPasswordModal from "../IpaisaMpin/SetIPMpin";

const useStyles = makeStyles((theme) => ({
  evenRow: {
    backgroundColor: "#D0EFFF",
  },
  oddRow: {
    backgroundColor: "#FFFFFF",
  },
}));

const NewAddBeneficiary = () => {
  const [ifscCode, setIfscCode] = useState(""); // State to store IFSC code
  const [values, setValues] = useState({ bankName: "" });
  const [isIfscManual, setIsIfscManual] = useState(false);
  const [name, setName] = useState(""); // State to store name
  const [isTCChecked, setIsTCChecked] = useState(false);
  const [openTermsModal, setTermsOpenModal] = useState(false);
  const [tc, setTC] = useState([]);
  const [openSetPasswordModal, setOpenSetPasswordModal] = useState(false);
  const [isIpinModalOpen, setIpinModalOpen] = useState(false);
  const [pendingSubmission, setPendingSubmission] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const handleCloseTerms = () => {
    setTermsOpenModal(false);
  };

  const handleTCCheckboxChange = (event) => {
    setIsTCChecked(event.target.checked);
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
      console.log(response.data?.body?.data);
      setTC(response.data?.body?.data || []);
    } catch (error) {
      console.error("Error fetching wallet balance:", error);
    }
  };

  const handleChange = (event) => {
    setValues({ ...values, [event.target.name]: event.target.value });
  };

  console.log(ifscCode);
  const classes = useStyles();
  const [bankDetails, setBankDetails] = useState({
    name: "",
    bankName: "",
    branch: "",
    ifsc: ifscCode,
    accountNumber: "",
  });
  const [statusMessage, setStatusMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [verifyResult, setVerifyResult] = useState(null);
  const [failedtoverify, setFailedtoverify] = useState(false);
  const [successtoverify, setSuccesstoverify] = useState(false);
  const [addbenesuccess, setAddbenesuccess] = useState(false);
  const [failedtoaddbene, setFailedtoaddbene] = useState(false);
  const [accPresentPopup, setAccPresentPopup] = useState(false);
  const [loadingVerify, setLoadingVerify] = useState(false);
  const [verificationSuccess, setVerificationSuccess] = useState(false); // New state for verification success
  const [loadingPay, setLoadingPay] = useState(false);
  const [showSuccessPayout, setShowSuccessPayout] = useState(false);
  const [showFailedPayout, setShowFailedPayout] = useState(false);
  const [insufficiantB, setInsufficiantB] = useState(false);
  const [deleteBeneSuccess, setDeleteBeneSuccess] = useState(false);
  const [deleteBeneFail, setDeleteBeneFail] = useState(false);
  const [nameEditable, setNameEditable] = useState(false); // Controls if the field is enabled
  const [verifiedName, setVerifiedName] = useState("");
  const [errors, setErrors] = useState(false);

  const bankdata = {
    name: "",
    bankName: "",
    branch: "",
    ifsc: "",
    accountNumber: "",
  };

  const handleClose = () => {
    setFailedtoverify(false);
    setSuccesstoverify(false);
    setAddbenesuccess(false);
    setFailedtoaddbene(false);
    setAccPresentPopup(false);
    setShowSuccessPayout(false);
    setShowFailedPayout(false);
    setInsufficiantB(false);
    setDeleteBeneSuccess(false);
    setDeleteBeneFail(false);
  };

  const navigate = useNavigate();

  useEffect(() => {
    getBankDetails(setBankDetails, setStatusMessage);
    fetchTC();
  }, []);

  const validationSchema = Yup.object({
    // name: Yup.string().required("Name is required"),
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
  };

  const handleCancel = (resetForm) => {
    resetForm();
    setName("");
    setIfscCode("");
    setVerificationSuccess(false);
    setIsTCChecked(false);
  };

  const handlePay = async (values) => {
    setPendingSubmission(values); // Store form values for later submission
    try {
      // Determine which modal to open based on MPIN status
      if (sessionStorage.getItem("isTxnMpinSet") === "False") {
        setOpenSetPasswordModal(true); // Open SetPassword modal if MPIN is not set
      } else {
        setIpinModalOpen(true); // Open IPIN modal if MPIN is set
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Failed to process request");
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
          setShowSuccessPayout(true);
          // Clear fields after successful payment
          values.amount = "";
          setName("");
          setIfscCode("");
          setVerificationSuccess(false);
          setIsTCChecked(false);
        } else if (response.data.message === "Pending") {
          Swal.fire({
            title: "Transaction Processing",
            text: "Your Transaction is under processing.. Please check your updated status in reports",
            icon: "info",
          });
        } else if (response.data.message === "Failed") {
          setShowFailedPayout(true);
        } else {
          Swal.fire({
            title: "Transaction onHold..!!",
            text: "Can't Process Your Request.. Please Try Again After Sometime..",
            icon: "question",
            timer: 2000,
          });
        }
      } else if (response.status === 402) {
        setInsufficiantB(true);
      } else {
        setShowFailedPayout(true);
      }
    } catch (error) {
      console.error("Error during payout:", error);
      toast.error("Error during payout");
      setShowFailedPayout(true);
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
        getBankDetails(setBankDetails, setStatusMessage);
        resetForm();
        setName("");
        setIfscCode("");
        setVerificationSuccess(false);
        setIsTCChecked(false);
      },
      setAddbenesuccess,
      setFailedtoaddbene,
      setAccPresentPopup,
      setErrorMessage
    );
  };

  const handleDeleteBeneficiary = async (accountNo) => {
    try {
      const token = sessionStorage.getItem("jwtToken"); // Ensure you have the JWT token stored in local storage
      const response = await axios.delete(
        "https://testapi.ipaisa.co.in/myapp/auth/deleteBeneficiary",
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          data: {
            accountNo: accountNo,
          },
        }
      );

      // Check if the response indicates success
      if (response.status === 200 && response.data.statusCodeValue === 200) {
        setDeleteBeneSuccess(true);
        toast.success(response.data.body.message); // Display success message
        // Optionally, refresh the bank details or update the UI accordingly
        getBankDetails(setBankDetails, setStatusMessage); // Refresh the list if necessary
      }
    } catch (error) {
      console.error(
        "Error deleting beneficiary:",
        error.response ? error.response.data : error.message
      );
      setDeleteBeneFail(true);
      toast.error(
        "Error deleting beneficiary: " +
          (error.response ? error.response.data.body.message : error.message)
      );
    }
  };

  const handleVerifyBank = async (accountNumber, ifsc) => {
    // Verification logic is now unused, kept for future reference
    /*
    setLoadingVerify(true);
    try {
      const response = await verifyBankDetails(accountNumber, ifsc);
      console.log(response);
      if (response?.body?.body?.status === "Transaction Successful") {
        const userName = response.body.body.UserName || ""; // Handle missing UserName

        setName(userName); // Set name state instead of setFieldValue

        setBankDetails((prevDetails) =>
          (Array.isArray(prevDetails) ? prevDetails : []).map((bank) =>
            bank.accountNumber === accountNumber
              ? { ...bank, name: userName }
              : bank
          )
        );

        setVerificationSuccess(true);
        toast.success("Verification Successful");
      } else if (response?.body?.body?.status === "Invalid IFSC") {
        console.log("Invalid IFSC. Please enter IFSC manually.");
        toast.error("Invalid IFSC. Please enter IFSC manually.");
        setNameEditable(true); // Enable the input field if IFSC is invalid
        setVerificationSuccess(false);
        setVerificationSuccess(true); // Allow form submission even after invalid IFSC
        // setSubmitting(false); // Set submitting to false, allowing the form to be interactive again
      } else {
        toast.error("Verification Failed: " + response.body.body.status);
        setVerificationSuccess(false);
      }
    } catch (error) {
      toast.error("Error verifying bank details");
      setVerificationSuccess(false);
    } finally {
      setLoadingVerify(false);
    }
    */
  };

  const [filteredBankDetails, setFilteredBankDetails] =
    React.useState(bankDetails);
  useEffect(() => {
    const fetchAllRecords = async () => {
      if (!searchQuery.trim()) {
        setStatusMessage("Fetching all records...");
        try {
          await getBankDetails(setBankDetails, setStatusMessage); // Fetch all records
          setFilteredBankDetails(bankDetails); // Update the filtered list
          setStatusMessage(""); // Clear status message
        } catch (error) {
          console.error("Error fetching all records:", error);
          setStatusMessage("Error fetching all records. Please try again.");
        }
      }
    };

    fetchAllRecords();
  }, [searchQuery, getBankDetails, setBankDetails, setFilteredBankDetails]);

  const handleSearch = async () => {
    if (searchQuery.trim()) {
      setStatusMessage(`Searching for: ${searchQuery}...`);
      const token = sessionStorage.getItem("jwtToken");
      try {
        const response = await fetch(
          `https://testapi.ipaisa.co.in/myapp/auth/searchInBenificiary?searchBy=${encodeURIComponent(searchQuery)}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch search results");
        }

        const result = await response.json();
        const searchResults = result.body?.data || [];
        setFilteredBankDetails(searchResults);
        console.log(searchResults, "search results");
        setStatusMessage("");
      } catch (error) {
        console.error("Error fetching search results:", error);
        setStatusMessage("Error fetching search results. Please try again.");
      }
    }
  };

  // Sync `filteredBankDetails` with `bankDetails`
  React.useEffect(() => {
    setFilteredBankDetails(bankDetails);
  }, [bankDetails]);

  // Update `filteredBankDetails` whenever `bankDetails` changes
  React.useEffect(() => {
    setFilteredBankDetails(bankDetails);
  }, [bankDetails]);

  const dispatch = useDispatch();

  useEffect(() => {
    if (showSuccessPayout) {
      // Trigger success popup
      toast.success("Payout was successful!"); // This will show a success toast notification
    }
    if (insufficiantB) {
      // Trigger insufficient balance popup
      toast.error("Insufficient balance for the payout."); // This will show an error for insufficient balance
    }
    if (showFailedPayout) {
      // Trigger failed payout popup
      toast.error("Failed Payout"); // This will show a generic error message
    }
  }, [showSuccessPayout, insufficiantB, showFailedPayout]);

  const lineHeight = "56px";
  const lineHeight2 = "50px";

  const renderForm = (
    values,
    handleChange,
    setFieldValue,
    handleBlur,
    isSubmitting,
    resetForm
  ) => (
    <Paper
      style={{
        boxShadow: "none",
        padding: "2rem",
        borderRadius: "8px",
      }}
    >
      <Form>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              variant="outlined"
              id="name"
              name="name"
              label="Name"
              value={name} // Use name state for value
              onChange={(e) => setName(e.target.value)} // Handle manual name entry
              // disabled={!nameEditable} // Enable input field if nameEditable is true
              // Name field is now always enabled for typing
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
              setIfscCode={setIfscCode} // Passing setIfscCode to get the IFSC code
              setIsIfscManual={setIsIfscManual} // Passing boolean flag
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
              value={ifscCode} // Bind IFSC state here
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
          <Grid
            item
            xs={12}
            sm={6}
            sx={{ marginTop: { xs: "0%", md: "1.5%" } }}
          >
            {/*
            <Button
              sx={{
                border: "1.5px solid #0288D1",
                color: "#0288D1",
                fontWeight: "bold",
                textTransform: "none",
                fontSize: "16px",
                width: { xs: "100%", md: "25%" },
                height: lineHeight,
                borderRadius: "9px",
              }}
              onClick={() => handleVerifyBank(values.accountNumber, ifscCode)}
              disabled={loadingVerify} // Disable button when loading
            >
              {loadingVerify ? <CircularProgress size={24} /> : "Verify Bank"}
            </Button>
            */}
            {/* Verify Bank button is commented out for direct beneficiary addition */}
          </Grid>
          <Grid item xs={12} sm={6}>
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
          </Grid>
          <Grid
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
                handleChange(e); // Keep Formik's handleChange

                // Set error directly in Formik's errors object
                if (enteredAmount > 105000) {
                  setErrors({
                    ...errors,
                    amount: "Amount exceeds the maximum limit (Max: ₹105,000)",
                  });
                } else {
                  setErrors({ ...errors, amount: "" }); // Clear error when within limit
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
              } // Disable on invalid input
            >
              {loadingPay ? (
                <CircularProgress sx={{ color: "white" }} size={24} />
              ) : (
                "Pay"
              )}
            </Button>
          </Grid>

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
              >
                {isSubmitting ? "Add" : "Add"}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Form>
    </Paper>
  );

  return (
    <Box style={{ padding: "2rem", marginTop: "calc(3% + 56px)" }}>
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
          style={{ fontFamily: "sans-serif", fontSize: "14px" }}
        >
          Balance
        </Typography>
        <PartnerArrowIcon />
        <Typography
          color="textSecondary"
          style={{ fontFamily: "sans-serif", fontSize: "14px" }}
        >
          Add Beneficiary
        </Typography>
      </Grid>
      <Grid style={{ marginTop: "1%" }}>
        <Typography
          style={{
            fontWeight: "bold",
            fontFamily: "sans-serif",
            fontSize: "19px",
            color: "#343C6A",
          }}
        >
          Add Beneficiary
        </Typography>
      </Grid>

      <Grid spacing={2} style={{ marginTop: "3%" }}>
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
          }) =>
            renderForm(
              values,
              handleChange,
              handleBlur,
              isSubmitting,
              setFieldValue,
              resetForm
            )
          }
        </Formik>

        <Grid
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "3%",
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
              History
            </Typography>
          </Grid>

          <Grid
            style={{
              display: "flex",
              backgroundColor: "rgba(255, 255, 255, 0.1)",
              maxWidth: "60%",
              borderRadius: 10,
              border: "1px solid rgba(0, 0, 0, 0.3)",
            }}
          >
            <IconButton onClick={handleSearch}>
              <SearchIcon style={{ color: "rgba(0, 0, 0, 0.5)" }} />
            </IconButton>
            <InputBase
              style={{ color: "rgba(0, 0, 0, 3)" }}
              placeholder="Search"
              sx={{ width: "100%" }}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </Grid>
        </Grid>

        <Grid style={{ marginTop: "2%" }}>
          <TableContainer
            component={Paper}
            sx={{
              maxWidth: "100%",
              overflowX: "auto",
              borderRadius: "12px 12px 0px 0px",
              boxShadow: "none",
            }}
          >
            <Table>
              <TableHead style={{ backgroundColor: "#027BFE" }}>
                <TableRow>
                  <TableCell sx={{ color: "#FFFFFF", textAlign: "center" }}>
                    Sr.No
                  </TableCell>
                  <TableCell sx={{ color: "#FFFFFF", textAlign: "start" }}>
                    Name
                  </TableCell>
                  <TableCell sx={{ color: "#FFFFFF", textAlign: "start" }}>
                    Bank Name
                  </TableCell>
                  <TableCell sx={{ color: "#FFFFFF", textAlign: "start" }}>
                    Branch
                  </TableCell>
                  <TableCell sx={{ color: "#FFFFFF", textAlign: "start" }}>
                    IFSC
                  </TableCell>
                  <TableCell sx={{ color: "#FFFFFF", textAlign: "start" }}>
                    Account Number
                  </TableCell>
                  <TableCell sx={{ color: "#FFFFFF", textAlign: "start" }}>
                    Delete
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredBankDetails.length > 0 ? (
                  filteredBankDetails.map((bank, index) => (
                    <TableRow
                      key={bank.id}
                      className={`${classes.tableRow} ${index % 2 === 0 ? classes.oddRow : classes.evenRow}`}
                    >
                      <TableCell sx={{ textAlign: "center" }}>
                        {index + 1}
                      </TableCell>
                      <TableCell sx={{ textAlign: "start" }}>
                        {bank.name || "N/A"}
                      </TableCell>
                      <TableCell sx={{ textAlign: "start" }}>
                        {bank.bankName}
                      </TableCell>
                      <TableCell sx={{ textAlign: "start" }}>
                        {bank.branch}
                      </TableCell>
                      <TableCell sx={{ textAlign: "start" }}>
                        {bank.ifsc}
                      </TableCell>
                      <TableCell sx={{ textAlign: "start" }}>
                        {bank.accountNumber}
                      </TableCell>
                      <TableCell sx={{ textAlign: "start" }}>
                        <IconButton
                          onClick={() =>
                            handleDeleteBeneficiary(bank.accountNumber)
                          }
                        >
                          <Delete />
                        </IconButton>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={9} align="center">
                      {statusMessage ? (
                        <Typography>{statusMessage}</Typography>
                      ) : (
                        "No records found"
                      )}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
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

      {sessionStorage.getItem("isTxnMpinSet") === "False" ? (
        <SetPasswordModal
          open={openSetPasswordModal}
          onClose={handleCloseModal}
          onMpinValid={handleIpinValid}
        />
      ) : (
        <IpinModal
          open={isIpinModalOpen}
          onClose={handleCloseModal}
          onMpinValid={handleIpinValid}
        />
      )}

      {successtoverify && <Successtoverify handleClose={handleClose} />}
      {failedtoverify && <Failedtoverify handleClose={handleClose} />}
      {addbenesuccess && <AddBeneSuccessPop handleClose={handleClose} />}
      {failedtoaddbene && <Failedtoaddbene handleClose={handleClose} />}
      {accPresentPopup && <AccPresentPopup handleClose={handleClose} errorMessage={errorMessage} />}
      {showSuccessPayout && <PayoutPopup handleClose={handleClose} />}
      {showFailedPayout && <PayoutFailedPopup handleClose={handleClose} />}
      {insufficiantB && <InsufficiantB handleClose={handleClose} />}
      {deleteBeneSuccess && <DeleteBeneficiarySucc handleClose={handleClose} />}
      {deleteBeneFail && <DeleteBeneficiaryFail handleClose={handleClose} />}
    </Box>
  );
};

export default NewAddBeneficiary;
