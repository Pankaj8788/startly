import React, { useEffect, useState } from "react";
import { Box, Typography, TextField, Button, Select, MenuItem, FormControl, Autocomplete, Popper, Grid2, InputLabel } from "@mui/material";
import { darken, styled } from "@mui/system";
import ChildCareIcon from "@mui/icons-material/ChildCare"; // Children icon
import MeetingRoomIcon from '@mui/icons-material/MeetingRoom';
import WcIcon from '@mui/icons-material/Wc';
import axios from "axios";
import HotelList from './HotelList'
import { useBooking } from "./BookingContext";
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import Backdrop from '@mui/material/Backdrop';
import CircularProgress from '@mui/material/CircularProgress';
import { useNavigate } from 'react-router-dom';
import Snackbar from '@mui/material/Snackbar';
import MuiAlert from '@mui/material/Alert';

const CustomPopper = styled(Popper)({
    "& .MuiAutocomplete-paper": {
        backgroundColor: "#fff",
        borderRadius: "8px",
        boxShadow: "0px 4px 10px rgba(0,0,0,0.2)",
        border: "1px solid #ddd",
    },
    "& .MuiAutocomplete-listbox": {
        maxHeight: "200px",
        overflowY: "auto",
        scrollbarWidth: "thin",
        scrollbarColor: "violet transparent",
    },
    "& .MuiAutocomplete-listbox::-webkit-scrollbar": {
        width: "6px",
    },
    "& .MuiAutocomplete-listbox::-webkit-scrollbar-thumb": {
        backgroundColor: "violet",
        borderRadius: "4px",
    },
});

const StyledListbox = styled("ul")({
    "& li": {
        padding: "8px 12px",
        transition: "background-color 0.2s ease",
        "&:hover": {
            backgroundColor: "rgba(138, 43, 226, 0.1)", // Light violet on hover
        },
    },
});

