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
  Autocomplete,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import {
  QrCode2,
  CheckCircle,
  Error,
  Search,
  FilterList,
} from "@mui/icons-material";
import axios from "axios";
import { toast } from "react-toastify";
import { FileDownload, PictureAsPdf } from "@mui/icons-material";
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

const AllStaticQRTransaction = () => {
  const [loading, setLoading] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [totalElements, setTotalElements] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [searchBy, setSearchBy] = useState("");

  // Admin Filters
  const [userRole, setUserRole] = useState("");
  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState("");
  const [loadingUsers, setLoadingUsers] = useState(false);
  const token = sessionStorage.getItem("jwtToken");
  const [successAndFailedTotal, setSuccessAndFailedTotal] = useState({
    success: 0,
    failed: 0,
  });
  const baseUrl = "https://testapi.ipaisa.co.in/myapp";

  useEffect(() => {
    const currentDate = new Date().toISOString().split("T")[0];
    setFromDate(currentDate);
    setToDate(currentDate);
  }, []);

  useEffect(() => {
    if (fromDate && toDate && selectedUserId) {
      fetchTransactions();
    }
  }, [currentPage, pageSize, fromDate, toDate, searchBy, selectedUserId]);

  const fetchUsers = async (role) => {
    try {
      setLoadingUsers(true);
      const roleParam =
        role === "Area Distributor" ? "AREADISTRIBUTOR" : "RETAILER";
      const response = await fetch(
        `${baseUrl}/admin/getAllPartner?userrole=${roleParam}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!response.ok) throw new Error("Failed to fetch users");

      const userData = await response.json();
      setUsers(userData || []);
      setSelectedUserId("");
    } catch (err) {
      toast.error(err.message || "Failed to fetch users");
      setUsers([]);
    } finally {
      setLoadingUsers(false);
    }
  };

  // ===== Export Functions =====
  const handleExport = async (type) => {
    try {
      const params = new URLSearchParams();
      if (fromDate) params.append("fromDate", fromDate);
      if (toDate) params.append("toDate", toDate);
      if (searchBy) params.append("searchBy", searchBy);
      if (selectedUserId) params.append("userId", selectedUserId);

      const response = await axios.get(
        `${baseUrl}/auth/setu/exportAllStaticQrTransactions?${params.toString()}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (response.data.statusCode !== "OK") {
        toast.error("Failed to export transactions");
        return;
      }

      const data = response.data.body.data || [];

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

    // All keys except qrId and id
    const headers = Object.keys(data[0]).filter(
      (key) => key !== "qrId" && key !== "id"
    );

    // Filtered rows
    const rows = data.map((t) =>
      headers.reduce((obj, h) => {
        obj[h] = t[h] ?? "";
        return obj;
      }, {})
    );

    // Create worksheet
    const worksheet = XLSX.utils.json_to_sheet(rows, { header: headers });

    // Create workbook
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
    if (!data || data.length === 0) {
      toast.error("No data available to export");
      return;
    }

    // Landscape better for wide tables
    const doc = new jsPDF("landscape");
    doc.setFontSize(12);
    doc.text("Static QR Transactions", 14, 15);

    // All keys except qrId and id
    const tableColumn = Object.keys(data[0]).filter(
      (key) => key !== "qrId" && key !== "id"
    );

    const tableRows = data.map((t) => tableColumn.map((h) => t[h] ?? ""));

    doc.autoTable({
      head: [tableColumn],
      body: tableRows,
      startY: 25,
      styles: {
        fontSize: 7, // smaller font for more data
        cellWidth: "auto", // auto-adjust column width
        overflow: "linebreak", // wrap long text
        halign: "left",
        valign: "middle",
      },
      headStyles: {
        fillColor: [41, 128, 185], // blue header
        textColor: 255,
        fontSize: 8,
      },
      margin: { top: 25, left: 10, right: 10 },
      tableWidth: "wrap", // fit table in page
      pageBreak: "auto", // continue rows on next page
      theme: "grid", // clean grid lines
    });

    doc.save("StaticQRTransactions.pdf");
  };

  const fetchTransactions = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (fromDate) params.append("fromDate", fromDate);
      if (toDate) params.append("toDate", toDate);
      if (searchBy) params.append("searchBy", searchBy);
      params.append("page", currentPage);
      params.append("size", pageSize);
      params.append("userId", selectedUserId);

      const response = await axios.get(
        `${baseUrl}/auth/setu/getAllStaticQrTransactions?${params.toString()}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (response.data.statusCode === "OK") {
        const responseData = response.data.body;
        setTransactions(responseData.data || []);
        setTotalElements(responseData.totalElements || 0);
        setSuccessAndFailedTotal({
          success: responseData?.totalSuccessAmount || 0,
          failed: responseData?.totalFailedAmount || 0,
        });
      } else {
        setTransactions([]);
        setTotalElements(0);
      }
    } catch (error) {
      console.error("Error fetching transactions:", error);
      toast.error("Failed to fetch transactions");
    } finally {
      setLoading(false);
    }
  };

  const handleRoleChange = (event) => {
    const role = event.target.value;
    setUserRole(role);
    fetchUsers(role);
  };

  const formatDate = (dateString) => new Date(dateString).toLocaleString();
  const formatAmount = (amount) => `₹${amount.toFixed(2)}`;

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
        sx={{ fontWeight: 600 }}
      />
    );
  };

  return (
    <Box
      sx={{
        marginTop: "calc(3% + 56px)",
        marginBottom: "4%",
        padding: "2rem",
      }}
    >
      {/* HEADER */}
      <Box
        sx={{
          background: "linear-gradient(135deg, #1976d2, #42a5f5)",
          color: "white",
          textAlign: "center",
          borderRadius: "16px",
          py: 4,
          mb: 3,
        }}
      >
        <Typography variant="h3" sx={{ fontWeight: 700 }}>
          Pinnacle Static QR Transactions
        </Typography>
        <Typography variant="subtitle1" sx={{ opacity: 0.9 }}>
          View Static QR transactions of your users
        </Typography>
      </Box>

      <Paper elevation={3} sx={{ padding: "2rem", borderRadius: "20px" }}>
        {/* User Role & User Selection */}
        <Grid
          sx={{ display: "flex", justifyContent: "space-between", gap: "20px" }}
        >
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>Select User Role</InputLabel>
              <Select
                value={userRole}
                onChange={handleRoleChange}
                label="Select User Role"
              >
                <MenuItem value="Area Distributor">Area Distributor</MenuItem>
                <MenuItem value="Retailer">Retailer</MenuItem>
              </Select>
            </FormControl>
          </Grid>

          <Grid item xs={12} md={6}>
            <Autocomplete
              fullWidth
              disabled={!userRole || loadingUsers}
              options={users}
              getOptionLabel={(option) =>
                option.Name && option.userId
                  ? `${option.Name} (${option.userId})`
                  : ""
              }
              loading={loadingUsers}
              value={users.find((u) => u.userId === selectedUserId) || null}
              onChange={(event, newValue) => {
                setSelectedUserId(newValue ? newValue.userId : "");
              }}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Select User"
                  InputProps={{
                    ...params.InputProps,
                    endAdornment: (
                      <>
                        {loadingUsers ? (
                          <CircularProgress color="inherit" size={20} />
                        ) : null}
                        {params.InputProps.endAdornment}
                      </>
                    ),
                  }}
                />
              )}
              isOptionEqualToValue={(option, value) =>
                option.userId === value.userId
              }
              noOptionsText={
                loadingUsers ? "Loading users..." : "No users found"
              }
            />
          </Grid>
        </Grid>

        {/* Filters Section */}
        <Card
          elevation={2}
          sx={{
            mb: 3,
            marginTop: "2%",
            backgroundColor: "#f9fafb",
            border: "1px solid #e0e0e0",
            borderRadius: "0px 0px 16px 16px",
          }}
        >
          <Box sx={{ p: 2, display: "flex", alignItems: "center" }}>
            <FilterList sx={{ mr: 1, color: "primary.main" }} />
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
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
                />
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <TextField
                  fullWidth
                  label="Search by Transaction ID / VPA / RRN"
                  value={searchBy}
                  onChange={(e) => setSearchBy(e.target.value)}
                  placeholder="Enter Transaction ID, VPA, or RRN"
                />
              </Grid>
              <Grid item xs={12} sm={6} md={2}>
                <Box display="flex" gap={1}>
                  <Button variant="contained" onClick={fetchTransactions}>
                    Search
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={() => window.location.reload()}
                  >
                    Reset
                  </Button>
                </Box>
              </Grid>
            </Grid>
            {/* Export Buttons */}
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

        {/* Transactions Table */}

        {/* Success Transactions Card */}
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
        {loading ? (
          <Box display="flex" justifyContent="center" mb={2}>
            <CircularProgress />
          </Box>
        ) : (
          <Card elevation={3} sx={{ borderRadius: "16px", overflow: "hidden" }}>
            <Box sx={{ p: 2, backgroundColor: "#f5f5f5" }}>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Transaction History
              </Typography>
            </Box>
            <TableContainer>
              <Table>
                <TableHead sx={{ backgroundColor: "#f1f8ff" }}>
                  <TableRow>
                    <TableCell>
                      <b>Transaction ID</b>
                    </TableCell>
                    <TableCell>
                      <b>Transaction Time</b>
                    </TableCell>
                    <TableCell>
                      <b>Amount</b>
                    </TableCell>
                    <TableCell>
                      <b>Customer VPA</b>
                    </TableCell>
                    <TableCell>
                      <b>RRN</b>
                    </TableCell>
                    <TableCell>
                      <b>Status</b>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {transactions.length > 0 ? (
                    transactions.map((transaction) => (
                      <TableRow
                        key={transaction.id}
                        sx={{
                          "&:nth-of-type(odd)": { backgroundColor: "#fafafa" },
                          "&:hover": { backgroundColor: "#e3f2fd" },
                        }}
                      >
                        <TableCell>{transaction.transactionId}</TableCell>
                        <TableCell>
                          {formatDate(transaction.txnTimestamp)}
                        </TableCell>
                        <TableCell>
                          {formatAmount(transaction.amount)}
                        </TableCell>
                        <TableCell>{transaction.customerVpa}</TableCell>
                        <TableCell>{transaction.rrn}</TableCell>
                        <TableCell>
                          {getStatusChip(transaction.status)}
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell colSpan={6} align="center">
                        No transactions found
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
        )}

        {/* Pagination */}
        <Grid mt={2}>
          <TablePagination
            component="div"
            count={totalElements}
            page={currentPage}
            onPageChange={(e, newPage) => setCurrentPage(newPage)}
            rowsPerPage={pageSize}
            onRowsPerPageChange={(e) => setPageSize(e.target.value)}
            rowsPerPageOptions={[5, 10, 25, 50]}
          />
        </Grid>
      </Paper>
    </Box>
  );
};

export default AllStaticQRTransaction;
