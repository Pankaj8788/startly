import React, { useEffect, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Grid,
  IconButton,
  InputBase,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { Search, RefreshCw } from "lucide-react";
import { saveAs } from "file-saver";
import jsPDF from "jspdf";
import "jspdf-autotable";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import * as XLSX from "xlsx";

const useStyles = {
  evenRow: {
    backgroundColor: "#C1E0FB",
  },
  oddRow: {
    backgroundColor: "#FFFFFF",
  },
  StaticQRText: {
    color: "#027BFE",
  },
};

const TotalStaticQRReport = () => {
  const [data, setData] = useState([]);
  const [TotalStaticQR, setTotalStaticQR] = useState(0);
  const [totalTransactions, setTotalTransactions] = useState(0);
  const [todayTransacted, setTodayTransacted] = useState(0);
  const [pendingAmount, setPendingAmount] = useState(0);
  const [failedAmount, setFailedAmount] = useState(0);
  const [refundAmount, setRefundAmount] = useState(0);
  const [tableData, setTableData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [searchTransactionId, setSearchTransactionId] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [hasMore, setHasMore] = useState(true);
  const [noContent, setNoContent] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [totalRecords, setTotalRecords] = useState(0);
  const [isDownloadingCSV, setIsDownloadingCSV] = useState(false);
  const [isDownloadingPDF, setIsDownloadingPDF] = useState(false);

  const handleSearch = () => {
    setPage(0);
    if (!searchQuery.trim()) {
      fetchCompleteData(0, fromDate, toDate, "", 10);
    } else {
      // When searching, don't send fromDate and toDate
      fetchCompleteData(0, "", "", searchQuery, rowsPerPage);
    }
  };

  const handleSearchInput = (event) => {
    const updatedSearchQuery = event.target.value;
    setSearchQuery(updatedSearchQuery);

    if (updatedSearchQuery.length === 0) {
      fetchCompleteData(0, "", "", "", rowsPerPage);
    }
  };

  const handleSearchKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleSearch();
    }
  };

  const fetchCompleteData = async (
    page,
    fromDate,
    toDate,
    searchQuery,
    rowsPerPage,
    isExport = false
  ) => {
    setLoading(true);
    const token = sessionStorage.getItem("jwtToken");
    let url = "https://testapi.ipaisa.co.in/myapp/auth/setu/getAllStaticQrTransactionReport?";

    if (searchQuery.trim()) {
      url += `searchBy=${searchQuery}&`;
    }
    if (fromDate) {
      url += `fromDate=${fromDate}&`;
    }
    if (toDate) {
      url += `toDate=${toDate}&`;
    }
    if (isExport) {
      url += `export=true&`;
    }
    url += `page=${page}&size=${isExport ? 1000 : rowsPerPage}`;

    try {
      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (
        response.data.statusCodeValue === 204 ||
        response.data.body.message === "NO_CONTENT"
      ) {
        setFilteredData([]);
        setTotalTransactions(0);
        setPendingAmount(0);
        setFailedAmount(0);
        setRefundAmount(0);
        return [];
      } else {
        const body = response.data.body;
        if (!isExport) {
          setFilteredData(body.data || []);
          setTotalTransactions(body.totalElements || 0);
          setTotalStaticQR(body.totalSuccessAmount || 0);
          setPendingAmount(0); // Not provided in current response
          setFailedAmount(body.totalFailedAmount || 0);
          setRefundAmount(0); // Not provided in current response
          const last7DaysData = getLast7DaysData(body.data || []);
          setData(last7DaysData);
        }
        return body.data || [];
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      if (!isExport) {
        setFilteredData([]);
        setTotalTransactions(0);
        setPendingAmount(0);
        setFailedAmount(0);
        setRefundAmount(0);
      }
      return [];
    } finally {
      setLoading(false);
    }
  };

  const fetchExportCompleteData = async (
    fromDate,
    toDate,
    searchQuery,
    isExport = false
  ) => {
    setLoading(true);
    const token = sessionStorage.getItem("jwtToken");
    let url = "https://testapi.ipaisa.co.in/myapp/auth/setu/exportAllStaticQrTransactionsReport?";

    if (searchQuery.trim()) {
      url += `searchBy=${searchQuery}&`;
    }
    if (fromDate) {
      url += `fromDate=${fromDate}&`;
    }
    if (toDate) {
      url += `toDate=${toDate}&`;
    }

    try {
      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (
        response.data.statusCodeValue === 204 ||
        response.data.body.message === "NO_CONTENT"
      ) {
        setFilteredData([]);
        setTotalTransactions(0);
        setPendingAmount(0);
        setFailedAmount(0);
        setRefundAmount(0);
        return [];
      } else {
        const body = response.data.body;
        if (!isExport) {
          setFilteredData(body.data || []);
          setTotalTransactions(body.totalElements || 0);
          setTotalStaticQR(body.totalSuccessAmount || 0);
          setPendingAmount(0);
          setFailedAmount(body.totalFailedAmount || 0);
          setRefundAmount(0);
          const last7DaysData = getLast7DaysData(body.data || []);
          setData(last7DaysData);
        }
        return body.data || [];
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      if (!isExport) {
        setFilteredData([]);
        setTotalTransactions(0);
        setPendingAmount(0);
        setFailedAmount(0);
        setRefundAmount(0);
      }
      return [];
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadCSV = async () => {
    setIsDownloadingCSV(true);
    try {
      const exportData = await fetchExportCompleteData(
        fromDate,
        toDate,
        searchQuery,
        true
      );

      if (!exportData || exportData.length === 0) {
        toast.info("No data available to download");
        return;
      }

      // Prepare data for Excel
      const excelData = exportData.map((row, index) => ({
        "Sr. No.": index + 1,
        "Transaction ID": row.transactionId,
        "Merchant Reference ID": row.merchantReferenceId,
        "User ID": row.userId,
        "QR ID": row.qrId,
        "Customer VPA": row.customerVpa,
        Date: formatDate(row.txnTimestamp),
        Amount: Number(row.amount),
        "Transaction Type": row.txnType,
        "Event Type": row.eventType,
        Status: row.status,
        "RRN": row.rrn,
        "Transaction Note": row.txnNote,
      }));

      // Create worksheet
      const ws = XLSX.utils.json_to_sheet(excelData);

      // Set column widths
      const wscols = [
        { wch: 6 }, // Sr. No.
        { wch: 25 }, // Transaction ID
        { wch: 25 }, // Merchant Reference ID
        { wch: 15 }, // User ID
        { wch: 25 }, // QR ID
        { wch: 20 }, // Customer VPA
        { wch: 20 }, // Date
        { wch: 12 }, // Amount
        { wch: 15 }, // Transaction Type
        { wch: 15 }, // Event Type
        { wch: 15 }, // Status
        { wch: 15 }, // RRN
        { wch: 30 }, // Transaction Note
      ];
      ws["!cols"] = wscols;

      // Create workbook
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Static QR Transactions");

      // Generate Excel file
      const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      const data = new Blob([excelBuffer], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      saveAs(
        data,
        `static-qr-transactions-${new Date().toISOString().split("T")[0]}.xlsx`
      );
    } catch (error) {
      console.error("Error downloading Excel:", error);
      toast.error("Failed to download Excel. Please try again.");
    } finally {
      setIsDownloadingCSV(false);
    }
  };

  const handleDownloadPDF = async () => {
    setIsDownloadingPDF(true);
    try {
      const exportData = await fetchExportCompleteData(
        fromDate,
        toDate,
        searchQuery,
        true
      );

      if (!exportData || exportData.length === 0) {
        toast.info("No data available to download");
        return;
      }

      const doc = new jsPDF("l", "mm", "a4");

      // Add header
      doc.setFontSize(20);
      doc.setTextColor(2, 123, 254); // Blue color
      doc.text("Ipaisa Static QR Transactions Report", 14, 20);

      // Add date range if available
      if (fromDate && toDate) {
        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);
        doc.text(`Date Range: ${fromDate} to ${toDate}`, 14, 30);
      }

      // Add generation timestamp
      doc.setFontSize(10);
      doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 40);

      // Add summary information
      doc.setFontSize(12);
      doc.text(`Total Transactions: ${totalTransactions}`, 14, 50);
      doc.text(`Total Amount: ₹${Number(TotalStaticQR).toFixed(2)}`, 14, 60);

      const tableColumn = [
        "#",
        "Transaction ID",
        "User ID",
        "QR ID",
        "Customer VPA",
        "Date",
        "Amount",
        "Type",
        "Status",
      ];

      const tableRows = exportData.map((row, index) => [
        index + 1,
        row.transactionId,
        row.userId,
        row.qrId,
        row.customerVpa,
        formatDate(row.txnTimestamp),
        `₹${Number(row.amount).toFixed(2)}`,
        row.txnType,
        row.status,
      ]);

      doc.autoTable({
        head: [tableColumn],
        body: tableRows,
        startY: 70,
        theme: "grid",
        styles: {
          fontSize: 8,
          cellPadding: 2,
          overflow: "linebreak",
        },
        headerStyles: {
          fillColor: [2, 123, 254],
          textColor: 255,
          fontStyle: "bold",
        },
        alternateRowStyles: { fillColor: [240, 240, 240] },
        columnStyles: {
          0: { cellWidth: 10 }, // Sr. No.
          1: { cellWidth: 35 }, // Transaction ID
          2: { cellWidth: 20 }, // User ID
          3: { cellWidth: 35 }, // QR ID
          4: { cellWidth: 25 }, // Customer VPA
          5: { cellWidth: 25 }, // Date
          6: { cellWidth: 15 }, // Amount
          7: { cellWidth: 15 }, // Type
          8: { cellWidth: 15 }, // Status
        },
        margin: { top: 70 },
      });

      doc.save(
        `static-qr-transactions-${new Date().toISOString().split("T")[0]}.pdf`
      );
    } catch (error) {
      console.error("Error downloading PDF:", error);
      toast.error("Failed to download PDF. Please try again.");
    } finally {
      setIsDownloadingPDF(false);
    }
  };

  useEffect(() => {
    fetchCompleteData(page, fromDate, toDate, searchQuery, rowsPerPage);
  }, [page]);

  useEffect(() => {
    // Function to format date as YYYY-MM-DD
    const formatDate = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    };

    // Calculate dates
    const today = new Date();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(today.getDate() - 7);

    const formattedFromDate = formatDate(sevenDaysAgo);
    const formattedToDate = formatDate(today);

    // Set states and use the formatted dates directly
    setFromDate(formattedFromDate);
    setToDate(formattedToDate);

    console.log("From Date: ", formattedFromDate);
    console.log("To Date: ", formattedToDate);
  }, []);

  const handleClear = () => {
    setSearchQuery("");

    setPage(0);
    fetchCompleteData(0, fromDate, toDate, "", rowsPerPage);
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchCompleteData(page, fromDate, toDate, searchQuery, rowsPerPage);
    setIsRefreshing(false);
  };

  const getLast7DaysData = (transactions) => {
    const days = [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ];
    const today = new Date();
    const last7Days = [];

    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      const dayName = days[date.getDay()];
      const dayDate = date.toISOString().split("T")[0];

      const staticqr = transactions
        .filter((txn) => txn.txnTimestamp?.split("T")[0] === dayDate)
        .reduce((sum, txn) => sum + Number(txn.amount || 0), 0);

      last7Days.push({ day: dayName, staticqr });
    }
    return last7Days;
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    setRowsPerPage(newRowsPerPage);
    setPage(0);
    fetchCompleteData(0, fromDate, toDate, searchQuery, newRowsPerPage);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");
    return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
  };

  return (
    <Box sx={{ 
      padding: "2rem", 
      marginTop: "calc(3% + 56px)",
      backgroundColor: "#f8fafc",
      minHeight: "100vh"
    }}>
      {/* Header Section */}
      <Box sx={{ mb: 4 }}>
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 700, 
            color: "#1e293b",
            mb: 1,
            fontSize: { xs: "1.5rem", md: "2rem" }
          }}
        >
          Static QR Transaction Report
        </Typography>
        <Typography 
          variant="body1" 
          sx={{ 
            color: "#64748b",
            fontSize: "1rem"
          }}
        >
          Comprehensive overview of all Static QR transactions and analytics
        </Typography>
      </Box>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={4}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: "16px",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              color: "white",
              position: "relative",
              overflow: "hidden",
              "&::before": {
                content: '""',
                position: "absolute",
                top: 0,
                right: 0,
                width: "100px",
                height: "100px",
                background: "rgba(255,255,255,0.1)",
                borderRadius: "50%",
                transform: "translate(30px, -30px)"
              }
            }}
          >
            <Box sx={{ position: "relative", zIndex: 1 }}>
              <Typography variant="h6" sx={{ fontWeight: 500, mb: 1, opacity: 0.9 }}>
                Total Transactions
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                {totalTransactions.toLocaleString()}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                All time transactions
              </Typography>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: "16px",
              background: "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
              color: "white",
              position: "relative",
              overflow: "hidden",
              "&::before": {
                content: '""',
                position: "absolute",
                top: 0,
                right: 0,
                width: "100px",
                height: "100px",
                background: "rgba(255,255,255,0.1)",
                borderRadius: "50%",
                transform: "translate(30px, -30px)"
              }
            }}
          >
            <Box sx={{ position: "relative", zIndex: 1 }}>
              <Typography variant="h6" sx={{ fontWeight: 500, mb: 1, opacity: 0.9 }}>
                Successful Amount
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                ₹{Number(TotalStaticQR).toLocaleString()}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                Total successful transactions
              </Typography>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: "16px",
              background: "linear-gradient(135deg, #ff6b6b 0%, #ee5a24 100%)",
              color: "white",
              position: "relative",
              overflow: "hidden",
              "&::before": {
                content: '""',
                position: "absolute",
                top: 0,
                right: 0,
                width: "100px",
                height: "100px",
                background: "rgba(255,255,255,0.1)",
                borderRadius: "50%",
                transform: "translate(30px, -30px)"
              }
            }}
          >
            <Box sx={{ position: "relative", zIndex: 1 }}>
              <Typography variant="h6" sx={{ fontWeight: 500, mb: 1, opacity: 0.9 }}>
                Failed Amount
              </Typography>
              <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                ₹{Number(failedAmount).toLocaleString()}
              </Typography>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                Total failed transactions
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Filters Section */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: "16px",
          mb: 4,
          backgroundColor: "white",
          border: "1px solid #e2e8f0"
        }}
      >
        <Typography 
          variant="h6" 
          sx={{ 
            fontWeight: 600, 
            color: "#1e293b", 
            mb: 3,
            display: "flex",
            alignItems: "center",
            gap: 1
          }}
        >
          📊 Filters & Analytics
        </Typography>
        
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Box sx={{ 
              p: 2, 
              backgroundColor: "#f1f5f9", 
              borderRadius: "12px",
              border: "1px solid #cbd5e1"
            }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, color: "#334155" }}>
                📅 Date Range Filter
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="From Date"
                    type="date"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    size="small"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "8px",
                        backgroundColor: "white"
                      }
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    label="To Date"
                    type="date"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    size="small"
                    sx={{
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "8px",
                        backgroundColor: "white"
                      }
                    }}
                  />
                </Grid>
              </Grid>
              <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
                <Button
                  variant="contained"
                  onClick={handleSearch}
                  sx={{
                    borderRadius: "8px",
                    textTransform: "none",
                    fontWeight: 600,
                    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    "&:hover": {
                      background: "linear-gradient(135deg, #5a67d8 0%, #6b46c1 100%)"
                    }
                  }}
                >
                  🔍 Search
                </Button>
                <Button 
                  variant="outlined" 
                  onClick={handleClear}
                  sx={{
                    borderRadius: "8px",
                    textTransform: "none",
                    fontWeight: 600,
                    borderColor: "#cbd5e1",
                    color: "#64748b",
                    "&:hover": {
                      borderColor: "#94a3b8",
                      backgroundColor: "#f8fafc"
                    }
                  }}
                >
                  🗑️ Clear
                </Button>
              </Box>
            </Box>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Box sx={{ 
              p: 2, 
              backgroundColor: "#f0fdf4", 
              borderRadius: "12px",
              border: "1px solid #bbf7d0"
            }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2, color: "#166534" }}>
                📈 Quick Summary
              </Typography>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Typography variant="body2" sx={{ color: "#374151" }}>
                    Total Static QR Amount:
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: "#059669" }}>
                    ₹{Number(TotalStaticQR).toLocaleString()}
                  </Typography>
                </Box>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Typography variant="body2" sx={{ color: "#374151" }}>
                    Success Rate:
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700, color: "#059669" }}>
                    {totalTransactions > 0 ? ((totalTransactions - (failedAmount > 0 ? 1 : 0)) / totalTransactions * 100).toFixed(1) : 0}%
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Table Controls */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: "16px",
          mb: 3,
          backgroundColor: "white",
          border: "1px solid #e2e8f0"
        }}
      >
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={3}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 600, 
                  color: "#1e293b",
                  display: "flex",
                  alignItems: "center",
                  gap: 1
                }}
              >
                📋 Transaction Records
              </Typography>
              <IconButton 
                onClick={handleRefresh} 
                disabled={isRefreshing}
                sx={{
                  backgroundColor: "#f1f5f9",
                  "&:hover": { backgroundColor: "#e2e8f0" },
                  border: "1px solid #cbd5e1"
                }}
              >
                {isRefreshing ? (
                  <CircularProgress size={20} />
                ) : (
                  <RefreshCw size={20} color="#64748b" />
                )}
              </IconButton>
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Box sx={{ display: "flex", gap: 1 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  backgroundColor: "#f8fafc",
                  borderRadius: "12px",
                  border: "1px solid #e2e8f0",
                  padding: "8px 16px",
                  flex: 1,
                  "&:focus-within": {
                    borderColor: "#667eea",
                    boxShadow: "0 0 0 3px rgba(102, 126, 234, 0.1)"
                  }
                }}
              >
                <Search size={20} color="#64748b" />
                <InputBase
                  fullWidth
                  placeholder="Search transactions..."
                  value={searchQuery}
                  onChange={handleSearchInput}
                  onKeyPress={handleSearchKeyPress}
                  sx={{
                    ml: 1,
                    "& input": {
                      padding: "4px 0",
                      fontSize: "0.875rem"
                    }
                  }}
                />
              </Box>
              <Button
                variant="contained"
                onClick={handleSearch}
                sx={{
                  borderRadius: "12px",
                  textTransform: "none",
                  fontWeight: 600,
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  "&:hover": {
                    background: "linear-gradient(135deg, #764ba2 0%, #667eea 100%)"
                  },
                  minWidth: "80px",
                  height: "44px"
                }}
              >
                🔍 Search
              </Button>
            </Box>
          </Grid>

          <Grid item xs={12} md={3}>
            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1 }}>
              <Button
                variant="contained"
                onClick={handleDownloadCSV}
                disabled={isDownloadingCSV}
                sx={{
                  borderRadius: "10px",
                  textTransform: "none",
                  fontWeight: 600,
                  background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
                  "&:hover": {
                    background: "linear-gradient(135deg, #059669 0%, #047857 100%)"
                  },
                  minWidth: "120px"
                }}
              >
                {isDownloadingCSV ? (
                  <>
                    <CircularProgress size={16} color="inherit" sx={{ mr: 1 }} />
                    Downloading...
                  </>
                ) : (
                  <>
                    📊 Excel
                  </>
                )}
              </Button>

              <Button
                variant="contained"
                onClick={handleDownloadPDF}
                disabled={isDownloadingPDF}
                sx={{
                  borderRadius: "10px",
                  textTransform: "none",
                  fontWeight: 600,
                  background: "linear-gradient(135deg, #dc2626 0%, #b91c1c 100%)",
                  "&:hover": {
                    background: "linear-gradient(135deg, #b91c1c 0%, #991b1b 100%)"
                  },
                  minWidth: "120px"
                }}
              >
                {isDownloadingPDF ? (
                  <>
                    <CircularProgress size={16} color="inherit" sx={{ mr: 1 }} />
                    Downloading...
                  </>
                ) : (
                  <>
                    📄 PDF
                  </>
                )}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Data Table */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: "16px",
          overflow: "hidden",
          border: "1px solid #e2e8f0"
        }}
      >
        {loading ? (
          <Box 
            display="flex" 
            justifyContent="center" 
            alignItems="center"
            sx={{ py: 8 }}
          >
            <Box sx={{ textAlign: "center" }}>
              <CircularProgress size={40} sx={{ color: "#667eea" }} />
              <Typography variant="body1" sx={{ mt: 2, color: "#64748b" }}>
                Loading transaction data...
              </Typography>
            </Box>
          </Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead 
                sx={{ 
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                }}
              >
                <TableRow>
                  <TableCell 
                    sx={{ 
                      color: "white", 
                      fontWeight: 600,
                      fontSize: "0.875rem",
                      py: 2
                    }}
                  >
                    #
                  </TableCell>
                  <TableCell 
                    sx={{ 
                      color: "white", 
                      fontWeight: 600,
                      fontSize: "0.875rem",
                      textAlign: "center",
                      py: 2
                    }}
                  >
                    Transaction ID
                  </TableCell>
                  <TableCell 
                    sx={{ 
                      color: "white", 
                      fontWeight: 600,
                      fontSize: "0.875rem",
                      py: 2
                    }}
                  >
                    User ID
                  </TableCell>
                  <TableCell 
                    sx={{ 
                      color: "white", 
                      fontWeight: 600,
                      fontSize: "0.875rem",
                      py: 2
                    }}
                  >
                    QR ID
                  </TableCell>
                  <TableCell 
                    sx={{ 
                      color: "white", 
                      fontWeight: 600,
                      fontSize: "0.875rem",
                      py: 2
                    }}
                  >
                    Customer VPA
                  </TableCell>
                  <TableCell 
                    sx={{ 
                      color: "white", 
                      fontWeight: 600,
                      fontSize: "0.875rem",
                      py: 2
                    }}
                  >
                    Date & Time
                  </TableCell>
                  <TableCell 
                    sx={{ 
                      color: "white", 
                      fontWeight: 600,
                      fontSize: "0.875rem",
                      py: 2
                    }}
                  >
                    Amount
                  </TableCell>
                  <TableCell 
                    sx={{ 
                      color: "white", 
                      fontWeight: 600,
                      fontSize: "0.875rem",
                      py: 2
                    }}
                  >
                    Type
                  </TableCell>
                  <TableCell 
                    sx={{ 
                      color: "white", 
                      fontWeight: 600,
                      fontSize: "0.875rem",
                      py: 2
                    }}
                  >
                    Status
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredData.length > 0 ? (
                  filteredData.map((row, index) => (
                    <TableRow
                      key={index}
                      sx={{
                        backgroundColor: index % 2 === 0 ? "#ffffff" : "#f8fafc",
                        "&:hover": {
                          backgroundColor: "#f1f5f9",
                          transform: "translateY(-1px)",
                          boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
                        },
                        transition: "all 0.2s ease-in-out"
                      }}
                    >
                      <TableCell sx={{ py: 2, fontSize: "0.875rem", fontWeight: 500 }}>
                        {page * rowsPerPage + index + 1}
                      </TableCell>
                      <TableCell 
                        align="center" 
                        sx={{ 
                          py: 2, 
                          fontSize: "0.875rem",
                          fontFamily: "monospace",
                          color: "#4f46e5",
                          fontWeight: 600
                        }}
                      >
                        {row.transactionId}
                      </TableCell>
                      <TableCell sx={{ py: 2, fontSize: "0.875rem", fontWeight: 500 }}>
                        {row.userId}
                      </TableCell>
                      <TableCell 
                        sx={{ 
                          py: 2, 
                          fontSize: "0.875rem",
                          fontFamily: "monospace",
                          color: "#059669"
                        }}
                      >
                        {row.qrId}
                      </TableCell>
                      <TableCell sx={{ py: 2, fontSize: "0.875rem" }}>
                        {row.customerVpa}
                      </TableCell>
                      <TableCell sx={{ py: 2, fontSize: "0.875rem" }}>
                        {formatDate(row.txnTimestamp)}
                      </TableCell>
                      <TableCell 
                        sx={{ 
                          py: 2, 
                          fontSize: "0.875rem", 
                          fontWeight: 600,
                          color: "#059669"
                        }}
                      >
                        ₹{Number(row.amount).toLocaleString()}
                      </TableCell>
                      <TableCell sx={{ py: 2, fontSize: "0.875rem" }}>
                        <Box
                          sx={{
                            display: "inline-block",
                            px: 2,
                            py: 0.5,
                            borderRadius: "20px",
                            backgroundColor: "#e0f2fe",
                            color: "#0369a1",
                            fontSize: "0.75rem",
                            fontWeight: 600,
                            textTransform: "uppercase"
                          }}
                        >
                          {row.txnType}
                        </Box>
                      </TableCell>
                      <TableCell sx={{ py: 2 }}>
                        <Box
                          sx={{
                            display: "inline-block",
                            px: 2,
                            py: 0.5,
                            borderRadius: "20px",
                            backgroundColor:
                              row.status === "success" || row.status === "SUCCESS"
                                ? "#dcfce7"
                                : row.status === "failure" || row.status === "Failed"
                                ? "#fef2f2"
                                : row.status === "pending" || row.status === "Pending"
                                ? "#fef3c7"
                                : "#f3f4f6",
                            color:
                              row.status === "success" || row.status === "SUCCESS"
                                ? "#166534"
                                : row.status === "failure" || row.status === "Failed"
                                ? "#dc2626"
                                : row.status === "pending" || row.status === "Pending"
                                ? "#d97706"
                                : "#374151",
                            fontSize: "0.75rem",
                            fontWeight: 600,
                            textTransform: "uppercase"
                          }}
                        >
                          {row.status}
                        </Box>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell 
                      colSpan={9} 
                      sx={{ 
                        textAlign: "center", 
                        py: 8,
                        color: "#64748b",
                        fontSize: "1rem"
                      }}
                    >
                      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                        <Typography variant="h6" sx={{ color: "#94a3b8" }}>
                          📊 No Data Found
                        </Typography>
                        <Typography variant="body2">
                          No transactions available for the selected date range.
                        </Typography>
                      </Box>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
            
            {/* Enhanced Pagination */}
            <Box sx={{ 
              borderTop: "1px solid #e2e8f0", 
              backgroundColor: "#f8fafc",
              px: 2
            }}>
              <TablePagination
                component="div"
                count={totalTransactions}
                page={page}
                onPageChange={handleChangePage}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                rowsPerPageOptions={[5, 10, 25, 50]}
                nextIconButtonProps={{ disabled: !hasMore }}
                sx={{
                  "& .MuiTablePagination-toolbar": {
                    paddingLeft: 0,
                    paddingRight: 0
                  },
                  "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows": {
                    fontSize: "0.875rem",
                    color: "#64748b"
                  }
                }}
              />
            </Box>
          </TableContainer>
        )}
      </Paper>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss={false}
        draggable
        pauseOnHover
        theme="colored"
      />
    </Box>
  );
};

export default TotalStaticQRReport;