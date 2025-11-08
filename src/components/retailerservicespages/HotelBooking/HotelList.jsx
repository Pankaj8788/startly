import React, { useEffect, useState, useCallback, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Backdrop from '@mui/material/Backdrop';
import CircularProgress from '@mui/material/CircularProgress';
import HotelCard from './HotelCard';
import axios from 'axios';
import { Grid, Typography } from '@mui/material';

const PAGE_SIZE = 5;

const HotelList = () => {
    const location = useLocation();
    const initialHotels = location.state?.hotels?.data || [];
    const sessionId = location.state?.sessionId;
    const searchPayload = location.state?.searchPayload;
    const [hotels, setHotels] = useState(initialHotels);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [hasMore, setHasMore] = useState(initialHotels.length >= PAGE_SIZE); // Initial check
    const observer = useRef();

    // Fetch details for a list of hotels and merge
    const fetchHotelDetailsForList = useCallback(async (hotelList) => {
        const jwtToken = sessionStorage.getItem('jwtToken');
        if (!jwtToken || !hotelList.length) return hotelList;

        try {
            const requests = hotelList.map(hotel =>
                axios.post(
                    'https://testapi.ipaisa.co.in/myapp/hotels/static-details',
                    // Note: The key is 'HotelCodes' but we're sending a single code.
                    // The API might be designed to accept an array.
                    { HotelCodes: hotel.HotelCode },
                    { headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${jwtToken}` } }
                )
            );

            const responses = await Promise.all(requests);
            let detailsMap = {};

            responses.forEach(response => {
                // MODIFICATION START: Parse the provided API response structure.
                // The new structure is response.data.data for a single hotel's details.
                if (response.data?.status === 'SUCCESS' && response.data?.data) {
                    const detail = response.data.data;
                    // Use the hotelCode from the details response to create a map.
                    // It's assumed detail.hotelCode value will match the original hotel.HotelCode value.
                    if (detail.hotelCode) {
                        detailsMap[detail.hotelCode] = detail;
                    }
                }
                // MODIFICATION END
            });

            // Merge details into the hotel list
            return hotelList.map(hotel =>
                detailsMap[hotel.HotelCode]
                    ? { ...hotel, ...detailsMap[hotel.HotelCode] }
                    : hotel
            );
        } catch (error) {
            console.error("Error fetching hotel details:", error);
            // Return original list if details fetch fails
            return hotelList;
        }
    }, []);

    // Fetch hotels for a given page
    const fetchHotelsPage = useCallback(async (pageNum) => {
        setLoading(true);
        const jwtToken = sessionStorage.getItem('jwtToken');
        if (!jwtToken || !searchPayload) {
            setLoading(false);
            return;
        }
        try {
            const payload = { ...searchPayload, Page: pageNum, PageSize: PAGE_SIZE };
            const response = await axios.post(
                'https://testapi.ipaisa.co.in/myapp/hotels/search',
                payload,
                {
                    headers: {
                        'Content-Type': 'application/json', Authorization: `Bearer ${jwtToken}`,
                        'Session-ID': sessionId
                    }
                }
            );
            const newHotels = response.data?.data || response.data?.hotels || response.data?.Hotels || [];
            const hotelsWithDetails = await fetchHotelDetailsForList(newHotels);
            setHotels(prev => [...prev, ...hotelsWithDetails]);
            setHasMore(newHotels.length > 0);
        } catch (error) {
            console.error("Error fetching more hotels:", error);
            setHasMore(false); // Stop fetching on error
        }
        setLoading(false);
    }, [fetchHotelDetailsForList, searchPayload, sessionId]);

    // Infinite scroll observer
    const lastHotelRef = useCallback(node => {
        if (loading) return;
        if (observer.current) observer.current.disconnect();
        observer.current = new window.IntersectionObserver(entries => {
            if (entries[0].isIntersecting && hasMore) {
                setPage(prevPage => prevPage + 1);
            }
        });
        if (node) observer.current.observe(node);
    }, [loading, hasMore]);

    // Fetch next page when page state changes
    useEffect(() => {
        // We don't fetch on page 1, as we already have the initial data.
        if (page > 1) {
            fetchHotelsPage(page);
        }
    }, [page, fetchHotelsPage]);

    // Initial details fetch for the first batch of hotels
    useEffect(() => {
        (async () => {
            // Avoid refetching if hotels already have details
            if (initialHotels.length > 0 && !initialHotels[0].description) {
                setLoading(true);
                const hotelsWithDetails = await fetchHotelDetailsForList(initialHotels);
                console.log(hotelsWithDetails);
                setHotels(hotelsWithDetails);
                setLoading(false);
            }
        })();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []); // Run only on initial mount

    return (
        <>
            <Backdrop sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 2 }} open={loading}>
                <CircularProgress color="inherit" />
            </Backdrop>
            <Grid container direction="row" spacing={2} justifyContent="center" sx={{ mt: '8%' }}>
                {hotels.map((hotel, index) => {
                    // Attach the ref to the last element for infinite scrolling
                    if (index === hotels.length - 1) {
                        return (
                            <Grid item xs={12} sm={10} md={8} key={`${hotel.HotelCode}-${index}`} ref={lastHotelRef}>
                                <HotelCard hotel={hotel} />
                            </Grid>
                        );
                    } else {
                        return (
                            <Grid item xs={12} sm={10} md={8} key={`${hotel.HotelCode}-${index}`}>
                                <HotelCard hotel={hotel} />
                            </Grid>
                        );
                    }
                })}
            </Grid>
            {!loading && hotels.length === 0 && (
                <Typography variant="h6" align="center" sx={{ mt: 5 }}>No hotels found for the selected criteria.</Typography>
            )}
        </>
    );
};

export default HotelList;
