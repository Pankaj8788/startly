import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Chip,
  IconButton,
  TextField,
  InputAdornment,
  Card,
  CardContent,
  Container,
  Skeleton,
  Alert,
  Tooltip,
  useTheme,
  alpha,
  Grid,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress
} from '@mui/material';
import {
  Search as SearchIcon,
  Refresh as RefreshIcon,
  QrCode as QrCodeIcon,
  Person as PersonIcon,
  CalendarToday as CalendarIcon,
  Visibility as ViewIcon,
  Download as DownloadIcon,
  FilterList as FilterIcon,
  ToggleOn as ToggleOnIcon,
  ToggleOff as ToggleOffIcon,
  Edit as EditIcon
} from '@mui/icons-material';
import { format } from 'date-fns';

const AllStaticQRList = () => {
  const [qrList, setQrList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [selectedQR, setSelectedQR] = useState(null);
  const [qrDialogOpen, setQrDialogOpen] = useState(false);
  const [qrImageLoading, setQrImageLoading] = useState(false);
  const [statusUpdateLoading, setStatusUpdateLoading] = useState({});
  const [confirmDialog, setConfirmDialog] = useState({ open: false, qr: null, newStatus: '' });
  const theme = useTheme();

  // Fetch QR list from API
  const fetchQRList = async (pageNum = 0, pageSize = 10, search = '') => {
    try {
      setLoading(true);
      setError('');
      
      const jwtToken = sessionStorage.getItem("jwtToken");
      if (!jwtToken) {
        throw new Error("JWT token not found. Please login again.");
      }

      // Build URL with pagination parameters
      let url = `https://testapi.ipaisa.co.in/myapp/auth/setu/getAllStaticQr?page=${pageNum}&size=${pageSize}`;
      if (search) {
        url += `&search=${encodeURIComponent(search)}`;
      }

      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${jwtToken}`,
          'Content-Type': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch QR list: ${response.statusText}`);
      }

      const data = await response.json();
      
      if (data.statusCode === 'OK' && data.body) {
        setQrList(data.body.data || []);
        setTotalElements(data.body.totalElements || 0);
        setTotalPages(data.body.totalPages || 0);
      } else {
        throw new Error(data.body?.message || 'Failed to fetch QR list');
      }
    } catch (err) {
      setError(err.message || 'An error occurred while fetching QR list');
      setQrList([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch QR details for viewing
  const fetchQRDetails = async (qrId) => {
    try {
      setQrImageLoading(true);
      const jwtToken = sessionStorage.getItem("jwtToken");
      
      const response = await fetch(
        `https://testapi.ipaisa.co.in/myapp/auth/setu/getSetuStaticQrById?qrId=${qrId}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          }
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch QR details');
      }

      const data = await response.json();
      return data.body;
    } catch (err) {
      console.error('Error fetching QR details:', err);
      return null;
    } finally {
      setQrImageLoading(false);
    }
  };

  // Handle view QR
  const handleViewQR = async (qr) => {
    setSelectedQR(qr);
    setQrDialogOpen(true);
    
    // Fetch full QR details if needed
    const qrDetails = await fetchQRDetails(qr.id);
    if (qrDetails) {
      setSelectedQR({ ...qr, ...qrDetails });
    }
  };

  // Handle page change
  const handleChangePage = (event, newPage) => {
    setPage(newPage);
    fetchQRList(newPage, rowsPerPage, searchTerm);
  };

  // Handle rows per page change
  const handleChangeRowsPerPage = (event) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    setRowsPerPage(newRowsPerPage);
    setPage(0);
    fetchQRList(0, newRowsPerPage, searchTerm);
  };

  // Handle search
  const handleSearch = (event) => {
    const value = event.target.value;
    setSearchTerm(value);
    setPage(0);
    
    // Debounce search
    const timeoutId = setTimeout(() => {
      fetchQRList(0, rowsPerPage, value);
    }, 500);

    return () => clearTimeout(timeoutId);
  };

  // Handle refresh
  const handleRefresh = () => {
    setPage(0);
    setSearchTerm('');
    fetchQRList(0, rowsPerPage, '');
  };

  // Update QR status function
  const updateQRStatus = async (qrId, newStatus) => {
    try {
      setStatusUpdateLoading(prev => ({ ...prev, [qrId]: true }));
      const jwtToken = sessionStorage.getItem("jwtToken");
      
      if (!jwtToken) {
        throw new Error("JWT token not found. Please login again.");
      }

      const response = await fetch(
        `https://testapi.ipaisa.co.in/myapp/auth/setu/updateStaticQrStatus?qrId=${qrId}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${jwtToken}`,
            'Content-Type': 'application/json'
          },
          body: ''
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to update status: ${response.statusText}`);
      }

      const data = await response.json();
      
      if (data.statusCode === 'OK') {
        // Update local state
        setQrList(prevList => 
          prevList.map(qr => 
            qr.id === qrId 
              ? { ...qr, status: qr.status === 'active' ? 'inactive' : 'active' }
              : qr
          )
        );
        
        // Show success message
        setError('');
      } else {
        throw new Error(data.body?.message || 'Failed to update status');
      }
    } catch (err) {
      setError(err.message || 'Failed to update QR status');
    } finally {
      setStatusUpdateLoading(prev => ({ ...prev, [qrId]: false }));
      setConfirmDialog({ open: false, qr: null, newStatus: '' });
    }
  };

  // Handle status toggle with confirmation
  const handleStatusToggle = (qr) => {
    const newStatus = qr.status === 'active' ? 'inactive' : 'active';
    setConfirmDialog({ 
      open: true, 
      qr: qr, 
      newStatus: newStatus 
    });
  };

  // Download QR function with user details
  const downloadQR = async (qr) => {
    try {
      const qrDetails = await fetchQRDetails(qr.id);
      if (!qrDetails || !qrDetails.qrCode) {
        setError('QR code not available for download');
        return;
      }

      // Create canvas to combine QR code with user details
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      
      // Set canvas size
      canvas.width = 400;
      canvas.height = 550;
      
      // Fill white background
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Add border
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 2;
      ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);
      
      // Add header
      ctx.fillStyle = '#667eea';
      ctx.fillRect(20, 20, canvas.width - 40, 60);
      
      // Add title
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 20px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('iPaisa Static QR Code', canvas.width / 2, 55);
      
      // Add user details
      ctx.fillStyle = '#2d3748';
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'left';
      ctx.fillText('User Details:', 30, 120);
      
      ctx.fillStyle = '#4a5568';
      ctx.font = '14px Arial';
      ctx.fillText(`Name: ${qr.userName}`, 30, 145);
      ctx.fillText(`User ID: ${qr.userId}`, 30, 165);
      ctx.fillText(`Status: ${qr.status?.toUpperCase()}`, 30, 185);
      ctx.fillText(`Created: ${formatDate(qr.createdAt)}`, 30, 205);
      
      // Create QR image
      const qrImg = new Image();
      qrImg.onload = () => {
        // Draw QR code centered
        const qrSize = 250;
        const qrX = (canvas.width - qrSize) / 2;
        const qrY = 260;
        
        // Add QR background
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(qrX - 10, qrY - 10, qrSize + 20, qrSize + 20);
        ctx.strokeStyle = '#e2e8f0';
        ctx.lineWidth = 1;
        ctx.strokeRect(qrX - 10, qrY - 10, qrSize + 20, qrSize + 20);
        
        // Draw QR code
        ctx.drawImage(qrImg, qrX, qrY, qrSize, qrSize);
        
        // Convert canvas to blob and download
        canvas.toBlob((blob) => {
          const url = URL.createObjectURL(blob);
          const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
          const filename = `iPaisa_Static_QR_${qr.userId}_${qr.userName.replace(/\s+/g, '_')}_${timestamp}.png`;
          
          const link = document.createElement('a');
          link.href = url;
          link.download = filename;
          link.style.display = 'none';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
        }, 'image/png');
      };
      
      qrImg.src = `data:image/png;base64,${qrDetails.qrCode}`;
      
    } catch (err) {
      setError('Failed to download QR code with details');
    }
  };

  // Format date
  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'MMM dd, yyyy HH:mm');
    } catch {
      return 'Invalid Date';
    }
  };

  // Get status color
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'success';
      case 'inactive':
        return 'error';
      case 'pending':
        return 'warning';
      default:
        return 'default';
    }
  };

  // Filter data based on search
  const filteredData = qrList.filter(qr =>
    qr.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    qr.userId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    qr.id?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    fetchQRList();
  }, []);

  return (
    <Box sx={{ 
      minHeight: '100vh',
      backgroundColor: '#f8fafc',
      py: 4,
      marginTop: '3%',
    }}>
      <Container maxWidth="xl">
        {/* Header Section */}
        <Box sx={{ mb: 4 }}>
          <Typography 
            variant="h4" 
            component="h1" 
            gutterBottom 
            sx={{ 
              fontWeight: '700', 
              color: '#1a202c',
              mb: 1,
              display: 'flex',
              alignItems: 'center',
              gap: 2
            }}
          >
            <QrCodeIcon sx={{ fontSize: 40, color: '#667eea' }} />
            Static QR Codes Management
          </Typography>
          <Typography variant="h6" sx={{ color: '#718096', mb: 3 }}>
            Manage and monitor all static QR codes in the system
          </Typography>

          {/* Stats Cards */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                borderRadius: 3
              }}>
                <CardContent>
                  <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
                    {totalElements}
                  </Typography>
                  <Typography variant="body2">Total QR Codes</Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card sx={{ 
                background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
                color: 'white',
                borderRadius: 3
              }}>
                <CardContent>
                  <Typography variant="h4" sx={{ fontWeight: 'bold', mb: 1 }}>
                    {qrList.filter(qr => qr.status === 'active').length}
                  </Typography>
                  <Typography variant="body2">Active QR Codes</Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>

        {/* Error Display */}
        {error && (
          <Alert 
            severity="error" 
            sx={{ mb: 3, borderRadius: 3 }}
            onClose={() => setError('')}
          >
            {error}
          </Alert>
        )}

        {/* Main Content Card */}
        <Card sx={{ 
          borderRadius: 4, 
          boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
          border: '1px solid',
          borderColor: alpha(theme.palette.primary.main, 0.1)
        }}>
          <CardContent sx={{ p: 0 }}>
            {/* Search and Actions Bar */}
            <Box sx={{ 
              p: 3, 
              borderBottom: '1px solid #e2e8f0',
              background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)'
            }}>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    placeholder="Search by User Name, User ID, or QR ID..."
                    value={searchTerm}
                    onChange={handleSearch}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon sx={{ color: '#718096' }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 3,
                        backgroundColor: 'white',
                        '&:hover': {
                          backgroundColor: '#f7fafc',
                        }
                      }
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end' }}>
                    <Tooltip title="Refresh Data">
                      <IconButton 
                        onClick={handleRefresh}
                        sx={{ 
                          backgroundColor: 'white',
                          border: '1px solid #e2e8f0',
                          borderRadius: 2,
                          '&:hover': {
                            backgroundColor: '#f7fafc',
                            borderColor: '#cbd5e0'
                          }
                        }}
                      >
                        <RefreshIcon />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </Grid>
              </Grid>
            </Box>

            {/* Table Container */}
            <TableContainer>
              <Table stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ 
                      fontWeight: 'bold', 
                      backgroundColor: '#f7fafc',
                      color: '#2d3748',
                      fontSize: '0.95rem'
                    }}>
                      QR ID
                    </TableCell>
                    <TableCell sx={{ 
                      fontWeight: 'bold', 
                      backgroundColor: '#f7fafc',
                      color: '#2d3748',
                      fontSize: '0.95rem'
                    }}>
                      User Details
                    </TableCell>
                    <TableCell sx={{ 
                        fontWeight: 'bold', 
                        backgroundColor: '#f7fafc',
                        color: '#2d3748',
                        fontSize: '0.95rem'
                    }}>
                      Created Date
                    </TableCell>
                        <TableCell sx={{ 
                          fontWeight: 'bold', 
                          backgroundColor: '#f7fafc',
                          color: '#2d3748',
                          fontSize: '0.95rem'
                        }}>
                          Status
                        </TableCell>
                    <TableCell sx={{ 
                      fontWeight: 'bold', 
                      backgroundColor: '#f7fafc',
                      color: '#2d3748',
                      fontSize: '0.95rem',
                      textAlign: 'center'
                    }}>
                      Actions
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {loading ? (
                    // Loading skeleton
                    Array.from(new Array(rowsPerPage)).map((_, index) => (
                      <TableRow key={index}>
                        <TableCell><Skeleton variant="text" width="80%" /></TableCell>
                        <TableCell><Skeleton variant="text" width="90%" /></TableCell>
                        <TableCell><Skeleton variant="rectangular" width={80} height={24} /></TableCell>
                        <TableCell><Skeleton variant="text" width="70%" /></TableCell>
                        <TableCell><Skeleton variant="rectangular" width={100} height={32} /></TableCell>
                      </TableRow>
                    ))
                  ) : filteredData.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={5} sx={{ textAlign: 'center', py: 6 }}>
                        <Box sx={{ 
                          display: 'flex', 
                          flexDirection: 'column', 
                          alignItems: 'center',
                          color: '#718096'
                        }}>
                          <QrCodeIcon sx={{ fontSize: 64, mb: 2, opacity: 0.5 }} />
                          <Typography variant="h6" sx={{ mb: 1 }}>
                            No QR Codes Found
                          </Typography>
                          <Typography variant="body2">
                            {searchTerm ? 'Try adjusting your search criteria' : 'No static QR codes have been generated yet'}
                          </Typography>
                        </Box>
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredData.map((qr, index) => (
                      <TableRow 
                        key={qr.id} 
                        hover
                        sx={{
                          '&:hover': {
                            backgroundColor: alpha(theme.palette.primary.main, 0.04),
                          },
                          '&:nth-of-type(even)': {
                            backgroundColor: '#fafafa',
                          }
                        }}
                      >
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <QrCodeIcon sx={{ color: '#667eea', fontSize: 20 }} />
                            <Typography 
                              variant="body2" 
                              sx={{ 
                                fontFamily: 'monospace',
                                fontWeight: 'bold',
                                color: '#4a5568'
                              }}
                            >
                              {qr.id}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <PersonIcon sx={{ color: '#718096', fontSize: 18 }} />
                            <Box>
                              <Typography variant="body2" sx={{ fontWeight: '600', color: '#2d3748' }}>
                                {qr.userName}
                              </Typography>
                              <Typography variant="caption" sx={{ color: '#718096' }}>
                                ID: {qr.userId}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <CalendarIcon sx={{ color: '#718096', fontSize: 16 }} />
                            <Typography variant="body2" sx={{ color: '#4a5568' }}>
                              {formatDate(qr.createdAt)}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Chip 
                              label={qr.status?.toUpperCase() || 'UNKNOWN'}
                              color={getStatusColor(qr.status)}
                              size="small"
                              sx={{ 
                                fontWeight: 'bold',
                                textTransform: 'uppercase',
                                fontSize: '0.75rem'
                              }}
                            />
                            <Tooltip title={`${qr.status === 'active' ? 'Deactivate' : 'Activate'} QR Code`}>
                              <IconButton 
                                size="medium"
                                onClick={() => handleStatusToggle(qr)}
                                disabled={statusUpdateLoading[qr.id]}
                                sx={{ 
                                  backgroundColor: qr.status === 'active' 
                                    ? alpha(theme.palette.warning.main, 0.15)
                                    : alpha(theme.palette.success.main, 0.15),
                                  color: qr.status === 'active' ? 'warning.main' : 'success.main',
                                  border: '2px solid',
                                  borderColor: qr.status === 'active' ? 'warning.main' : 'success.main',
                                  width: 40,
                                  height: 40,
                                  '&:hover': {
                                    backgroundColor: qr.status === 'active'
                                      ? alpha(theme.palette.warning.main, 0.25)
                                      : alpha(theme.palette.success.main, 0.25),
                                    transform: 'scale(1.05)'
                                  },
                                  '&:disabled': {
                                    opacity: 0.6
                                  },
                                  transition: 'all 0.2s ease'
                                }}
                              >
                                {statusUpdateLoading[qr.id] ? (
                                  <CircularProgress size={20} />
                                ) : qr.status === 'active' ? (
                                  <ToggleOffIcon sx={{ fontSize: 24 }} />
                                ) : (
                                  <ToggleOnIcon sx={{ fontSize: 24 }} />
                                )}
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Tooltip title="View QR Code">
                              <IconButton 
                                size="small"
                                onClick={() => handleViewQR(qr)}
                                sx={{ 
                                  backgroundColor: alpha(theme.palette.primary.main, 0.1),
                                  color: 'primary.main',
                                  '&:hover': {
                                    backgroundColor: alpha(theme.palette.primary.main, 0.2),
                                  }
                                }}
                              >
                                <ViewIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                            <Tooltip title="Download QR Code">
                              <IconButton 
                                size="small"
                                onClick={() => downloadQR(qr)}
                                sx={{ 
                                  backgroundColor: alpha(theme.palette.success.main, 0.1),
                                  color: 'success.main',
                                  '&:hover': {
                                    backgroundColor: alpha(theme.palette.success.main, 0.2),
                                  }
                                }}
                              >
                                <DownloadIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>

            {/* Pagination */}
            <Box sx={{ 
              borderTop: '1px solid #e2e8f0',
              backgroundColor: '#f7fafc'
            }}>
              <TablePagination
                rowsPerPageOptions={[5, 10, 25, 50]}
                component="div"
                count={totalElements}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                sx={{
                  '& .MuiTablePagination-toolbar': {
                    paddingLeft: 3,
                    paddingRight: 3,
                  },
                  '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
                    fontWeight: '600',
                    color: '#4a5568'
                  }
                }}
              />
            </Box>
          </CardContent>
        </Card>

        {/* QR Code View Dialog */}
        <Dialog 
          open={qrDialogOpen} 
          onClose={() => setQrDialogOpen(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 4,
              boxShadow: '0 20px 60px rgba(0,0,0,0.15)'
            }
          }}
        >
          <DialogTitle sx={{ 
            textAlign: 'center',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            fontWeight: 'bold'
          }}>
            <QrCodeIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
            Static QR Code Details
          </DialogTitle>
          <DialogContent sx={{ p: 4, textAlign: 'center' }}>
            {selectedQR && (
              <Box>
                {/* User Info */}
                <Box sx={{ mb: 3, p: 2, backgroundColor: '#f7fafc', borderRadius: 2 }}>
                  <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#2d3748', mb: 1 }}>
                    {selectedQR.userName}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#718096' }}>
                    User ID: {selectedQR.userId}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#718096' }}>
                    QR ID: {selectedQR.id}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#718096' }}>
                    Created: {formatDate(selectedQR.createdAt)}
                  </Typography>
                  <Chip 
                    label={selectedQR.status?.toUpperCase()}
                    color={getStatusColor(selectedQR.status)}
                    size="small"
                    sx={{ mt: 1 }}
                  />
                </Box>

                {/* QR Code Display */}
                {qrImageLoading ? (
                  <Box sx={{ py: 4 }}>
                    <CircularProgress size={40} />
                    <Typography variant="body2" sx={{ mt: 2, color: '#718096' }}>
                      Loading QR Code...
                    </Typography>
                  </Box>
                ) : selectedQR.qrCode ? (
                  <Box sx={{ 
                    p: 3,
                    background: 'white',
                    borderRadius: 3,
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    border: '1px solid #e2e8f0',
                    mb: 3,
                    display: 'inline-block'
                  }}>
                    <img 
                      src={`data:image/png;base64,${selectedQR.qrCode}`}
                      alt="QR Code"
                      style={{
                        width: '200px',
                        height: '200px',
                        objectFit: 'contain'
                      }}
                    />
                  </Box>
                ) : (
                  <Typography variant="body2" sx={{ color: '#718096', py: 4 }}>
                    QR Code not available
                  </Typography>
                )}
              </Box>
            )}
          </DialogContent>
          <DialogActions sx={{ p: 3, justifyContent: 'center', gap: 2 }}>
            {selectedQR?.qrCode && (
              <Button
                variant="contained"
                startIcon={<DownloadIcon />}
                onClick={() => downloadQR(selectedQR)}
                sx={{
                  background: 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
                  borderRadius: 2,
                  px: 3
                }}
              >
                Download
              </Button>
            )}
            <Button 
              onClick={() => setQrDialogOpen(false)}
              variant="outlined"
              sx={{ borderRadius: 2, px: 3 }}
            >
              Close
            </Button>
          </DialogActions>
        </Dialog>

        {/* Status Update Confirmation Dialog */}
        <Dialog 
          open={confirmDialog.open} 
          onClose={() => setConfirmDialog({ open: false, qr: null, newStatus: '' })}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: 4,
              boxShadow: '0 20px 60px rgba(0,0,0,0.15)'
            }
          }}
        >
          <DialogTitle sx={{ 
            textAlign: 'center',
            background: confirmDialog.newStatus === 'active' 
              ? 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)'
              : 'linear-gradient(135deg, #ed8936 0%, #dd6b20 100%)',
            color: 'white',
            fontWeight: 'bold'
          }}>
            <EditIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
            {confirmDialog.newStatus === 'active' ? 'Activate' : 'Deactivate'} QR Code
          </DialogTitle>
          <DialogContent sx={{ p: 4, textAlign: 'center' }}>
            {confirmDialog.qr && (
              <Box>
                <Typography variant="h6" sx={{ mb: 2, color: '#2d3748' }}>
                  Are you sure you want to {confirmDialog.newStatus === 'active' ? 'activate' : 'deactivate'} this QR code?
                </Typography>
                
                <Box sx={{ p: 3, backgroundColor: '#f7fafc', borderRadius: 2, mb: 3 }}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold', color: '#2d3748', mb: 1 }}>
                    {confirmDialog.qr.userName}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#718096' }}>
                    User ID: {confirmDialog.qr.userId}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#718096' }}>
                    Current Status: 
                    <Chip 
                      label={confirmDialog.qr.status?.toUpperCase()}
                      color={getStatusColor(confirmDialog.qr.status)}
                      size="small"
                      sx={{ ml: 1 }}
                    />
                  </Typography>
                </Box>
                
                <Typography variant="body2" sx={{ color: '#718096' }}>
                  This will change the status to: 
                  <Chip 
                    label={confirmDialog.newStatus?.toUpperCase()}
                    color={getStatusColor(confirmDialog.newStatus)}
                    size="small"
                    sx={{ ml: 1 }}
                  />
                </Typography>
              </Box>
            )}
          </DialogContent>
          <DialogActions sx={{ p: 3, justifyContent: 'center', gap: 2 }}>
            <Button
              variant="contained"
              onClick={() => updateQRStatus(confirmDialog.qr.id, confirmDialog.newStatus)}
              disabled={statusUpdateLoading[confirmDialog.qr?.id]}
              sx={{
                background: confirmDialog.newStatus === 'active'
                  ? 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)'
                  : 'linear-gradient(135deg, #ed8936 0%, #dd6b20 100%)',
                borderRadius: 2,
                px: 3
              }}
            >
              {statusUpdateLoading[confirmDialog.qr?.id] ? (
                <CircularProgress size={20} sx={{ mr: 1 }} />
              ) : null}
              {confirmDialog.newStatus === 'active' ? 'Activate' : 'Deactivate'}
            </Button>
            <Button 
              onClick={() => setConfirmDialog({ open: false, qr: null, newStatus: '' })}
              variant="outlined"
              sx={{ borderRadius: 2, px: 3 }}
            >
              Cancel
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </Box>
  );
};

export default AllStaticQRList;
