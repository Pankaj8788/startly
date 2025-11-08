import React, { useEffect, useState } from "react";
import {
    Box,
    Typography,
    Paper,
    Grid,
    Divider,
    Avatar,
    Stack,
    Button,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    CircularProgress,
    Chip,
    Alert,
    Card,
    CardContent,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    TableContainer
} from "@mui/material";
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import HotelIcon from "@mui/icons-material/Hotel";
import PersonIcon from "@mui/icons-material/Person";
import ReceiptIcon from "@mui/icons-material/Receipt";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import StarIcon from "@mui/icons-material/Star";
import InfoIcon from "@mui/icons-material/Info";
import DownloadIcon from "@mui/icons-material/Download";
import CancelIcon from "@mui/icons-material/Cancel";
import { styled } from "@mui/material/styles";

// Styled Components (No Changes)
const StyledAccordion = styled(Accordion)(({ theme }) => ({
    marginBottom: theme.spacing(2),
    boxShadow: '0 4px 12px 0 rgba(0,0,0,0.05)',
    '&:before': { display: 'none' },
}));

const StyledAccordionSummary = styled(AccordionSummary)(({ theme }) => ({
    backgroundColor: '#667eea',
    color: 'white',
    borderRadius: theme.shape.borderRadius,
    '& .MuiAccordionSummary-content': { marginLeft: theme.spacing(1) },
}));

const StyledPaper = styled(Paper)(({ theme }) => ({
    padding: theme.spacing(3),
    marginBottom: theme.spacing(3),
    borderRadius: theme.shape.borderRadius * 2,
    border: `1px solid ${theme.palette.divider}`,
}));

