import React, { useState, useEffect } from "react";
import {
  Container,
  Paper,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Chip,
  Box,
  CircularProgress,
  TextField,
} from "@mui/material";
import {
  QrCode2,
  CheckCircle,
  Error,
  Search,
  FilterList,
  PictureAsPdf,
  FileDownload,
} from "@mui/icons-material";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import "jspdf-autotable";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const TotalAmountCard = ({ label, value, color, icon }) => (
  <Card
    elevation={2}
    sx={{
      mb: 2,
      background: color,
      color: "white",
      borderRadius: "12px",
      maxWidth: 350,
      minWidth: 250,
      minHeight: 100,
      boxShadow: "0 4px 20px 0 rgba(0,0,0,0.08)",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    }}
  >
    <CardContent>
      <Box display="flex" alignItems="center" gap={1}>
        {icon}
        <Typography variant="subtitle2" sx={{ opacity: 0.8 }}>
          {label}
        </Typography>
      </Box>
      <Typography variant="h5" sx={{ fontWeight: 700, mt: 1 }}>
        ₹ {value?.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
      </Typography>
    </CardContent>
  </Card>
);

const StaticQRTransactions = () => {
  const [loading, setLoading] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [totalElements, setTotalElements] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [noQrFound, setNoQrFound] = useState(false);
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [searchBy, setSearchBy] = useState("");
  const [successAndFailedTotal, setSuccessAndFailedTotal] = useState({
    success: 0,
    failed: 0,
  });
  const navigate = useNavigate();
  const token = sessionStorage.getItem("jwtToken");
  const baseUrl = "https://testapi.ipaisa.co.in/myapp/auth";

  useEffect(() => {
    const currentDate = new Date().toISOString().split("T")[0];
    setFromDate(currentDate);
    setToDate(currentDate);
  }, []);

  useEffect(() => {
    if (fromDate && toDate) {
      fetchTransactions();
    }
  }, [currentPage, pageSize, fromDate, toDate, searchBy]);

  const fetchTransactions = async () => {
    setLoading(true);
    setNoQrFound(false);

    try {
      const params = new URLSearchParams();
      if (fromDate) params.append("fromDate", fromDate);
      if (toDate) params.append("toDate", toDate);
      if (searchBy) params.append("searchBy", searchBy);
      params.append("page", currentPage);
      params.append("size", pageSize);

      const response = await axios.get(
        `${baseUrl}/setu/getAllStaticQrTransactions?${params.toString()}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (response.data.statusCode === "NOT_ACCEPTABLE") {
        setNoQrFound(true);
        setTransactions([]);
        setTotalElements(0);
      } else if (response.data.statusCode === "OK") {
        const responseData = response.data.body;
        setTransactions(responseData.data || []);
        setTotalElements(responseData.totalElements || 0);
        setSuccessAndFailedTotal({
          success: responseData?.totalSuccessAmount || 0,
          failed: responseData?.totalFailedAmount || 0,
        });
        setNoQrFound(false);
      }
    } catch (error) {
      console.error("Error fetching transactions:", error);
      toast.error("Failed to fetch transactions");
    } finally {
      setLoading(false);
    }
  };

  // ===== Export Functions =====
  const handleExport = async (type) => {
    try {
      // Add fromDate and toDate as query params
      const params = new URLSearchParams();
      if (fromDate) params.append("fromDate", fromDate);
      if (toDate) params.append("toDate", toDate);

      const response = await axios.get(
        `${baseUrl}/setu/exportAllStaticQrTransactions?${params.toString()}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (response.data.statusCode !== "OK") {
        toast.error("Failed to export transactions");
        return;
      }

      const data = response.data.body.data || [];

      if (data.length === 0) {
        toast.warn("No transactions to export");
        return;
      }

      if (type === "excel") {
        exportExcel(data);
      } else if (type === "pdf") {
        exportPDF(data);
      }
    } catch (error) {
      console.error("Error exporting transactions:", error);
      toast.error("Failed to export");
    }
  };

  const exportExcel = (data) => {
    if (!data || data.length === 0) {
      toast.error("No data available to export");
      return;
    }

    // take all keys except qrId and id
    const headers = Object.keys(data[0]).filter(
      (key) => key !== "qrId" && key !== "id"
    );

    // rows ko object format me banana hoga JSON to sheet ke liye
    const rows = data.map((item) => {
      const row = {};
      headers.forEach((key) => {
        row[key] = item[key] ?? "";
      });
      return row;
    });

    // Worksheet create
    const worksheet = XLSX.utils.json_to_sheet(rows, { header: headers });

    // Workbook create
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "StaticQRTransactions");

    // Export file
    const excelBuffer = XLSX.write(workbook, {
      bookType: "xlsx",
      type: "array",
    });
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" });
    saveAs(blob, "StaticQRTransactions.xlsx");
  };

  const exportPDF = (data) => {
    const doc = new jsPDF("landscape");
    doc.setFontSize(12);
    doc.text("Static QR Transactions", 14, 15);

    // take all keys except qrId and id
    const headers = Object.keys(data[0]).filter(
      (key) => key !== "qrId" && key !== "id"
    );

    const rows = data.map((item) => headers.map((key) => item[key]));

    doc.autoTable({
      head: [headers],
      body: rows,
      startY: 25,
      styles: {
        fontSize: 7,
        cellWidth: "auto", // auto-fit columns
        overflow: "linebreak", // wrap text instead of cutting
        halign: "left",
        valign: "middle",
      },
      headStyles: {
        fillColor: [41, 128, 185],
        textColor: 255,
        fontSize: 8,
      },
      columnStyles: {
        0: { cellWidth: "auto" }, // dynamically adjust all columns
      },
      margin: { top: 25, left: 10, right: 10 },
      pageBreak: "auto",
      tableWidth: "wrap", // table adjust ho jaayega
      theme: "grid",
    });

    doc.save("StaticQRTransactions.pdf");
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const formatAmount = (amount) => {
    return `₹${amount.toFixed(2)}`;
  };

  const getStatusChip = (status) => {
    const statusConfig = {
      success: { color: "success", icon: <CheckCircle /> },
      failed: { color: "error", icon: <Error /> },
      pending: { color: "warning", icon: <CircularProgress size={16} /> },
    };
    const config = statusConfig[status] || statusConfig.pending;
    return (
      <Chip
        label={status.toUpperCase()}
        color={config.color}
        icon={config.icon}
        size="small"
      />
    );
  };

  const handleSearch = () => {
    setCurrentPage(0);
    fetchTransactions();
  };

  const handleReset = () => {
    const currentDate = new Date().toISOString().split("T")[0];
    setFromDate(currentDate);
    setToDate(currentDate);
    setSearchBy("");
    setCurrentPage(0);
  };

  return (
    <Box
      style={{
        marginTop: "calc(3% + 56px)",
        marginBottom: "4%",
        padding: "2rem",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          padding: "2.5rem",
          borderRadius: "20px",
          background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        }}
      >
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
            Pinnacle QR Transactions
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            View your QR code transaction history
          </Typography>
        </Box>

        {/* Filters Section */}
        <Card
          elevation={3}
          sx={{ borderRadius: "16px", mb: 3, overflow: "hidden" }}
        >
          <Box
            sx={{
              p: 2,
              background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
              color: "white",
            }}
          >
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, display: "flex", alignItems: "center" }}
            >
              <FilterList sx={{ mr: 1 }} />
              Filters
            </Typography>
          </Box>
          <Box sx={{ p: 3 }}>
            <Grid container spacing={3} alignItems="center">
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  fullWidth
                  type="date"
                  label="From Date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  InputLabelProps={{ shrink: true }}
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <TextField
                  fullWidth
                  type="date"
                  label="To Date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  InputLabelProps={{ shrink: true }}
                  variant="outlined"
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  label="Search by Transaction ID / VPA / RRN"
                  value={searchBy}
                  onChange={(e) => setSearchBy(e.target.value)}
                  variant="outlined"
                  placeholder="Enter Transaction ID, VPA, or RRN"
                  InputProps={{
                    startAdornment: (
                      <Search sx={{ mr: 1, color: "text.secondary" }} />
                    ),
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={6} md={2}>
                <Box display="flex" gap={1}>
                  <Button
                    variant="contained"
                    onClick={handleSearch}
                    sx={{
                      background:
                        "linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)",
                      fontWeight: 600,
                    }}
                  >
                    Search
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={handleReset}
                    sx={{ fontWeight: 600 }}
                  >
                    Reset
                  </Button>
                </Box>
              </Grid>
            </Grid>

            {/* Export Buttons (Added Here) */}
            <Box display="flex" justifyContent="flex-end" gap={2} mt={3}>
              <Button
                variant="outlined"
                startIcon={<FileDownload />}
                onClick={() => handleExport("excel")}
              >
                Download Excel
              </Button>
              <Button
                variant="contained"
                startIcon={<PictureAsPdf />}
                onClick={() => handleExport("pdf")}
                sx={{
                  background:
                    "linear-gradient(45deg, #f44336 30%, #e57373 90%)",
                  color: "white",
                }}
              >
                Download PDF
              </Button>
            </Box>
          </Box>
        </Card>

        {/* Success & Failed Transactions Card */}

        <Grid sx={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <TotalAmountCard
            label="Total Success Amount"
            value={successAndFailedTotal.success}
            color="linear-gradient(90deg, #43cea2 0%, #185a9d 100%)"
            icon={<CheckCircle sx={{ color: "#fff", opacity: 0.8 }} />}
          />
          <TotalAmountCard
            label="Total Failed Amount"
            value={successAndFailedTotal.failed}
            color="linear-gradient(90deg, #ff5858 0%, #f857a6 100%)"
            icon={<Error sx={{ color: "#fff", opacity: 0.8 }} />}
          />
        </Grid>

        <Card elevation={3} sx={{ borderRadius: "16px", overflow: "hidden" }}>
          <Box
            sx={{
              p: 2,
              background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)",
              color: "white",
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              Transaction History
            </Typography>
          </Box>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Transaction ID</TableCell>
                  <TableCell>Transaction Time</TableCell>
                  <TableCell>Amount</TableCell>
                  <TableCell>Customer VPA</TableCell>
                  <TableCell>RRN</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {transactions.length > 0 ? (
                  transactions.map((transaction) => (
                    <TableRow key={transaction.id}>
                      <TableCell>{transaction.transactionId}</TableCell>
                      <TableCell>
                        {formatDate(transaction.txnTimestamp)}
                      </TableCell>
                      <TableCell>{formatAmount(transaction.amount)}</TableCell>
                      <TableCell>{transaction.customerVpa}</TableCell>
                      <TableCell>{transaction.rrn}</TableCell>
                      <TableCell>{getStatusChip(transaction.status)}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} align="center">
                      No transactions found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>

        {/* Pagination */}
        <TablePagination
          component="div"
          count={totalElements}
          page={currentPage}
          onPageChange={(e, newPage) => setCurrentPage(newPage)}
          rowsPerPage={pageSize}
          onRowsPerPageChange={(e) => setPageSize(e.target.value)}
          rowsPerPageOptions={[5, 10, 25, 50]}
        />
      </Paper>
    </Box>
  );
};

export default StaticQRTransactions;
