import React, { useState, lazy, Suspense } from "react";
import { useQuery } from "@tanstack/react-query";
import {
    Container,
    Grid,
    Box,
    CircularProgress,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
} from "@mui/material";
import { fetchCountries, fetchCities, fetchHotels } from "./api";
import ImageScroller from "./ImageScroller";
import BookingForm from "./BookingForm";

const ServicesGrid = lazy(() => import("./ServicesGrid"));
const SpecialOffers = lazy(() => import("./SpecialOffers"));

const HotelLanding = () => {
    const [selectedCountryCode, setSelectedCountryCode] = useState("AE"); // Default to Dubai
    const [currentPage, setCurrentPage] = useState(1);
    const [checkInDate, setCheckInDate] = useState(null);
    const [checkOutDate, setCheckOutDate] = useState(null);
    const [adults, setAdults] = useState(0);
    const [children, setChildren] = useState(0);

    // Fetch cities based on selected country
    const { data: cities = [] } = useQuery({
        queryKey: ["cities", selectedCountryCode],
        queryFn: () => fetchCities(selectedCountryCode),
        enabled: !!selectedCountryCode,
    });

    const { data: hotels = [] } = useQuery({
        queryKey: ["hotels", selectedCountryCode, currentPage],
        queryFn: () => fetchHotels(selectedCountryCode, currentPage),
        keepPreviousData: true,
    });

    const handleBookNow = () => {
        console.log("Booking details:", {
            checkInDate,
            checkOutDate,
            adults,
            children,
        });
    };

    return (
        <Box>
            {/* Scrollable Images Section */}
            <Box>
                <ImageScroller />
            </Box>

            {/* Country Selector */}
          

            {/* Booking Form */}
            <Grid sx={{ marginTop: "4%" }}>
                <BookingForm
                    selectedCountryCode={selectedCountryCode}
                    setSelectedCountryCode={setSelectedCountryCode}
                    checkInDate={checkInDate}
                    setCheckInDate={setCheckInDate}
                    checkOutDate={checkOutDate}
                    setCheckOutDate={setCheckOutDate}
                    adults={adults}
                    setAdults={setAdults}
                    children={children}
                    setChildren={setChildren}
                    cities={cities}
                    handleBookNow={handleBookNow}
                />

            </Grid>

            {/* Services & Special Offers */}
            <Suspense fallback={<CircularProgress />}>
                <Grid sx={{ marginTop: "4%" }}>
                    <ServicesGrid />
                </Grid>
                <Grid sx={{ marginTop: "4%" }}>
                    <SpecialOffers />
                </Grid>
            </Suspense>
        </Box>
    );
};

export default React.memo(HotelLanding);
