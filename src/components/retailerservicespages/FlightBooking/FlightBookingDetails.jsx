import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import {
    Box,
    Typography,
    Button,
    Container,
    Paper,
    Grid,
    Card,
    CardContent,
    Divider,
    Tooltip,
} from "@mui/material";
import TravelerDetails from "./TravelerDetails";
import MultiMealDrawer from "./MultiMealDrawer";
import MultiBaggageDrawer from "./MultiBaggageDrawer";

const FlightBookingDetails = () => {
    const location = useLocation();
    const { segment, fareQuoteDetails, ssrDetails, searchDetails, rawFareData, traceId, IsLCC, email, mobileNumber } = location.state || {};
    const [bookingData, setBookingData] = useState({
        travelers: [],
        baggage: {},
        meals: []
    });
    const [countries, setCountries] = useState([]);
    const [baggageDrawerOpen, setBaggageDrawerOpen] = useState(false);
    const [mealDrawerOpen, setMealDrawerOpen] = useState(false);
    const [showSummary, setShowSummary] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    console.log("IsLCC", IsLCC);
    // Check if SSR details are available
    const isSSRAvailable = !!ssrDetails;
    const hasTravelers = bookingData?.travelers?.length > 0 && Array.isArray(bookingData.travelers);

    useEffect(() => {
        console.log('Current bookingData:', bookingData);
        console.log('hasTravelers value:', hasTravelers);
    }, [bookingData, hasTravelers]);

    // Format fare details for display
    const fareDetails = {
        BaseFare: rawFareData?.BaseFare || fareQuoteDetails?.BaseFare || 0,
        Tax: rawFareData?.Tax || fareQuoteDetails?.Tax || 0,
        TaxBreakUp: rawFareData?.TaxBreakUp || fareQuoteDetails?.TaxBreakUp || [],
        PublishedFare: rawFareData?.PublishedFare ||
            (rawFareData?.BaseFare + rawFareData?.Tax) ||
            (fareQuoteDetails?.BaseFare + fareQuoteDetails?.Tax) || 0,
        Currency: rawFareData?.Currency || fareQuoteDetails?.Currency || 'INR'
    };

    useEffect(() => {
        fetch("https://restcountries.com/v3.1/all")
            .then((response) => response.json())
            .then((data) => {
                const countryData = data.map((country) => ({
                    name: country.name.common,
                    code: country.cca2,
                    nationality: country.demonyms?.eng?.f || "N/A",
                }));
                setCountries(countryData.sort((a, b) => a.name.localeCompare(b.name)));
            })
            .catch((error) => console.error("Error fetching countries:", error));
    }, []);

    const handleTravelerFormSubmit = (data) => {
        console.log('Traveler Details Submitted:', data);
        setBookingData(prevData => {
            // Extract the actual travelers array from the nested structure
            const travelersArray = data.travelers || data;
            const newData = {
                ...prevData,
                travelers: Array.isArray(travelersArray) ? travelersArray : [travelersArray]
            };
            console.log('New bookingData after traveler submit:', newData);
            return newData;
        });
    };

    const handleBaggageDone = (finalSelectedBaggage) => {
        console.log('Baggage Selection Done:', finalSelectedBaggage);
        setBookingData(prev => ({
            ...prev,
            baggage: finalSelectedBaggage
        }));
        setBaggageDrawerOpen(false);
    };

    const handleMealDone = (selectedMealsWithTraveler) => {
        console.log('Meal Selection Done:', selectedMealsWithTraveler);
        setBookingData(prev => ({
            ...prev,
            meals: selectedMealsWithTraveler
        }));
        setMealDrawerOpen(false);
    };

    const handleProceedToPayment = async () => {
        if (!bookingData.travelers || bookingData.travelers.length === 0) {
            toast.error("Please fill passenger details first.");
            return;
        }

        setIsProcessing(true);

        try {
            const jwtToken = sessionStorage.getItem("jwtToken");

            const passengers = bookingData.travelers.map((traveler, index) => ({
                title: traveler.title,
                firstName: traveler.firstName,
                lastName: traveler.lastName,
                paxType: 1, // default to Adult
                dateOfBirth: traveler.dob ? new Date(traveler.dob).toISOString() : null,
                gender: Number(traveler.gender),
                passportNo: traveler.passportNo,
                passportExpiry: traveler.passportExpiry
                    ? new Date(traveler.passportExpiry).toISOString()
                    : null,
                addressLine1: traveler.addressLine1 || "",
                addressLine2: traveler.addressLine2 || "",
                fare: {
                    currency: "INR",
                    baseFare: fareQuoteDetails?.BaseFare,
                    tax: fareQuoteDetails?.Tax,
                    yQTax: fareQuoteDetails?.YQTax,
                    additionalTxnFeeOfrd: fareQuoteDetails?.AdditionalTxnFeeOfrd,
                    additionalTxnFeePub: fareQuoteDetails?.AdditionalTxnFeePub,
                    otherCharges: fareQuoteDetails?.OtherCharges,
                    discount: fareQuoteDetails?.Discount,
                    publishedFare: fareQuoteDetails?.PublishedFare,
                    offeredFare: fareQuoteDetails?.OfferedFare,
                    tdsOnCommission: fareQuoteDetails?.TdsOnCommission,
                    tdsOnPlb: fareQuoteDetails?.TdsOnPLB,
                    tdsOnIncentive: fareQuoteDetails?.TdsOnIncentive,
                    serviceFee: fareQuoteDetails?.ServiceFee,
                },
                city: traveler.city || "",
                countryCode: traveler.countryCode || "IN",
                countryName: traveler.country || "India",
                nationality: traveler.nationality || "IN",
                contactNo: mobileNumber?.replace("+91 ", "") || "",
                email: email || "",
                isLeadPax: index === 0,
            }));

            const payload = {
                passengers,
                traceId: traceId,
                resultIndex: segment?.ResultIndex,
            };

            console.log("Payload to be sent:", payload);

            if (IsLCC) {
                // LCC Ticket Flow
                const response = await axios.post(
                    "https://testapi.ipaisa.co.in/myapp/flight/lccticket",
                    payload,
                    {
                        headers: {
                            Authorization: `Bearer ${jwtToken}`,
                            "Content-Type": "application/json",
                        },
                    }
                );
                console.log("LCC Booking Response:", response.data);
                toast.success("LCC ticket booking successful!");
            } else {
                // Non-LCC Flow
                const bookResponse = await axios.post(
                    "https://testapi.ipaisa.co.in/myapp/flight/book",
                    payload,
                    {
                        headers: {
                            Authorization: `Bearer ${jwtToken}`,
                            "Content-Type": "application/json",
                        },
                    }
                );

                const { TraceId, Response: bookingDetails } = bookResponse.data.Response;
                const { BookingId, PNR } = bookingDetails;

                // Call non-LCC ticket confirm
                const ticketResponse = await axios.post(
                    "https://testapi.ipaisa.co.in/myapp/flight/nonlccticket",
                    {
                        traceId: TraceId,
                        bookingId: BookingId,
                        pnr: PNR,
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${jwtToken}`,
                            "Content-Type": "application/json",
                        },
                    }
                );

                console.log("Non-LCC Booking Response:", ticketResponse.data);
                toast.success("Non-LCC ticket booking successful!");
            }
        } catch (error) {
            console.error("Booking Error:", error);
            toast.error(error.response?.data?.message || "Booking failed. Please try again.");
        } finally {
            setIsProcessing(false);
        }
    };

    const handleProceedToSummary = () => {
        console.log('Proceed to Summary clicked');
        console.log('Current booking data:', bookingData);
        console.log('Has travelers:', hasTravelers);

        if (!hasTravelers) {
            toast.error("Please fill in traveler details first");
            return;
        }

        // Log all booking details
        console.log('Booking Summary:', {
            travelerDetails: bookingData.travelers,
            baggageDetails: bookingData.baggage,
            mealDetails: bookingData.meals,
            seatDetails: bookingData.seats || 'No seats selected',
            flightDetails: segment,
            fareDetails: fareDetails,
            ssrDetails: ssrDetails
        });

        setShowSummary(true);
    };

    const renderFlightDetails = () => (
        <Card sx={{ mb: 3 }}>
            <CardContent>
                <Typography variant="h6" gutterBottom>
                    Flight Details
                </Typography>
                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        <Typography>
                            Flight: {segment.Airline.AirlineName} ({segment.Airline.FlightNumber})
                        </Typography>
                        <Typography>
                            From: {segment.Origin.Airport.CityName} ({segment.Origin.Airport.AirportCode})
                        </Typography>
                        <Typography>
                            To: {segment.Destination.Airport.CityName} ({segment.Destination.Airport.AirportCode})
                        </Typography>
                    </Grid>
                </Grid>
            </CardContent>
        </Card>
    );

    const renderBookingSummary = () => {
        if (!hasTravelers) return null;

        return (
            <Box>
                <Typography variant="h6" gutterBottom>
                    Booking Summary
                </Typography>

                {/* Flight Details */}
                {renderFlightDetails()}

                {/* Traveler Details */}
                <Card sx={{ mb: 3 }}>
                    <CardContent>
                        <Typography variant="h6" color="primary" gutterBottom>
                            Traveler Details
                        </Typography>
                        {bookingData.travelers.map((traveler, index) => (
                            <Box key={index} sx={{ mb: 2 }}>
                                <Typography variant="subtitle1">
                                    Traveler {index + 1}
                                </Typography>
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={6}>
                                        <Typography>
                                            Title: {traveler.title}
                                        </Typography>
                                        <Typography>
                                            Name: {traveler.firstName} {traveler.lastName}
                                        </Typography>
                                        <Typography>
                                            Gender: {traveler.gender === "1" ? "Male" : "Female"}
                                        </Typography>
                                        <Typography>
                                            Nationality: {traveler.nationality}
                                        </Typography>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <Typography>
                                            DOB: {traveler.dob}
                                        </Typography>
                                        <Typography>
                                            Passport: {traveler.passportNo}
                                        </Typography>
                                        <Typography>
                                            Passport Expiry: {traveler.passportExpiry}
                                        </Typography>
                                    </Grid>
                                </Grid>
                            </Box>
                        ))}
                    </CardContent>
                </Card>

                {/* Baggage Details */}
                <Card sx={{ mb: 3 }}>
                    <CardContent>
                        <Typography variant="h6" color="primary" gutterBottom>
                            Baggage Details
                        </Typography>
                        {Object.entries(bookingData.baggage).map(([travelerId, baggage]) => (
                            <Typography key={travelerId}>
                                Traveler {parseInt(travelerId) + 1}: {baggage.label}
                            </Typography>
                        ))}
                    </CardContent>
                </Card>

                {/* Meal Details */}
                <Card sx={{ mb: 3 }}>
                    <CardContent>
                        <Typography variant="h6" color="primary" gutterBottom>
                            Meal Preferences
                        </Typography>
                        {bookingData.meals.map((meal, index) => (
                            <Typography key={index}>
                                Traveler {meal.travelerId + 1}: {meal.mealType}
                            </Typography>
                        ))}
                    </CardContent>
                </Card>

                {/* Fare Details */}
                <Card sx={{ mb: 3 }}>
                    <CardContent>
                        <Typography variant="h6" color="primary" gutterBottom>
                            Fare Details
                        </Typography>
                        <Typography>
                            Base Fare: {fareDetails.Currency} {fareDetails.BaseFare.toLocaleString()}
                        </Typography>
                        <Typography>
                            Taxes: {fareDetails.Currency} {fareDetails.Tax.toLocaleString()}
                        </Typography>
                        {fareDetails.TaxBreakUp.length > 0 && (
                            <Box sx={{ ml: 2, my: 1 }}>
                                <Typography variant="subtitle2">Tax Breakdown:</Typography>
                                {fareDetails.TaxBreakUp.map((tax, index) => (
                                    <Typography key={index} variant="body2">
                                        {tax.key}: {fareDetails.Currency} {tax.value.toLocaleString()}
                                    </Typography>
                                ))}
                            </Box>
                        )}
                        <Typography variant="h6" sx={{ mt: 2 }}>
                            Total: {fareDetails.Currency} {fareDetails.PublishedFare.toLocaleString()}
                        </Typography>
                    </CardContent>
                </Card>

                <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                    <Button
                        variant="contained"
                        color="primary"
                        fullWidth
                        onClick={handleProceedToSummary}
                    >
                        Proceed to Summary
                    </Button>
                </Box>
            </Box>
        );
    };

    if (!segment || !fareQuoteDetails) {
        return (
            <Container>
                <Typography variant="h6" color="error">
                    Required booking information is missing
                </Typography>
            </Container>
        );
    }

    return (
        <Container maxWidth="md">
            <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
                {renderFlightDetails()}
                <Divider sx={{ my: 3 }} />

                {!showSummary ? (
                    <Box>
                        <Typography variant="h6" gutterBottom>
                            Traveler Details
                        </Typography>
                        <TravelerDetails
                            type="traveler"
                            count={searchDetails?.travelers || 1}
                            countries={countries}
                            passportRequired={true}
                            onFormSubmit={handleTravelerFormSubmit}
                            initialData={bookingData.travelers}
                        />

                        <Divider sx={{ my: 3 }} />

                        <Typography variant="h6" gutterBottom>
                            Baggage Selection
                        </Typography>
                        <Tooltip title={!isSSRAvailable ? "SSR details not available" : ""}>
                            <span>
                                <Button
                                    variant="contained"
                                    onClick={() => setBaggageDrawerOpen(true)}
                                    fullWidth
                                    sx={{ mb: 2 }}
                                    disabled={!isSSRAvailable || !hasTravelers}
                                >
                                    Select Baggage
                                </Button>
                            </span>
                        </Tooltip>
                        <MultiBaggageDrawer
                            open={baggageDrawerOpen}
                            onClose={() => setBaggageDrawerOpen(false)}
                            onOpen={() => setBaggageDrawerOpen(true)}
                            baggageData={[
                                [
                                    {
                                        label: "15 KG",
                                        Weight: "15",
                                        Price: 1500,
                                        Currency: "INR",
                                        Code: "15KG",
                                        AirlineCode: segment?.Airline?.AirlineCode || "",
                                        FlightNumber: segment?.Airline?.FlightNumber || ""
                                    },
                                    {
                                        label: "20 KG",
                                        Weight: "20",
                                        Price: 2000,
                                        Currency: "INR",
                                        Code: "20KG",
                                        AirlineCode: segment?.Airline?.AirlineCode || "",
                                        FlightNumber: segment?.Airline?.FlightNumber || ""
                                    },
                                    {
                                        label: "30 KG",
                                        Weight: "30",
                                        Price: 3000,
                                        Currency: "INR",
                                        Code: "30KG",
                                        AirlineCode: segment?.Airline?.AirlineCode || "",
                                        FlightNumber: segment?.Airline?.FlightNumber || ""
                                    }
                                ]
                            ]}
                            selectedBaggage={bookingData.baggage}
                            setSelectedBaggage={(baggage) => setBookingData(prev => ({ ...prev, baggage }))}
                            passengerCount={bookingData.travelers.length}
                            travelerDetails={bookingData.travelers}
                            onDone={handleBaggageDone}
                        />

                        <Divider sx={{ my: 3 }} />

                        <Typography variant="h6" gutterBottom>
                            Meal Selection
                        </Typography>
                        <Tooltip title={!isSSRAvailable ? "SSR details not available" : ""}>
                            <span>
                                <Button
                                    variant="contained"
                                    onClick={() => setMealDrawerOpen(true)}
                                    fullWidth
                                    sx={{ mb: 2 }}
                                    disabled={!isSSRAvailable || !hasTravelers}
                                >
                                    Select Meals
                                </Button>
                            </span>
                        </Tooltip>
                        <MultiMealDrawer
                            open={mealDrawerOpen}
                            onClose={() => setMealDrawerOpen(false)}
                            onOpen={() => setMealDrawerOpen(true)}
                            mealData={[
                                [
                                    {
                                        label: "Vegetarian",
                                        Description: "Vegetarian Meal",
                                        Price: 350,
                                        Currency: "INR",
                                        Code: "VEGM",
                                        AirlineCode: segment?.Airline?.AirlineCode || "",
                                        FlightNumber: segment?.Airline?.FlightNumber || ""
                                    },
                                    {
                                        label: "Non-Vegetarian",
                                        Description: "Non-Vegetarian Meal",
                                        Price: 400,
                                        Currency: "INR",
                                        Code: "NVEG",
                                        AirlineCode: segment?.Airline?.AirlineCode || "",
                                        FlightNumber: segment?.Airline?.FlightNumber || ""
                                    },
                                    {
                                        label: "Vegan",
                                        Description: "Vegan Meal",
                                        Price: 375,
                                        Currency: "INR",
                                        Code: "VGAN",
                                        AirlineCode: segment?.Airline?.AirlineCode || "",
                                        FlightNumber: segment?.Airline?.FlightNumber || ""
                                    }
                                ]
                            ]}
                            selectedMeals={bookingData.meals}
                            setSelectedMeals={(meals) => setBookingData(prev => ({ ...prev, meals }))}
                            passengerCount={bookingData.travelers.length}
                            travelerDetails={bookingData.travelers}
                            onDone={handleMealDone}
                        />

                        <Box sx={{ mt: 3 }}>
                            <Button
                                variant="contained"
                                color="primary"
                                fullWidth
                                onClick={handleProceedToSummary}
                                disabled={!hasTravelers}
                                sx={{
                                    backgroundColor: hasTravelers ? 'primary.main' : 'grey.400',
                                    '&:hover': {
                                        backgroundColor: hasTravelers ? 'primary.dark' : 'grey.400'
                                    }
                                }}
                            >
                                {hasTravelers ? 'Proceed to Summary' : 'Fill Traveler Details First'}
                            </Button>
                            {/* Debug info */}
                            <Typography variant="caption" color="textSecondary" sx={{ mt: 1, display: 'block' }}>
                                Debug: Has Travelers: {hasTravelers ? 'Yes' : 'No'},
                                Travelers Count: {bookingData?.travelers?.length || 0}
                            </Typography>
                        </Box>
                    </Box>
                ) : (
                    <>
                        {renderBookingSummary()}
                        <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                            <Button
                                variant="outlined"
                                onClick={() => setShowSummary(false)}
                                disabled={isProcessing}
                            >
                                Back to Details
                            </Button>
                            <Button
                                variant="contained"
                                color="primary"
                                onClick={handleProceedToPayment}
                                disabled={isProcessing}
                                fullWidth
                            >
                                {isProcessing ? "Processing..." : "Proceed to Payment"}
                            </Button>
                        </Box>
                    </>
                )}
            </Paper>
        </Container>
    );
};

export default FlightBookingDetails; 