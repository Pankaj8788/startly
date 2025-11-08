import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import {
    Card,
    CardContent,
    Typography,
    Box,
    Divider,
    Grid,
    Chip,
} from "@mui/material";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import FlightLandIcon from "@mui/icons-material/FlightLand";
import { useNavigate } from "react-router-dom";

const getTripLabel = (tripIndicator, idx) => {
    if (tripIndicator === 1) return "First Flight";
    if (tripIndicator === 2) return "Second Flight";
    return `Leg ${idx + 1}`;
};

const FlightCard = ({ flight, searchDetails, resultIndex, traceId }) => {
    const navigate = useNavigate();
    const [fareBreakdown, setfareBreakdown] = useState(null);
    const [fareQuoteDetails, setFareQuoteDetails] = useState(null);
    const [ssrDetails, setSsrDetails] = useState(null);
    const [rawFareData, setRawFareData] = useState(null);
    const [isLCC, setIsLCC] = useState('');

    const fetchFareQuoteAndSSR = async (traceId, resultIndex) => {
        try {
            const fareQuoteUrl = "https://testapi.ipaisa.co.in/myapp/flight/farequote";
            const jwtToken = sessionStorage.getItem("jwtToken");

            const fareQuotePayload = {
                traceId,
                resultIndex,
            };

            const fareQuoteResponse = await axios.post(fareQuoteUrl, fareQuotePayload, {
                headers: {
                    Authorization: `Bearer ${jwtToken}`,
                    "Content-Type": "application/json",
                },
            });

            const fareData = fareQuoteResponse?.data?.data;
            const results = fareData?.Response?.Results;

            if (!results) {
                console.error("No results in fare quote response");
                return;
            }

            const fareDetails = results?.FareBreakdown[0];
            console.log("Fare Quote API Response:", fareData);
            console.log("Setting fareQuoteDetails with:", fareDetails);

            // Set the states
            setfareBreakdown(fareDetails);
            setFareQuoteDetails(fareDetails);
            setRawFareData(results);

            const isLccValue = results?.IsLCC;
            console.log("isLCC value from API:", isLccValue);
            setIsLCC(isLccValue);

            if (isLccValue) {
                const ssrUrl = "https://testapi.ipaisa.co.in/myapp/flight/ssr";
                const ssrPayload = { traceId, resultIndex };

                try {
                    const ssrResponse = await axios.post(ssrUrl, ssrPayload, {
                        headers: {
                            Authorization: `Bearer ${jwtToken}`,
                            "Content-Type": "application/json",
                        },
                    });

                    const ssrData = ssrResponse?.data?.Response;
                    setSsrDetails(ssrData);

                    if (ssrData?.Error?.ErrorCode === 27) {
                        console.warn("No SSR details found. Proceeding to booking.");
                    } else if (ssrData?.Error?.ErrorCode !== 0) {
                        toast.error(
                            ssrData?.Error?.ErrorMessage || "SSR fetch failed. Please try again."
                        );
                        return;
                    } else {
                        console.log("SSR Data:", ssrData);
                    }
                } catch (error) {
                    console.error("SSR API Error:", error);
                    toast.error("Unable to fetch SSR. Please try again later.");
                    return;
                }
            } else {
                console.log("isLcc is false, skipping SSR.");
            }

            // Only navigate if we have fare details
            if (fareDetails) {
                console.log("Final fareDetails before navigation:", fareDetails);
                console.log("Final isLCC value before navigation:", isLccValue);
                navigate("/flight-booking", {
                    state: {
                        segment: flight.Segments[0][0],
                        fareQuoteDetails: fareDetails,
                        ssrDetails,
                        searchDetails,
                        rawFareData: results,
                        traceId,
                        IsLCC: isLccValue
                    }
                });
            } else {
                console.error("No fare details available for navigation");
            }

        } catch (error) {
            const errorMessage =
                error?.response?.data?.data?.Response?.Error?.ErrorMessage ||
                error?.message ||
                "Something went wrong while fetching data.";
            toast.error(errorMessage);
        }
    };

    const handleCardClick = () => {
        console.log("Clicked Flight Details:", flight);
        const clickindex = flight.ResultIndex;
        console.log("clicked resultindex", flight.ResultIndex);
        console.log("clicked traceId", traceId);
        console.log("Current FareBreakdown:", fareBreakdown);
        console.log("Current FareQuoteDetails:", fareQuoteDetails);
        if (traceId && resultIndex !== undefined && resultIndex !== null) {
            fetchFareQuoteAndSSR(traceId, clickindex);
        }
    };

    const renderFlightSegment = (segment) => {
        const depTime = new Date(segment.Origin.DepTime).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });
        const arrTime = new Date(segment.Destination.ArrTime).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });

        return (
            <Box
                sx={{ mb: 2, p: 2, border: "1px solid #ddd", borderRadius: 2 }}
            >
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                        <Typography variant="subtitle2">
                            <FlightTakeoffIcon fontSize="small" sx={{ mr: 0.5 }} />
                            {segment.Origin.Airport.CityName} ({segment.Origin.Airport.AirportCode}) - {depTime}
                        </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <Typography variant="subtitle2">
                            <FlightLandIcon fontSize="small" sx={{ mr: 0.5 }} />
                            {segment.Destination.Airport.CityName} ({segment.Destination.Airport.AirportCode}) - {arrTime}
                        </Typography>
                    </Grid>
                </Grid>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Airline: {segment.Airline.AirlineName} ({segment.Airline.FlightNumber}) | Baggage: {segment.Baggage}
                </Typography>
            </Box>
        );
    };

    const fare = flight.FareBreakdown?.[0]?.RootFareTotal || 0;

    return (
        <Card
            sx={{ mb: 4, borderRadius: 3, boxShadow: 3, cursor: "pointer" }}
            onClick={handleCardClick}
        >
            <CardContent>
                <Grid container justifyContent="space-between" alignItems="center" mb={2}>
                    <Typography variant="h6" component="div">
                        Flight Option
                    </Typography>
                    <Typography variant="h6" color="primary">
                        ₹{fare.toLocaleString()}
                    </Typography>
                </Grid>

                <Box>
                    {flight.Segments.map((segmentGroup, idx) => (
                        <Box
                            key={idx}
                            sx={{
                                border: "1px solid #e0e0e0",
                                borderRadius: 2,
                                p: 2,
                                mb: 2,
                                backgroundColor: "#f9f9f9",
                            }}
                        >
                            <Chip
                                label={getTripLabel(segmentGroup[0]?.TripIndicator, idx)}
                                size="small"
                                color="info"
                                sx={{ mb: 1 }}
                            />
                            <Divider sx={{ mb: 2 }} />
                            {segmentGroup.map((segment, index) => renderFlightSegment(segment))}
                        </Box>
                    ))}
                </Box>

                <Divider sx={{ mt: 2, mb: 1 }} />
                <Typography variant="body2" color="text.secondary">
                    Refundable: <strong>{flight.IsRefundable ? "Yes" : "No"}</strong>
                </Typography>
            </CardContent>
        </Card>
    );
};

export default FlightCard;
