import React, { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  InputBase,
  IconButton,
} from "@mui/material";
import DownloadIcon1 from "@mui/icons-material/Download";
import { Grid } from "@material-ui/core";
import HiePayInInvoice from "./HiePayInInvoice";
import "jspdf-autotable";
import html2pdf from "html2pdf.js";
import HiePayoutInvoice from "./HiePayoutInvoice";
import { makeStyles } from "@mui/styles";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SearchIcon from "@mui/icons-material/Search";
import HieFTRInvoice from "./HieFTRInvoice";
import HieBeneficiaryInvoice from "./HieBeneficiaryInvoice"; // You'll need to create this component

const useStyles = makeStyles(() => ({
  evenRow: {
    backgroundColor: "#D0EFFF",
  },
  oddRow: {
    backgroundColor: "#FFFFFF",
  },
}));

const TransactionTable = ({
  transactionType,
  userRecords,
  page,
  rowsPerPage,
  selectedUserId,
  transactionTypee,
  searchParams
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [payInData, setPayInData] = useState([]);
  const [payOutData, setPayOutData] = useState([]);
  const [ftrData, setFtrData] = useState([]);
  const [beneficiaryData, setBeneficiaryData] = useState([]);
  const [masterTransactionsData, setMasterTransactionsData] = useState([]);
  const classes = useStyles();

  // Derived data for the table
  const tableData = searchQuery.trim()
    ? transactionType === "Pay-In"
      ? payInData 
      : transactionType === "FTR"
        ? ftrData
        : transactionType === "Beneficiary"
          ? beneficiaryData
          : transactionType === "Master Transactions"
            ? masterTransactionsData
            : payOutData
    : userRecords;

  // Search handler
  const handleSearchIcon = async () => {
    if (!searchQuery.trim()) {
      toast.warning("Search query is empty!");
      return;
    }

    setLoading(true);
    const jwtToken = sessionStorage.getItem("jwtToken");
    const params = {
      fromDate: searchParams.fromDate,
      toDate: searchParams.toDate,
      searchBy: searchQuery,
      userId: selectedUserId,
      page: 0,
      size: 100,
    };

    try {
      let apiUrl = "";
      if (transactionType === "Pay-In") {
        apiUrl = "https://testapi.ipaisa.co.in/myapp/admin/getAllPyInTxnsByUserId";
      } else if (transactionType === "Pay-Out") {
        apiUrl = "https://testapi.ipaisa.co.in/myapp/admin/getAllPayoutTxnsByUserId";
      } else if (transactionType === "FTR") {
        apiUrl = "https://testapi.ipaisa.co.in/myapp/admin/hierarchyFtrReport";
        params.transactionType = transactionTypee;
      } else if (transactionType === "Beneficiary") {
        apiUrl = "https://testapi.ipaisa.co.in/myapp/admin/getAllHierarchyBeneficiaryTxn";
      } else if (transactionType === "Master Transactions") {
        apiUrl = "https://testapi.ipaisa.co.in/myapp/admin/getAllMasterTransactions";
      } 

      const response = await axios.get(apiUrl, {
        headers: { Authorization: `Bearer ${jwtToken}` },
        params: params
      });

      if (response.data.statusCodeValue === 200) {
        if (transactionType === "Pay-In") {
          setPayInData(response.data?.body?.data || []);
        } else if (transactionType === "FTR") {
          setFtrData(response.data?.body?.data || []);
        } else if (transactionType === "Pay-Out") {
          setPayOutData(response.data?.body?.data?.transaction || []);
        } else if (transactionType === "Beneficiary") {
          setBeneficiaryData(response.data?.body?.data || []);
        } else if (transactionType === "Master Transactions") {
          setMasterTransactionsData(response.data?.body?.data || []);
        }
      } else if (response.data.statusCodeValue === 204) {
        const emptyData = [];
        if (transactionType === "Pay-In") setPayInData(emptyData);
        else if (transactionType === "FTR") setFtrData(emptyData);
        else if (transactionType === "Pay-Out") setPayOutData(emptyData);
        else if (transactionType === "Beneficiary") setBeneficiaryData(emptyData);
        else if (transactionType === "Master Transactions") setMasterTransactionsData(emptyData);
        toast.info("No Data Found With Search Parameter");
      } else {
        const emptyData = [];
        if (transactionType === "Pay-In") setPayInData(emptyData);
        else if (transactionType === "FTR") setFtrData(emptyData);
        else if (transactionType === "Pay-Out") setPayOutData(emptyData);
        else if (transactionType === "Beneficiary") setBeneficiaryData(emptyData);
        else if (transactionType === "Master Transactions") setMasterTransactionsData(emptyData);
        toast.info("Something Went Wrong");
      }
    } catch (error) {
      console.error("Error fetching search results:", error);
      toast.error("Failed to fetch search results. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Beneficiary Invoice
  const handleDownloadBeneficiaryInvoice = async (data) => {
    const receiptElement = document.getElementById(`receipt-${data.userid}`);

    if (!receiptElement) {
      console.error("Receipt element not found:", `receipt-${data.userid}`);
      return;
    }

    const opt = {
      margin: [0.5, 0.5, 0.5, 0.5],
      filename: `Beneficiary Receipt-${data.userid}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: {
        unit: "in",
        orientation: "landscape",
        format: "a4",
        margin: 0.5,
      },
    };

    try {
      await html2pdf().from(receiptElement).set(opt).save();
    } catch (error) {
      console.error("Error generating PDF: ", error);
    }
  };

  // Payin Invoice
  const handleDownloadPayinInvoice = async (data) => {
    const receiptElement = document.getElementById(`receipt-${data.txnid}`);

    if (!receiptElement) {
      console.error("Receipt element not found:", `receipt-${data.txnid}`);
      return;
    }

    const opt = {
      margin: [0.5, 0.5, 0.5, 0.5], // top, left, bottom, right in inches
      filename: `Hierarchy Payin Receipt-${data.txnid}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: {
        unit: "in",
        orientation: "landscape",
        format: "a4",
        margin: 0.5,
      },
    };

    try {
      await html2pdf().from(receiptElement).set(opt).save();
    } catch (error) {
      console.error("Error generating PDF: ", error);
    }
  };

  // Payout Invoice
  const handleDownloadPayoutInvoice = async (data) => {
    const receiptElement = document.getElementById(
      `receipt-${data.externalRef}`
    );

    if (!receiptElement) {
      console.error(
        "Receipt element not found:",
        `receipt-${data.externalRef}`
      );
      return;
    }

    const opt = {
      margin: [0.5, 0.5, 0.5, 0.5], // top, left, bottom, right in inches
      filename: `Hierarchy  Receipt-${data.externalRef}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: {
        unit: "in",
        orientation: "landscape",
        format: "a4",
        margin: 0.5,
      },
    };

    try {
      await html2pdf().from(receiptElement).set(opt).save();
    } catch (error) {
      console.error("Error generating PDF: ", error);
    }
  };

  // FTR Invoice
  const handleDownloadFTRInvoice = async (data) => {
    const receiptElement = document.getElementById(
      `receipt-${data.transactionId}`
    );

    if (!receiptElement) {
      console.error(
        "Receipt element not found:",
        `receipt-${data.transactionId}`
      );
      return;
    }

    const opt = {
      margin: [0.5, 0.5, 0.5, 0.5], // top, left, bottom, right in inches
      filename: `FTR Receipt-${data.transactionId}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: {
        unit: "in",
        orientation: "landscape",
        format: "a4",
        margin: 0.5,
      },
    };

    try {
      await html2pdf().from(receiptElement).set(opt).save();
    } catch (error) {
      console.error("Error generating PDF: ", error);
    }
  };

  // Master Transaction Invoice
  const handleDownloadMasterTransactionInvoice = async (data) => {
    const receiptElement = document.getElementById(
      `receipt-${data.transactionId}`
    );

    if (!receiptElement) {
      console.error(
        "Receipt element not found:",
        `receipt-${data.transactionId}`
      );
      return;
    }

    const opt = {
      margin: [0.5, 0.5, 0.5, 0.5], // top, left, bottom, right in inches
      filename: `FTR Receipt-${data.transactionId}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: {
        unit: "in",
        orientation: "landscape",
        format: "a4",
        margin: 0.5,
      },
    };

    try {
      await html2pdf().from(receiptElement).set(opt).save();
    } catch (error) {
      console.error("Error generating PDF: ", error);
    }
  };

  const getStatusColor = (status) => {
    if (!status) return "inherit";
    switch (status.toLowerCase()) {
      case "success":
      case "transaction successful":
        return "green";
      case "pending":
        return "orange";
      case "failure":
      case "failed":
        return "red";
      case "refund":
        return "darkgoldenrod";
      default:
        return "inherit";
    }
  };
  const getTypeColor = (type) => {
    if (!type) return "inherit";
    switch (type) {
      case "DEBIT":
        return "red";
      case "CREDIT":
        return "green";
      default:
        return "black";
    }
  };

  const getStatusText = (status) => {
    if (!status) return "N/A";
    switch (status.toLowerCase()) {
      case "success":
      case "transaction successful":
        return "Successful";
      case "pending":
        return "Pending";
      case "failure":
      case "failed":
        return "Failed";
      case "refund":
        return "Refund";
      default:
        return status;
    }
  };

  const handleSearchInput = (event) => {
    setSearchQuery(event.target.value);
  };

  useEffect(() => {
    if (searchQuery.trim() === "") {
      // Reset search data when query is empty
      if (transactionType === "Pay-In") setPayInData([]);
      else if (transactionType === "FTR") setFtrData([]);
      else if (transactionType === "Pay-Out") setPayOutData([]);
      else if (transactionType === "Beneficiary") setBeneficiaryData([]);
      else if (transactionType === "Master Transactions") setMasterTransactionsData([]);
    }
  }, [searchQuery, transactionType]);

  return (
    <>
      <ToastContainer />
      <Grid style={{ marginTop: "3%" }}>
        {/* Search Field */}
        <Grid style={{ marginTop: "3%" }}>
          <Box
            sx={{
              display: "flex",
              flex: 1,
              maxWidth: { xs: "100%", sm: "20%" },
              borderRadius: "10px",
              border: "1px solid rgba(0, 0, 0, 0.3)",
              padding: "0.5rem",
            }}
          >
            <InputBase
              fullWidth
              placeholder="Search"
              value={searchQuery}
              onChange={handleSearchInput}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearchIcon();
              }}
            />
            <IconButton color="primary" onClick={handleSearchIcon}>
              <SearchIcon />
            </IconButton>
          </Box>
        </Grid>
        <TableContainer
          component={Paper}
          sx={{
            marginTop: "2%",
            boxShadow: "none",
            borderRadius: "12px 12px 0px 0px",
          }}
        >
          <Table>
            <TableHead style={{ backgroundColor: "#027BFE", color: "white" }}>
              <TableRow>
                <TableCell style={{ color: "white" }} align="start">
                  Sr. No
                </TableCell>
                
                {transactionType === "Pay-In" && (
                  <>
                    <TableCell style={{ color: "white" }} align="start">Transaction ID</TableCell>
                    <TableCell style={{ color: "white" }} align="start">User ID</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Phone</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Mode</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Date</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Status</TableCell>
                    <TableCell style={{ color: "white" }} align="start">PayIn Amount</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Amount</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Settlement</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Invoice</TableCell>
                  </>
                )}
                
                {transactionType === "Pay-Out" && (
                  <>
                    <TableCell style={{ color: "white" }} align="start">External Ref</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Payee Account</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Payee Name</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Date</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Order ID</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Txn Charges</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Wallet Opening Balance</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Amount</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Wallet Closing Balance</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Remark</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Refund ID</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Status</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Transfer Mode</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Invoice</TableCell>
                  </>
                )}
                
                {transactionType === "FTR" && (
                  <>
                    <TableCell style={{ color: "white" }} align="start">Txn. ID</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Sender ID</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Sender Name</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Receiver ID</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Receiver Name</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Date</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Transfer Mode</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Transfer Amount</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Remarks</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Invoice</TableCell>
                  </>
                )}
                
                {transactionType === "Beneficiary" && (
                  <>
                    <TableCell style={{ color: "white" }} align="start">Account No</TableCell>
                    <TableCell style={{ color: "white" }} align="start">User ID</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Date</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Opening Balance</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Charges</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Closing Balance</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Status</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Invoice</TableCell>
                  </>
                )}

                {transactionType === "Master Transactions" && (
                  <>
                    <TableCell style={{ color: "white" }} align="start">Transaction ID</TableCell>
                    <TableCell style={{ color: "white" }} align="start">User ID</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Counterparty</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Txn. Service</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Type</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Date</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Amount</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Bal After Txn.</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Narration</TableCell>
                    <TableCell style={{ color: "white" }} align="start">Status</TableCell>
                    {/* <TableCell style={{ color: "white" }} align="start">Invoicee</TableCell> */}
                  </>
                )}
              </TableRow>
            </TableHead>
            
            <TableBody>
              {tableData.length > 0 ? (
                tableData.map((record, index) => (
                  <TableRow
                    key={index}
                    className={index % 2 === 0 ? classes.oddRow : classes.evenRow}
                  >
                    <TableCell>{page * rowsPerPage + index + 1}</TableCell>
                    
                    {/* Pay-In Table Cells */}
                    {transactionType === "Pay-In" && (
                      <>
                        <TableCell>{record.txnid || "N/A"}</TableCell>
                        <TableCell>{record.userId || "N/A"}</TableCell>
                        <TableCell>{record.phone || "N/A"}</TableCell>
                        <TableCell>{record.mode || "N/A"}</TableCell>
                        <TableCell>
                          {new Date(record.addedon || "").toLocaleString()}
                        </TableCell>
                        <TableCell style={{
                          color: getStatusColor(record.status),
                          fontWeight: "bold",
                          textTransform: "capitalize",
                        }}>
                          {getStatusText(record.status)}
                        </TableCell>
                        <TableCell>
                          {Number(record.netAmountDebit || 0).toFixed(2)}
                        </TableCell>
                        <TableCell>
                          {Number(record.amount || 0).toFixed(2)}
                        </TableCell>
                        <TableCell>{record.settlement || "N/A"}</TableCell>
                        <TableCell align="center">
                          <DownloadIcon1
                            onClick={() => handleDownloadPayinInvoice(record)}
                            style={{ cursor: "pointer" }}
                          />
                        </TableCell>
                        <Grid style={{ position: "absolute", left: "-9999px", top: "0px" }}>
                          <Grid id={`receipt-${record.txnid}`}>
                            <HiePayInInvoice data={record} />
                          </Grid>
                        </Grid>
                      </>
                    )}
                    
                    {/* Pay-Out Table Cells */}
                    {transactionType === "Pay-Out" && (
                      <>
                        <TableCell>{record.externalRef || "N/A"}</TableCell>
                        <TableCell>{record.payeeAccount || "N/A"}</TableCell>
                        <TableCell>{record.payeeName || "N/A"}</TableCell>
                        <TableCell>
                          {new Date(record.timestamp || "").toLocaleString()}
                        </TableCell>
                        <TableCell>{record.orderid || "N/A"}</TableCell>
                        <TableCell>{Number(record.txnCharges).toFixed(2)}</TableCell>
                        <TableCell>
                          {Number(record.walletOpeningBalance || 0).toFixed(2)}
                        </TableCell>
                        <TableCell>
                          {Number(record.txnValue || 0).toFixed(2)}
                        </TableCell>
                        <TableCell>
                          {Number(record.walletClosingBalance || 0).toFixed(2)}
                        </TableCell>
                        <TableCell>{record.remark || "N/A"}</TableCell>
                        <TableCell>{record.refundRefId || "N/A"}</TableCell>
                        <TableCell style={{
                          color: getStatusColor(record.status),
                          fontWeight: "bold",
                          textTransform: "capitalize",
                        }}>
                          {getStatusText(record.status)}
                        </TableCell>
                        <TableCell>{record.transfer_mode || "N/A"}</TableCell>
                        <TableCell align="center">
                          <DownloadIcon1
                            onClick={() => handleDownloadPayoutInvoice(record)}
                            style={{ cursor: "pointer" }}
                          />
                        </TableCell>
                        <Grid style={{ position: "absolute", left: "-9999px", top: "0px" }}>
                          <Grid id={`receipt-${record.externalRef}`}>
                            <HiePayoutInvoice data={record} />
                          </Grid>
                        </Grid>
                      </>
                    )}
                    
                    {/* FTR Table Cells */}
                    {transactionType === "FTR" && (
                      <>
                        <TableCell>{record.transactionId || "N/A"}</TableCell>
                        <TableCell>{record.sender || "N/A"}</TableCell>
                        <TableCell>{record.senderUserName || "N/A"}</TableCell>
                        <TableCell>{record.reciver || "N/A"}</TableCell>
                        <TableCell>{record.receiverUserName || "N/A"}</TableCell>
                        <TableCell>
                          {new Date(record.date || "").toLocaleString()}
                        </TableCell>
                        <TableCell>{record.transactionType || "N/A"}</TableCell>
                        <TableCell>
                          {Number(record.amount || 0).toFixed(2)}
                        </TableCell>
                        <TableCell>{record.remark || "N/A"}</TableCell>
                        <TableCell align="center">
                          <DownloadIcon1
                            onClick={() => handleDownloadFTRInvoice(record)}
                            style={{ cursor: "pointer" }}
                          />
                        </TableCell>
                        <Grid style={{ position: "absolute", left: "-9999px", top: "0px" }}>
                          <Grid id={`receipt-${record.transactionId}`}>
                            <HieFTRInvoice data={record} />
                          </Grid>
                        </Grid>
                      </>
                    )}
                    
                    {/* Beneficiary Table Cells */}
                    {transactionType === "Beneficiary" && (
                      <>
                        <TableCell>{record.accountNo || "N/A"}</TableCell>
                        <TableCell>{record.userid || "N/A"}</TableCell>
                        <TableCell>
                          {new Date(record.createdAt || "").toLocaleString()}
                        </TableCell>
                        <TableCell>
                          {Number(record.wOpeningBalance || 0).toFixed(2)}
                        </TableCell>
                        <TableCell>
                          {Number(record.charges || 0).toFixed(2)}
                        </TableCell>
                        <TableCell>
                          {Number(record.wClosingBalance || 0).toFixed(2)}
                        </TableCell>
                        <TableCell style={{
                            color: getStatusColor(record.status),
                            fontWeight: "bold",
                            textTransform: "capitalize",
                          }}>
                            {getStatusText(record.status)}
                        </TableCell>
                        <TableCell align="center">
                          <DownloadIcon1
                            onClick={() => handleDownloadBeneficiaryInvoice(record)}
                            style={{ cursor: "pointer" }}
                          />
                        </TableCell>
                        <Grid style={{ position: "absolute", left: "-9999px", top: "0px" }}>
                          <Grid id={`receipt-${record.userid}`}>
                            <HieBeneficiaryInvoice data={record} />
                          </Grid>
                        </Grid>
                      </>
                    )}

                    {/* Master Transactions Table Cells */}
                    {transactionType === "Master Transactions" && (
                      <>
                        <TableCell>{record.transactionId || "N/A"}</TableCell>
                        <TableCell>{record.userId || "N/A"}</TableCell>
                        <TableCell>{record.counterparty.name  || "N/A"}</TableCell>
                        <TableCell>{record.transactionService  || "N/A"}</TableCell>
                        <TableCell style={{
                          color: getTypeColor(record.type),
                        }}
                        >{record.type || "N/A"}</TableCell>
                        <TableCell>
                          {new Date(record?.dateTime || "").toLocaleString()}
                        </TableCell>
                        <TableCell>{Number(record.amount || 0).toFixed(2)}</TableCell>
                        <TableCell>{Number(record.balanceAfterTxn || 0).toFixed(2)}</TableCell>
                        <TableCell>{record.narration}</TableCell>
                        <TableCell style={{
                          color: getStatusColor(record.status),
                          fontWeight: "bold",
                          textTransform: "capitalize",
                        }}>
                          {getStatusText(record.status)}
                        </TableCell>
                        {/* <TableCell align="center">
                          <DownloadIcon1
                            onClick={() => handleDownloadMasterTransactionInvoice(record)}
                            style={{ cursor: "pointer" }}
                          />
                        </TableCell> */}
                        <Grid style={{ position: "absolute", left: "-9999px", top: "0px" }}>
                          <Grid id={`receipt-${record.transactionId}`}>
                            {/* You need to create a MasterTransactionInvoice component */}
                            {/* <MasterTransactionInvoice data={record} /> */}
                          </Grid>
                        </Grid>
                      </>
                    )}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={
                    transactionType === "Pay-In" ? 11 : 
                    transactionType === "Pay-Out" ? 14 : 
                    transactionType === "FTR" ? 10 : 
                    transactionType === "Beneficiary" ? 9 :
                    transactionType === "Master Transactions" ? 9 : 1
                  } align="center">
                    No Records Found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>
    </>
  );
};

export default TransactionTable;