const HotelBookingReport = () => {
    const [bookingTransactions, setBookingTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // State for accordion and fetched details
    const [expanded, setExpanded] = useState(false);
    const [bookingDetails, setBookingDetails] = useState({});
    const [detailsLoading, setDetailsLoading] = useState({});
    const [cancellations, setCancellations] = useState([]);
    const [cancellationsLoading, setCancellationsLoading] = useState(true);

    // Fetch initial list of bookings
    useEffect(() => {
        const fetchBookingTransactions = async () => {
            // ... (previous implementation is correct)
            try {
                const jwtToken = sessionStorage.getItem('jwtToken');
                if (!jwtToken) throw new Error("No JWT token found.");
                const response = await fetch('https://testapi.ipaisa.co.in/myapp/hotels/hotelbookingtransactions', {
                    headers: { 'Authorization': `Bearer ${jwtToken}` }
                });
                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                const data = await response.json();
                setBookingTransactions(Array.isArray(data) ? data : []);
            } catch (e) {
                setError(e.message);
            } finally {
                setLoading(false);
            }
        };
        fetchBookingTransactions();
        fetchCancellations();
    }, []);

    // Fetch detailed data for a specific booking
    const fetchBookingDetails = async (bookingId) => {
        setDetailsLoading(prev => ({ ...prev, [bookingId]: true }));
        try {
            const jwtToken = sessionStorage.getItem('jwtToken');
            if (!jwtToken) throw new Error("No JWT token found.");

            const response = await fetch('https://testapi.ipaisa.co.in/myapp/hotels/hotelbookingdetailsraw', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${jwtToken}`
                },
                body: JSON.stringify({ bookingId })
            });

            if (!response.ok) throw new Error(`Failed to fetch details: ${response.status}`);
            const data = await response.json();
            if (data.GetBookingDetailResult.Error.ErrorCode !== 0) {
                throw new Error(data.GetBookingDetailResult.Error.ErrorMessage || "An error occurred while fetching details.");
            }
            setBookingDetails(prev => ({ ...prev, [bookingId]: data }));
        } catch (error) {
            console.error('Error fetching booking details:', error);
            // Optionally, set an error state for this specific accordion
            setBookingDetails(prev => ({ ...prev, [bookingId]: { error: error.message } }));
        } finally {
            setDetailsLoading(prev => ({ ...prev, [bookingId]: false }));
        }
    };

    // Handle accordion open/close
    const handleAccordionChange = (bookingId) => (event, isExpanded) => {
        setExpanded(isExpanded ? bookingId : false);
        if (isExpanded) {
            fetchBookingDetails(bookingId);
        }
    };
    const fetchCancellations = async () => {
        try {
            setCancellationsLoading(true);
            const jwtToken = sessionStorage.getItem('jwtToken');
            if (!jwtToken) {
                throw new Error("No JWT token found in sessionStorage.");
            }

            const response = await fetch('https://testapi.ipaisa.co.in/myapp/hotel/cancellations/report?page=1&size=10', {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${jwtToken}`
                }
            });

            if (!response.ok) {
                throw new Error(`Failed to fetch cancellations: ${response.status} - ${response.statusText}`);
            }

            const data = await response.json();
            console.log('Cancellations API Response:', data);

            if (data && data.status === "success" && data.cancellations) {
                setCancellations(data.cancellations);
            } else {
                setCancellations([]);
            }

            setCancellationsLoading(false);
        } catch (error) {
            console.error('Error fetching cancellations:', error);
            setCancellations([]);
            setCancellationsLoading(false);
        }
    };
    // Handlers for buttons (can be adapted later if needed)
    const handleDownloadInvoice = (details) => {
        const doc = new jsPDF();

        doc.setFontSize(18);
        doc.text("Hotel Booking Invoice", 14, 20);

        doc.setFontSize(12);
        doc.text(`Invoice No: ${details.InvoiceNo || 'N/A'}`, 14, 30);
        doc.text(`Booking ID: ${details.BookingId || 'N/A'}`, 14, 37);
        doc.text(`Confirmation No: ${details.ConfirmationNo || 'N/A'}`, 14, 44);
        doc.text(`Booking Ref No: ${details.BookingRefNo || 'N/A'}`, 14, 51);
        doc.text(`Hotel Name: ${details.HotelName || 'N/A'}`, 14, 58);
        doc.text(`City: ${details.City || 'N/A'}`, 14, 65);
        doc.text(`Check-In: ${new Date(details.CheckInDate).toLocaleDateString()}`, 14, 72);
        doc.text(`Check-Out: ${new Date(details.CheckOutDate).toLocaleDateString()}`, 14, 79);
        doc.text(`Booking Date: ${new Date(details.BookingDate).toLocaleDateString()}`, 14, 86);
        doc.text(`Invoice Date: ${new Date(details.InvoiceCreatedOn).toLocaleDateString()}`, 14, 93);

        doc.text(`Invoice Amount: ₹${details.InvoiceAmount?.toLocaleString() || 'N/A'}`, 14, 100);

        doc.autoTable({
            startY: 110,
            head: [['Title', 'Name', 'Email', 'Phone', 'Type']],
            body: details?.HotelRoomsDetails?.[0]?.HotelPassenger?.map((p) => [
                p.Title,
                `${p.FirstName} ${p.LastName}`,
                p.Email || 'N/A',
                p.Phoneno || 'N/A',
                p.PaxType === 1 ? 'Adult' : 'Child',
            ]) || [],
        });

        doc.save(`Invoice_${details.InvoiceNo || details.BookingId || 'Booking'}.pdf`);
    };
    // --- RENDER LOGIC ---
    if (loading) return <CircularProgress />;
    if (error) return <Alert severity="error">{error}</Alert>;
    if (bookingTransactions.length === 0) return <Typography>No bookings found.</Typography>;
    const handleCancellationRequest = async (bookingId) => {
        if (!window.confirm(`Are you sure you want to cancel booking ID ${bookingId}?`)) return;

        try {
            const jwtToken = sessionStorage.getItem('jwtToken');
            if (!jwtToken) throw new Error("JWT token missing");

            const response = await fetch('https://testapi.ipaisa.co.in/myapp/hotel/cancel', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${jwtToken}`
                },
                body: JSON.stringify({ BookingId: bookingId })
            });

            if (!response.ok) {
                throw new Error(`Cancellation failed: ${response.status}`);
            }

            const result = await response.json();
            console.log('Cancellation Response:', result);

            if (result.status === 'success') {
                alert('Cancellation request submitted successfully!');

                // ✅ Refresh cancellation report
                fetchCancellations();

                // ✅ Refresh booking details for the current accordion
                fetchBookingDetails(bookingId);
            } else {
                alert(`Cancellation failed: ${result.message || 'Unknown error'}`);
            }
        } catch (error) {
            console.error('Error during cancellation request:', error);
            alert(`Error: ${error.message}`);
        }
    };


    return (
        <Box sx={{ padding: 3, background: '#f5f7fa', marginTop: '3%' }}>
            <Typography variant="h4" gutterBottom>Hotel Bookings</Typography>
            {bookingTransactions.map((bookingData) => {
                // Get the detailed data for the current accordion
                const detailsResponse = bookingDetails[bookingData.bookingId];
                const details = detailsResponse?.GetBookingDetailResult;
                const detailsError = detailsResponse?.error;

                // Extract lead passenger for easier access
                const leadPassenger = details?.HotelRoomsDetails?.[0]?.HotelPassenger?.find(p => p.LeadPassenger) || details?.HotelRoomsDetails?.[0]?.HotelPassenger?.[0];

                // Extract "Booked By" name from booking history
                const bookedBy = details?.BookingHistory?.[0]?.CreatedByName;

                return (
                    <StyledAccordion
                        key={bookingData.bookingId}
                        expanded={expanded === bookingData.bookingId}
                        onChange={handleAccordionChange(bookingData.bookingId)}
                    >
                        <StyledAccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: "white" }} />}>
                            <Box>
                                <Typography variant="h6">{bookingData.hotelName}</Typography>
                                <Typography variant="body2">Booking ID: {bookingData.bookingId}</Typography>
                            </Box>
                        </StyledAccordionSummary>
                        <AccordionDetails sx={{ backgroundColor: "#fafafa", borderRadius: 2, padding: 3 }}>
                            {detailsLoading[bookingData.bookingId] && (
                                <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
                                    <CircularProgress />
                                </Box>
                            )}
                            {detailsError && (
                                <Alert severity="error">Could not load details: {detailsError}</Alert>
                            )}
                            {details && (
                                <>
                                    {/* --- Booking Overview --- */}
                                    <StyledPaper>
                                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                                            <CalendarTodayIcon sx={{ color: '#667eea', mr: 2, fontSize: 28 }} />
                                            <Typography variant="h6" fontWeight="bold">Booking Overview</Typography>
                                        </Box>
                                        <Grid container spacing={2}>
                                            <Grid item xs={12} md={6}>
                                                <Typography variant="subtitle2" color="text.secondary" gutterBottom>Booking Information</Typography>
                                                <Stack spacing={1}>
                                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 1 }}><Typography fontWeight="bold">Booking ID:</Typography><Typography>{details.BookingId}</Typography></Box>
                                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 1 }}><Typography fontWeight="bold">Confirmation No:</Typography><Typography>{details.ConfirmationNo}</Typography></Box>
                                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 1 }}><Typography fontWeight="bold">Booking Ref No:</Typography><Typography>{details.BookingRefNo}</Typography></Box>
                                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 1 }}><Typography fontWeight="bold">Invoice Amount:</Typography><Typography color="primary" fontWeight="bold">₹{details.InvoiceAmount?.toLocaleString()}</Typography></Box>
                                                </Stack>
                                            </Grid>
                                            <Grid item xs={12} md={6}>
                                                <Typography variant="subtitle2" color="text.secondary" gutterBottom>Hotel Information</Typography>
                                                <Stack spacing={1}>
                                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 1 }}><Typography fontWeight="bold">Hotel Name:</Typography><Typography>{details.HotelName}</Typography></Box>
                                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 1 }}><Typography fontWeight="bold">Star Rating:</Typography><Box>{[...Array(details.StarRating || 0)].map((_, i) => <StarIcon key={i} sx={{ color: '#ffc107', fontSize: 16 }} />)}</Box></Box>
                                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 1 }}><Typography fontWeight="bold">Rooms:</Typography><Typography>{details.NoOfRooms}</Typography></Box>
                                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 1 }}><Typography fontWeight="bold">Location:</Typography><Typography>{details.City}</Typography></Box>
                                                </Stack>
                                            </Grid>
                                            <Grid item xs={12}><Divider sx={{ my: 2 }} /></Grid>
                                            <Grid item xs={12} sm={6} md={3}><Box sx={{ textAlign: 'center', p: 2 }}><Typography variant="caption">Check-In</Typography><Typography fontWeight="bold">{new Date(details.CheckInDate).toLocaleDateString()}</Typography></Box></Grid>
                                            <Grid item xs={12} sm={6} md={3}><Box sx={{ textAlign: 'center', p: 2 }}><Typography variant="caption">Check-Out</Typography><Typography fontWeight="bold">{new Date(details.CheckOutDate).toLocaleDateString()}</Typography></Box></Grid>
                                            <Grid item xs={12} sm={6} md={3}><Box sx={{ textAlign: 'center', p: 2 }}><Typography variant="caption">Booking Date</Typography><Typography fontWeight="bold">{new Date(details.BookingDate).toLocaleDateString()}</Typography></Box></Grid>
                                            <Grid item xs={12} sm={6} md={3}><Box sx={{ textAlign: 'center', p: 2 }}><Typography variant="caption">Cancellation Deadline</Typography><Typography fontWeight="bold">{new Date(details.LastCancellationDate).toLocaleDateString()}</Typography></Box></Grid>
                                        </Grid>
                                    </StyledPaper>

                                    {/* --- Passenger Details --- */}
                                    <StyledPaper>
                                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                                            <PersonIcon sx={{ color: '#667eea', mr: 2, fontSize: 28 }} />
                                            <Typography variant="h6" fontWeight="bold">Passenger Details</Typography>
                                        </Box>
                                        {/* Displaying main passenger in cards */}
                                        <Grid container spacing={3} sx={{ mb: 3 }}>
                                            <Grid item xs={12} md={4}><Box sx={{ textAlign: 'center', p: 3 }}><Avatar sx={{ mx: 'auto', mb: 2 }}><PersonIcon /></Avatar><Typography variant="h6">{`${leadPassenger?.FirstName || ''} ${leadPassenger?.LastName || ''}`}</Typography><Typography color="text.secondary">Lead Passenger</Typography></Box></Grid>
                                            <Grid item xs={12} md={4}><Box sx={{ textAlign: 'center', p: 3 }}><Avatar sx={{ mx: 'auto', mb: 2 }}><InfoIcon /></Avatar><Typography variant="h6">{leadPassenger?.Phoneno || 'N/A'}</Typography><Typography color="text.secondary">Contact Number</Typography></Box></Grid>
                                            <Grid item xs={12} md={4}><Box sx={{ textAlign: 'center', p: 3 }}><Avatar sx={{ mx: 'auto', mb: 2 }}><PersonIcon /></Avatar><Typography variant="h6">{bookedBy || 'N/A'}</Typography><Typography color="text.secondary">Booked By</Typography></Box></Grid>
                                        </Grid>
                                        {/* Table for all passengers */}
                                        <TableContainer component={Paper}>
                                            <Table size="small">
                                                <TableHead>
                                                    <TableRow>
                                                        <TableCell>Title</TableCell>
                                                        <TableCell>Name</TableCell>
                                                        <TableCell>Email</TableCell>
                                                        <TableCell>Phone</TableCell>
                                                        <TableCell>Type</TableCell>
                                                    </TableRow>
                                                </TableHead>
                                                <TableBody>
                                                    {details.HotelRoomsDetails?.[0]?.HotelPassenger?.map(pax => (
                                                        <TableRow key={pax.PaxId}>
                                                            <TableCell>{pax.Title}</TableCell>
                                                            <TableCell>{`${pax.FirstName} ${pax.LastName}`}{pax.LeadPassenger && <Chip label="Lead" size="small" sx={{ ml: 1 }} />}</TableCell>
                                                            <TableCell>{pax.Email}</TableCell>
                                                            <TableCell>{pax.Phoneno}</TableCell>
                                                            <TableCell>{pax.PaxType === 1 ? 'Adult' : 'Child'}</TableCell>
                                                        </TableRow>
                                                    ))}
                                                </TableBody>
                                            </Table>
                                        </TableContainer>
                                    </StyledPaper>

                                    {/* --- Invoice Details --- */}
                                    <StyledPaper>
                                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                                            <ReceiptIcon sx={{ color: '#667eea', mr: 2, fontSize: 28 }} />
                                            <Typography variant="h6" fontWeight="bold">Invoice Details</Typography>
                                        </Box>
                                        <Grid container spacing={3}>
                                            <Grid item xs={12} md={6}><Box sx={{ p: 3, textAlign: 'center' }}><Typography variant="h4" color="primary" fontWeight="bold">₹{details.InvoiceAmount?.toLocaleString()}</Typography><Typography color="text.secondary">Total Invoice Amount</Typography></Box></Grid>
                                            <Grid item xs={12} md={6}><Box sx={{ p: 3, textAlign: 'center' }}><Typography variant="h6" color="primary" fontWeight="bold">{details.InvoiceNo}</Typography><Typography color="text.secondary">Invoice Number</Typography></Box></Grid>
                                            <Grid item xs={12}><Divider sx={{ my: 2 }} /></Grid>
                                            {/* Note: Opening/Closing balance are not in the detailsraw response */}
                                            <Grid item xs={12} md={4}><Box sx={{ p: 2, textAlign: 'center' }}><Typography color="text.secondary">Opening Balance</Typography><Typography variant="h6" color="success.main">N/A</Typography></Box></Grid>
                                            <Grid item xs={12} md={4}><Box sx={{ p: 2, textAlign: 'center' }}><Typography color="text.secondary">Closing Balance</Typography><Typography variant="h6" color="warning.main">N/A</Typography></Box></Grid>
                                            <Grid item xs={12} md={4}><Box sx={{ p: 2, textAlign: 'center' }}><Typography color="text.secondary">Created Date</Typography><Typography variant="body2" fontWeight="bold">{new Date(details.InvoiceCreatedOn).toLocaleDateString()}</Typography></Box></Grid>
                                        </Grid>
                                    </StyledPaper>

                                    {/* --- Action Buttons --- */}
                                    <Box sx={{ display: 'flex', gap: 2, mt: 2, flexWrap: 'wrap' }}>
                                        <Button variant="contained" startIcon={<DownloadIcon />} onClick={() => handleDownloadInvoice(details)}>Download Invoice</Button>
                                        <Button variant="outlined" color="error" startIcon={<CancelIcon />} onClick={() => handleCancellationRequest(details.BookingId)}>Cancellation Request</Button>
                                    </Box>
                                </>
                            )}
                        </AccordionDetails>
                    </StyledAccordion>

                );
            })}
            <Divider sx={{ my: 5, borderColor: 'rgba(0, 0, 0, 0.1)' }} />

            {cancellationsLoading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}><CircularProgress /></Box>
            ) : cancellations.length > 0 && (
                <Box>
                    <Typography variant="h4" gutterBottom>Cancelled Hotel Requests</Typography>
                    {cancellations.map((cancellation) => (
                        <StyledAccordion key={cancellation.changeRequestId}>
                            <StyledAccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: "white" }} />}>
                                <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', justifyContent: 'space-between' }}>
                                    <Box>
                                        <Typography variant="h6">Request #{cancellation.changeRequestId}</Typography>
                                        <Typography variant="body2" sx={{ opacity: 0.8 }}>
                                            Booking ID: {cancellation.bookingId}
                                        </Typography>
                                    </Box>
                                    <Chip
                                        label={cancellation.status}
                                        color={cancellation.status === "InProgress" ? "warning" : "error"}
                                    />
                                </Box>
                            </StyledAccordionSummary>
                            <AccordionDetails sx={{ backgroundColor: "#fafafa", padding: 3 }}>
                                <Grid container spacing={3}>
                                    <Grid item xs={12} md={6}>
                                        <Typography variant="h6" gutterBottom>Request Details</Typography>
                                        <Stack component={Paper} elevation={2} p={2} spacing={1}>
                                            <Box display="flex" justifyContent="space-between">
                                                <Typography fontWeight="bold">Trace ID:</Typography>
                                                <Typography variant="body2">{cancellation.traceId}</Typography>
                                            </Box>
                                            <Box display="flex" justifyContent="space-between">
                                                <Typography fontWeight="bold">User:</Typography>
                                                <Typography>{cancellation.userName}</Typography>
                                            </Box>
                                            <Box display="flex" justifyContent="space-between">
                                                <Typography fontWeight="bold">Requested At:</Typography>
                                                <Typography>{new Date(cancellation.cancelledAt).toLocaleString()}</Typography>
                                            </Box>
                                        </Stack>
                                    </Grid>

                                    <Grid item xs={12} md={6}>
                                        <Typography variant="h6" gutterBottom>Financials</Typography>
                                        <Stack component={Paper} elevation={2} p={2} spacing={1}>
                                            <Box display="flex" justifyContent="space-between">
                                                <Typography fontWeight="bold">Opening Balance:</Typography>
                                                <Typography>₹{cancellation.openingBalance?.toLocaleString()}</Typography>
                                            </Box>
                                            <Box display="flex" justifyContent="space-between">
                                                <Typography fontWeight="bold">Closing Balance:</Typography>
                                                <Typography>₹{cancellation.closingBalance?.toLocaleString()}</Typography>
                                            </Box>
                                            <Box display="flex" justifyContent="space-between">
                                                <Typography fontWeight="bold">Charge:</Typography>
                                                <Typography color="error.main">₹{cancellation.cancellationCharge?.toLocaleString()}</Typography>
                                            </Box>
                                            <Box display="flex" justifyContent="space-between">
                                                <Typography fontWeight="bold">Refund:</Typography>
                                                <Typography color="success.main">₹{cancellation.refundedAmount?.toLocaleString()}</Typography>
                                            </Box>
                                        </Stack>
                                    </Grid>
                                </Grid>
                            </AccordionDetails>
                        </StyledAccordion>
                    ))}
                </Box>
            )}
        </Box>
    );
};

export default HotelBookingReport;
