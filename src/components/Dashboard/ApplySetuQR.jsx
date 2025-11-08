import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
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
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Chip,
  Box,
  CircularProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";
import {
  QrCode2,
  CheckCircle,
  Pending,
  Cancel,
  FilterList,
  Visibility,
  Download,
} from "@mui/icons-material";
import axios from "axios";
import { toast } from "react-toastify";

const ApplySetuQR = () => {
  const [loading, setLoading] = useState(false);
  const [qrStatus, setQrStatus] = useState(null);
  const [appliedQrList, setAppliedQrList] = useState([]);
  const [totalElements, setTotalElements] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [statusFilter, setStatusFilter] = useState("PENDING");
  const [searchBy, setSearchBy] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [hasNext, setHasNext] = useState(false);
  const [totalPages, setTotalPages] = useState(0);
  const [approveRejectDialog, setApproveRejectDialog] = useState({
    open: false,
    action: "",
    qrId: null,
    rejectionReason: "",
  });
  const [qrViewDialog, setQrViewDialog] = useState({
    open: false,
    qrImage: "",
    staticQrId: "",
  });

  const userType = sessionStorage.getItem("uType");
  const token = sessionStorage.getItem("jwtToken");
  const baseUrl = "https://testapi.ipaisa.co.in/myapp/auth";

  // Initialize current date and check QR status on component mount
  useEffect(() => {
    const currentDate = new Date().toISOString().split('T')[0];
    setFromDate(currentDate);
    setToDate(currentDate);
    checkQrStatus();
  }, []);

  // Fetch QR list when dependencies change
  useEffect(() => {
    if (fromDate && toDate) {
      fetchAppliedQrList();
    }
  }, [currentPage, pageSize, statusFilter, searchBy, fromDate, toDate]);

  const checkQrStatus = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${baseUrl}/staticQr/check-ifallready-apply-for-qr`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      // Handle the nested response structure
      const responseData = response.data.body || response.data;
      setQrStatus(responseData);
    } catch (error) {
      console.error("Error checking QR status:", error);
      toast.error("Failed to check QR status");
    } finally {
      setLoading(false);
    }
  };

  const applyForQr = async () => {
    const result = await Swal.fire({
      title: 'Apply for PinnacleQR',
      text: 'Are you sure you want to apply for a new QR code?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, Apply!',
      cancelButtonText: 'Cancel'
    });

    if (result.isConfirmed) {
      setLoading(true);
      try {
        const response = await axios.post(
          `${baseUrl}/staticQr/apply-for-setu-static-qr`,
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        
        await Swal.fire({
          title: 'Success!',
          text: response.data.message || 'QR application submitted successfully',
          icon: 'success',
          confirmButtonColor: '#3085d6'
        });
        
        checkQrStatus(); // Refresh status
        fetchAppliedQrList(); // Refresh list
      } catch (error) {
        console.error("Error applying for QR:", error);
        await Swal.fire({
          title: 'Error!',
          text: error.response?.data?.message || 'Failed to apply for QR',
          icon: 'error',
          confirmButtonColor: '#d33'
        });
      } finally {
        setLoading(false);
      }
    }
  };

const fetchAppliedQrList = async () => {
  try {
    let url = `${baseUrl}/setu/applied-qr-list?page=${currentPage}&size=${pageSize}`;

    // Only add filters if ADMIN
    if (userType === "ADMIN") {
      if (fromDate) url += `&fromDate=${fromDate}`;
      if (toDate) url += `&toDate=${toDate}`;
      url += `&status=${statusFilter}`;
    }

    if (searchBy) {
      url += `&searchBy=${searchBy}`;
    }

    const response = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const responseData = response.data;
    setAppliedQrList(responseData.data || []);
    setTotalElements(responseData.totalElements || 0);
    setTotalPages(responseData.totalPages || 0);
    setHasNext(responseData.hasNext || false);
  } catch (error) {
    console.error("Error fetching applied QR list:", error);
    toast.error("Failed to fetch QR applications");
  }
};


  const handleApproveReject = async () => {
    const { action, qrId, rejectionReason } = approveRejectDialog;
    
    // Close the dialog first
    setApproveRejectDialog({ open: false, action: "", qrId: null, rejectionReason: "" });
    
    const result = await Swal.fire({
      title: `${action === 'APPROVE' ? 'Approve' : 'Reject'} QR Application`,
      text: `Are you sure you want to ${action.toLowerCase()} this QR application?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: action === 'APPROVE' ? '#28a745' : '#dc3545',
      cancelButtonColor: '#6c757d',
      confirmButtonText: `Yes, ${action === 'APPROVE' ? 'Approve' : 'Reject'}!`,
      cancelButtonText: 'Cancel'
    });

    if (result.isConfirmed) {
      setLoading(true);
      try {
        let response;
        if (action === 'APPROVE') {
          response = await axios.post(
            `${baseUrl}/setu/genrate-staticQr-onApproved/${qrId}`,
            {},
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
        } else {
          response = await axios.put(
            `${baseUrl}/setu/reject-qr-application/${qrId}`,
            { rejectionReason },
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );
        }
        
        await Swal.fire({
          title: 'Success!',
          text: response.data.message || `QR application ${action.toLowerCase()}d successfully`,
          icon: 'success',
          confirmButtonColor: '#3085d6'
        });
        
        fetchAppliedQrList(); // Refresh list
      } catch (error) {
        console.error(`Error ${action.toLowerCase()}ing QR:`, error);
        await Swal.fire({
          title: 'Error!',
          text: error.response?.data?.message || `Failed to ${action.toLowerCase()} QR application`,
          icon: 'error',
          confirmButtonColor: '#d33'
        });
      } finally {
        setLoading(false);
      }
    }
  };

  const getStatusChip = (status) => {
    const statusConfig = {
      PENDING: { color: "warning", icon: <Pending /> },
      APPROVED: { color: "success", icon: <CheckCircle /> },
      REJECTED: { color: "error", icon: <Cancel /> },
    };

    const config = statusConfig[status] || statusConfig.PENDING;
    return (
      <Chip
        label={status}
        color={config.color}
        icon={config.icon}
        size="small"
      />
    );
  };

  const handlePageChange = (event, newPage) => {
    setCurrentPage(newPage);
  };

  const handlePageSizeChange = (event) => {
    setPageSize(event.target.value);
    setCurrentPage(0);
  };

  const handleStatusFilterChange = (event) => {
    setStatusFilter(event.target.value);
    setCurrentPage(0);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const handleViewQR = async (staticQrId) => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${baseUrl}/setu/get-qr-code`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      
      if (response.data.qr_link) {
        setQrViewDialog({
          open: true,
          qrImage: `data:image/png;base64,${response.data.qr_link}`,
          staticQrId: staticQrId,
        });
      } else {
        toast.error("QR code not found");
      }
    } catch (error) {
      console.error("Error viewing QR:", error);
      toast.error("Failed to view QR code");
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadQR = async (staticQrId) => {
    try {
      const response = await axios.get(
        `${baseUrl}/setu/get-qr-code`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      
      if (response.data.qr_link) {
        // Convert base64 to blob and download
        const base64Data = response.data.qr_link;
        const byteCharacters = atob(base64Data);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
          byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: 'image/png' });
        
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `QR_${staticQrId}.png`);
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);
        
        toast.success("QR code downloaded successfully");
      } else {
        toast.error("QR code not found");
      }
    } catch (error) {
      console.error("Error downloading QR:", error);
      toast.error("Failed to download QR code");
    }
  };

  const handleDownloadFromModal = () => {
    if (qrViewDialog.qrImage) {
      const link = document.createElement('a');
      link.href = qrViewDialog.qrImage;
      link.setAttribute('download', `QR_${qrViewDialog.staticQrId}.png`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success("QR code downloaded successfully");
    }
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
          border: "1px solid rgba(255,255,255,0.2)"
        }}
      >
        <Box sx={{ textAlign: "center", mb: 3 }}>
          <Typography
            variant="h3"
            sx={{ 
              fontWeight: 700, 
              background: "linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              mb: 1
            }}
          >
            PinnacleQR Management
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Manage your QR code applications with ease
          </Typography>
        </Box>

        {loading && (
          <Box display="flex" justifyContent="center" mb={2}>
            <CircularProgress />
          </Box>
        )}

        {/* QR Status Section - Hide for ADMIN users and only show Apply button if QR is not present */}
        {qrStatus && userType !== "ADMIN" && (
          <Grid container spacing={3} style={{ marginBottom: "2rem" }}>
            <Grid item xs={12}>
              <Card 
                elevation={4}
                sx={{
                  borderRadius: "16px",
                  background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "white",
                  position: "relative",
                  overflow: "hidden",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: "rgba(255,255,255,0.1)",
                    backdropFilter: "blur(10px)"
                  }
                }}
              >
                <CardContent sx={{ position: "relative", zIndex: 1 }}>
                  <Grid container alignItems="center" spacing={3}>
                    <Grid item>
                      <Box
                        sx={{
                          p: 2,
                          borderRadius: "50%",
                          background: "rgba(255,255,255,0.2)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        }}
                      >
                        <QrCode2 fontSize="large" sx={{ color: "white" }} />
                      </Box>
                    </Grid>
                    <Grid item xs>
                      <Typography variant="h5" sx={{ fontWeight: 600, mb: 1 }}>
                        QR Code Status
                      </Typography>
                      <Typography variant="body1" sx={{ opacity: 0.9 }}>
                        {qrStatus.message}
                      </Typography>
                    </Grid>
                    {!qrStatus.isPresent && (
                      <Grid item>
                        <Button
                          variant="contained"
                          size="large"
                          onClick={applyForQr}
                          disabled={loading}
                          startIcon={<QrCode2 />}
                          sx={{
                            background: "rgba(255,255,255,0.2)",
                            backdropFilter: "blur(10px)",
                            border: "1px solid rgba(255,255,255,0.3)",
                            color: "white",
                            fontWeight: 600,
                            px: 3,
                            py: 1.5,
                            borderRadius: "12px",
                            "&:hover": {
                              background: "rgba(255,255,255,0.3)",
                              transform: "translateY(-2px)",
                              boxShadow: "0 8px 25px rgba(0,0,0,0.2)"
                            },
                            transition: "all 0.3s ease"
                          }}
                        >
                          Apply for QR Code
                        </Button>
                      </Grid>
                    )}
                  </Grid>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        )}

        {/* Filters Section - Only for Admin */}
        {userType === "ADMIN" && (
          <Card 
            elevation={2} 
            sx={{ 
              mb: 3, 
              borderRadius: "16px",
              background: "rgba(255,255,255,0.9)",
              backdropFilter: "blur(10px)"
            }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: "primary.main" }}>
                <FilterList sx={{ mr: 1, verticalAlign: "middle" }} />
                Filter Applications
              </Typography>
              <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={statusFilter}
                  onChange={handleStatusFilterChange}
                  label="Status"
                >
                  <MenuItem value="PENDING">PENDING</MenuItem>
                  <MenuItem value="APPROVED">APPROVED</MenuItem>
                  <MenuItem value="REJECTED">REJECTED</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="Search by Name"
                value={searchBy}
                onChange={(e) => setSearchBy(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    setCurrentPage(0);
                    fetchAppliedQrList();
                  }
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="From Date"
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <TextField
                fullWidth
                label="To Date"
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    )}

    {/* Applied QR List Table */}
    <Card elevation={3} sx={{ borderRadius: "16px", overflow: "hidden" }}>
      <Box sx={{ p: 2, background: "linear-gradient(90deg, #667eea 0%, #764ba2 100%)", color: "white" }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Applied QR Code List
        </Typography>
      </Box>
      <TableContainer>
      <Table>
        <TableHead>
          <TableRow sx={{ background: "rgba(102, 126, 234, 0.1)" }}>
            <TableCell sx={{ fontWeight: 600, color: "primary.main" }}>ID</TableCell>
            <TableCell sx={{ fontWeight: 600, color: "primary.main" }}>User ID</TableCell>
            {userType !== "ADMIN" && (
              <>
            <TableCell sx={{ fontWeight: 600, color: "primary.main" }}>Approved By</TableCell>
            <TableCell sx={{ fontWeight: 600, color: "primary.main" }}>QR ID</TableCell>
              </>
            )}
            <TableCell sx={{ fontWeight: 600, color: "primary.main" }}>Applied Date</TableCell>
            <TableCell sx={{ fontWeight: 600, color: "primary.main" }}>Status</TableCell>
            <TableCell sx={{ fontWeight: 600, color: "primary.main" }}>QR Status</TableCell>
            <TableCell sx={{ fontWeight: 600, color: "primary.main" }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {appliedQrList.length > 0 ? (
            appliedQrList.map((qr) => (
              <TableRow key={qr.id}>
                <TableCell>{qr.id}</TableCell>
                <TableCell>{qr.userId || 'N/A'}</TableCell>
                {/* <TableCell>
                  {qr.user ? `${qr.user.firstName || ''} ${qr.user.middleName || ""} ${
                    qr.user.lastName || ''
                  }`.trim() : 'N/A'}
                </TableCell> */}
                {/* <TableCell>{qr.user?.mobileNumber || 'N/A'}</TableCell> */}
                {/* <TableCell>{qr.user?.bussinessName || 'N/A'}</TableCell> */}
                {userType !== "ADMIN" && (
                <>
                <TableCell>{qr.approvedById || 'N/A'}</TableCell>
                <TableCell>{qr.staticQrId || 'N/A'}</TableCell>
                </>
                )}
                <TableCell>{formatDate(qr.createdAt)}</TableCell>
                <TableCell>{getStatusChip(qr.status)}</TableCell>
                <TableCell>{getStatusChip(qr.qrStatus)}</TableCell>
                <TableCell>
                  {userType === "ADMIN" ? (
                    // Admin actions
                    qr.status === "PENDING" && (
                      <Box display="flex" gap={1}>
                        <Button
                          size="small"
                          variant="contained"
                          color="success"
                          onClick={() =>
                            setApproveRejectDialog({
                              open: true,
                              action: "APPROVE",
                              qrId: qr.id,
                              rejectionReason: "",
                            })
                          }
                        >
                          Approve
                        </Button>
                        <Button
                          size="small"
                          variant="contained"
                          color="error"
                          onClick={() =>
                            setApproveRejectDialog({
                              open: true,
                              action: "REJECT",
                              qrId: qr.id,
                              rejectionReason: "",
                            })
                          }
                        >
                          Reject
                        </Button>
                      </Box>
                    )
                  ) : (
                    // User actions - View and Download for approved QRs
                    qr.status === "APPROVED" && qr.qrStatus === "ACTIVE" && (
                      <Box display="flex" gap={1}>
                        <Button
                          size="small"
                          variant="outlined"
                          color="primary"
                          startIcon={<Visibility />}
                          onClick={() => handleViewQR(qr.staticQrId)}
                        >
                          View
                        </Button>
                        <Button
                          size="small"
                          variant="contained"
                          color="primary"
                          startIcon={<Download />}
                          onClick={() => handleDownloadQR(qr.staticQrId)}
                        >
                          Download
                        </Button>
                      </Box>
                    )
                  )}
                </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={8}
                    align="center"
                  >
                    <Typography color="textSecondary">
                      No QR applications found
                    </Typography>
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
        onPageChange={handlePageChange}
        rowsPerPage={pageSize}
        onRowsPerPageChange={handlePageSizeChange}
        rowsPerPageOptions={[5, 10, 25, 50]}
      />

      {/* Approve/Reject Dialog */}
      <Dialog
        open={approveRejectDialog.open}
        onClose={() =>
          setApproveRejectDialog({
            open: false,
            action: "",
            qrId: null,
            rejectionReason: "",
          })
        }
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          {approveRejectDialog.action === "APPROVE" ? "Approve" : "Reject"} QR
          Application
        </DialogTitle>
        <DialogContent>
          <Typography gutterBottom>
            Are you sure you want to {approveRejectDialog.action.toLowerCase()}{" "}
            this QR application?
          </Typography>
          {approveRejectDialog.action === "REJECT" && (
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Rejection Reason"
              value={approveRejectDialog.rejectionReason}
              onChange={(e) =>
                setApproveRejectDialog({
                  ...approveRejectDialog,
                  rejectionReason: e.target.value,
                })
              }
              style={{ marginTop: "1rem" }}
              required
            />
          )}
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() =>
              setApproveRejectDialog({
                open: false,
                action: "",
                qrId: null,
                rejectionReason: "",
              })
            }
          >
            Cancel
          </Button>
          <Button
            onClick={handleApproveReject}
            variant="contained"
            color={
              approveRejectDialog.action === "APPROVE" ? "success" : "error"
            }
            disabled={
              approveRejectDialog.action === "REJECT" &&
              !approveRejectDialog.rejectionReason.trim()
            }
          >
            {approveRejectDialog.action === "APPROVE" ? "Approve" : "Reject"}
          </Button>
        </DialogActions>
      </Dialog>

      {/* QR View Dialog */}
      <Dialog
        open={qrViewDialog.open}
        onClose={() =>
          setQrViewDialog({
            open: false,
            qrImage: "",
            staticQrId: "",
          })
        }
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          QR Code - {qrViewDialog.staticQrId}
        </DialogTitle>
        <DialogContent>
          <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
            {qrViewDialog.qrImage && (
              <img
                src={qrViewDialog.qrImage}
                alt="QR Code"
                style={{
                  maxWidth: "100%",
                  height: "auto",
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  padding: "16px",
                  backgroundColor: "white",
                }}
              />
            )}
            <Typography variant="body2" color="textSecondary" align="center">
              Scan this QR code to make payments
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() =>
              setQrViewDialog({
                open: false,
                qrImage: "",
                staticQrId: "",
              })
            }
          >
            Close
          </Button>
          <Button
            onClick={handleDownloadFromModal}
            variant="contained"
            color="primary"
            startIcon={<Download />}
          >
            Download
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  </Box>
);
}
export default ApplySetuQR;