const BookingForm = ({ cities, handleBookNow, selectedCountryCode,
    setSelectedCountryCode, }) => {
    console.log(cities);
    const { bookingData, setBookingData } = useBooking(); // Use context

    const [selectedCity, setSelectedCity] = useState(bookingData.selectedCity);
    const [checkInDate, setCheckInDate] = useState(bookingData.checkInDate);
    const [checkOutDate, setCheckOutDate] = useState(bookingData.checkOutDate);
    const [rooms, setRooms] = useState(bookingData.rooms);
    const [adults, setAdults] = useState(bookingData.adults);
    const adultOptions = Array.from({ length: 8 }, (_, i) => i + 1); // 1 to 10
    const roomOptions = Array.from({ length: 6 }, (_, i) => i + 1); // 1 to 10

    const [children, setChildren] = useState(bookingData.children);
    const [childrenAges, setChildrenAges] = useState(bookingData.childrenAges || []);

    const [hotels, setHotels] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [ageDialogOpen, setAgeDialogOpen] = useState(false);
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [snackbarMessage, setSnackbarMessage] = useState("");
    const navigate = useNavigate();

    // Get today's date in YYYY-MM-DD format
    const today = dayjs();

    const handleCityChange = (event, newValue) => {
        if (newValue) {
            setSelectedCity(newValue.Code);
            console.log("Selected City Code:", newValue.Code);
        } else {
            setSelectedCity(null); // optional: reset city when cleared
        }
    };

    useEffect(() => {
        // Sync state with context when form changes
        setBookingData({ selectedCity, checkInDate, checkOutDate, rooms, adults, children });
    }, [selectedCity, checkInDate, checkOutDate, rooms, adults, children, setBookingData]);

    const handleBookNowClick = async () => {
        const formValues = {
            city: selectedCity ? selectedCity.Name : null,
            checkInDate,
            checkOutDate,
            rooms,
            adults,
            children,
        };
        console.log("Form Values:", formValues);

        setIsLoading(true);

        const jwtToken = sessionStorage.getItem("jwtToken");
        if (!jwtToken) {
            alert("User is not authenticated.");
            setIsLoading(false);
            return;
        }

        if (!selectedCity || !checkInDate || !checkOutDate) {
            alert("Please select a city and dates.");
            setIsLoading(false);
            return;
        }

        const requestData = {
            CityCode: selectedCity,
            CheckIn: checkInDate,
            CheckOut: checkOutDate,
            GuestNationality: "IN",
            PaxRooms: [{
                adults,
                children,
                childrenAges: children > 0 ? childrenAges : null
            }],
            ResponseTime: 23.0,
            IsDetailedResponse: true,
            Filters: {
                refundable: false,
                noOfRooms: rooms,
                mealType: 0,
                orderBy: 0,
                starRating: 0,
                hotelName: null
            },
            Page: 1,
            PageSize: 5
        };

        try {
            const response = await axios.post(
                "https://testapi.ipaisa.co.in/myapp/hotels/search",
                requestData,
                { headers: { "Content-Type": "application/json", Authorization: `Bearer ${jwtToken}` } }
            );
            console.log("API Response:", response.data);
            const sessionId = response.data?.sessionId || response.data?.SessionId;

            if (response.data && response.data.data && response.data.data.length > 0) {
                alert("Hotels fetched successfully!");
                setHotels(response.data); // Set API response in state
                setIsLoading(false);
                navigate('/hotellist', { state: { hotels: response.data, sessionId, searchPayload: requestData } });
            } else {
                setIsLoading(false);
                setSnackbarMessage("No hotels found for the selected criteria.");
                setSnackbarOpen(true);
            }
        } catch (error) {
            console.error("Error fetching hotels:", error);
            alert("Failed to fetch hotels.");
            setIsLoading(false);
        }
    };
    const handleChildrenChange = (e) => {
        const count = parseInt(e.target.value);
        setChildren(count);

        // Initialize ages array with empty values (or default age like 5)
        setChildrenAges(Array(count).fill(""));
    };

    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <Backdrop
                sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 2 }}
                open={isLoading}
            >
                <CircularProgress color="inherit" />
            </Backdrop>
            <Box
                sx={{
                    borderRadius: "80px",
                    padding: { xs: 2, md: 0 },
                    backgroundColor: "#e1f2f7",
                    textAlign: "center",
                    maxWidth: "1200px",
                    margin: "0 auto",
                }}
            >
                <Grid2 sx={{ padding: '2rem' }}>
                    {/* Title */}
                    <Typography
                        variant="h5"
                        sx={{ fontWeight: "bold", mb: 2 }}
                    >
                        Book a Room
                    </Typography>
                    {/* Subtitle */}
                    <Typography
                        variant="body1"
                        sx={{ color: "text.secondary", mb: 3 }}
                    >
                        Discover the perfect space for you!
                    </Typography>

                    {/* Main Form Fields in Grid */}
                    <Box sx={{ width: '100%', mb: 2 }}>
                        <Grid2 container spacing={2} alignItems="flex-end" justifyContent="center">
                            {/* Country Selector */}
                            <Grid2 xs={12} sm={3}>
                                <Typography variant="body2" sx={{ textAlign: "left", mb: 0.5, fontWeight: "bold" }}>
                                    Select Country
                                </Typography>
                                <FormControl fullWidth variant="outlined" sx={{ backgroundColor: "white", borderRadius: "8px" }}>
                                    <InputLabel>Country</InputLabel>
                                    <Select
                                        value={selectedCountryCode}
                                        onChange={(e) => setSelectedCountryCode(e.target.value)}
                                        label="Country"
                                    >
                                        <MenuItem value="IN">India</MenuItem>
                                        <MenuItem value="AE">UAE</MenuItem>
                                    </Select>
                                </FormControl>
                            </Grid2>
                            {/* City Selector */}
                            <Grid2 xs={12} sm={3}>
                                <Typography variant="body2" sx={{ textAlign: "left", mb: 0.5, fontWeight: "bold" }}>
                                    Select City
                                </Typography>
                                <Autocomplete
                                    options={cities}
                                    getOptionLabel={(option) => option.Name}
                                    onChange={handleCityChange}
                                    PopperComponent={CustomPopper}
                                    ListboxProps={{ component: StyledListbox }}
                                    renderInput={(params) => (
                                        <TextField {...params} label="City" variant="outlined" />
                                    )}
                                    sx={{ backgroundColor: "white", borderRadius: "8px", '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}
                                />
                            </Grid2>
                            {/* Dates */}
                            <Grid2 xs={12} sm={3}>
                                <Typography variant="body2" sx={{ textAlign: "left", mb: 0.5, fontWeight: "bold" }}>
                                    Dates (Check-In & Check-Out)
                                </Typography>
                                <Grid2 container spacing={1} alignItems="center" sx={{ backgroundColor: 'white', borderRadius: '8px', p: 1 }}>
                                    <Grid2 xs={6}>
                                        <DatePicker
                                            label="Check-In"
                                            value={checkInDate ? dayjs(checkInDate) : null}
                                            onChange={(newValue) => setCheckInDate(newValue ? newValue.format('YYYY-MM-DD') : '')}
                                            minDate={today}
                                        />
                                    </Grid2>
                                    <Grid2 xs={6}>
                                        <DatePicker
                                            label="Check-Out"
                                            value={checkOutDate ? dayjs(checkOutDate) : null}
                                            onChange={(newValue) => setCheckOutDate(newValue ? newValue.format('YYYY-MM-DD') : '')}
                                            minDate={checkInDate ? dayjs(checkInDate) : today}
                                        />
                                    </Grid2>
                                </Grid2>
                            </Grid2>
                            {/* Rooms & Guests */}
                            <Grid2 xs={12} sm={3}>
                                <Typography variant="body2" sx={{ textAlign: "left", mb: 0.5, fontWeight: "bold" }}>
                                    Rooms & Guests
                                </Typography>
                                <Grid2 container spacing={1} alignItems="center" sx={{ backgroundColor: 'white', borderRadius: '8px', p: 1 }}>
                                    {/* Rooms */}
                                    <Grid2 xs={4} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <MeetingRoomIcon fontSize="small" />
                                        <FormControl fullWidth sx={{ backgroundColor: "white", borderRadius: "8px", '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}>
                                            <Select value={rooms} onChange={(e) => setRooms(e.target.value)}>
                                                {[0, 1, 2, 3, 4, 5, 6].map((num) => (
                                                    <MenuItem key={num} value={num}>{num}</MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    </Grid2>
                                    {/* Adults */}
                                    <Grid2 xs={4} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <WcIcon fontSize="small" />
                                        <FormControl fullWidth sx={{ backgroundColor: "white", borderRadius: "8px", '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}>
                                            <Select value={adults} onChange={(e) => setAdults(e.target.value)}>
                                                {adultOptions.map((num) => (
                                                    <MenuItem key={num} value={num}>{num}</MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                    </Grid2>
                                    {/* Children */}
                                    <Grid2 xs={4} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <ChildCareIcon fontSize="small" />
                                        <FormControl fullWidth sx={{ backgroundColor: "white", borderRadius: "8px", '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}>
                                            <Select value={children} onChange={handleChildrenChange}>
                                                {[0, 1, 2, 3, 4].map((num) => (
                                                    <MenuItem key={num} value={num}>{num}</MenuItem>
                                                ))}
                                            </Select>
                                        </FormControl>
                                        {/* Set Ages Button */}
                                        {children > 0 && (
                                            <Button
                                                variant="outlined"
                                                size="small"
                                                sx={{ ml: 1, minWidth: 80 }}
                                                onClick={() => setAgeDialogOpen(true)}
                                            >
                                                Set Ages
                                            </Button>
                                        )}
                                    </Grid2>
                                </Grid2>
                                {/* Children Ages */}
                                <Dialog open={ageDialogOpen} onClose={() => setAgeDialogOpen(false)} maxWidth="xs" fullWidth>
                                    <DialogTitle>Enter Age(s) of Children</DialogTitle>
                                    <DialogContent>
                                        <Grid2 container spacing={2} sx={{ mt: 1 }}>
                                            {childrenAges.map((age, index) => (
                                                <Grid2 key={index} xs={6} sm={4} md={3} lg={2}>
                                                    <TextField
                                                        type="text"
                                                        label={`Age ${index + 1}`}
                                                        value={age}
                                                        onChange={(e) => {
                                                            const updatedAges = [...childrenAges];
                                                            updatedAges[index] = e.target.value;
                                                            setChildrenAges(updatedAges);
                                                        }}
                                                        fullWidth
                                                        size="small"
                                                        sx={{ minWidth: 60 }}
                                                        inputProps={{ min: 0, max: 12, placeholder: `Age ${index + 1}` }}
                                                    />
                                                </Grid2>
                                            ))}
                                        </Grid2>
                                    </DialogContent>
                                    <DialogActions>
                                        <Button onClick={() => setAgeDialogOpen(false)} variant="contained">Done</Button>
                                    </DialogActions>
                                </Dialog>
                            </Grid2>
                        </Grid2>
                    </Box>
                    {/* Buttons in a Single Row */}
                    <Box sx={{ display: "flex", gap: "16px", justifyContent: "center", flexDirection: { xs: "column", sm: "row" }, mt: 2 }}>
                        <Button
                            sx={{
                                color: 'white',
                                backgroundColor: "#65AEF2",
                                borderRadius: "8px",
                                "&:hover": { backgroundColor: darken("#65AEF2", 0.5) },
                            }}
                            onClick={handleBookNowClick}
                        >
                            BOOK NOW
                        </Button>
                    </Box>
                </Grid2>
            </Box>
            {/* Hotel List Display */}
            {hotels && hotels.data && hotels.data.length > 0 && (
                <Grid2
                    sx={{
                        height: "500px",
                        width: "100%",
                        maxWidth: "1200px",
                        overflowY: "auto",
                        mt: 2,
                        border: "1px solid #eee",
                        borderRadius: "8px",
                        background: "#fff",
                        position: 'relative',
                        mx: 'auto'
                    }}
                >
                    <HotelList hotels={hotels.data} />
                </Grid2>
            )}
            <Snackbar
                open={snackbarOpen}
                autoHideDuration={4000}
                onClose={() => setSnackbarOpen(false)}
                anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
            >
                <MuiAlert onClose={() => setSnackbarOpen(false)} severity="info" sx={{ width: '100%' }}>
                    {snackbarMessage}
                </MuiAlert>
            </Snackbar>
        </LocalizationProvider>
    );
};

export default BookingForm;
