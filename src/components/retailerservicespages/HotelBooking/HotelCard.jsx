import React, { useState } from "react";
import {
    Card,
    CardContent,
    CardMedia,
    Typography,
    Grid,
    Chip,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Box,
} from "@mui/material";
import { Phone } from "@mui/icons-material";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import { useNavigate } from "react-router-dom";

const HotelCard = ({ hotel, customization = {} }) => {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);

    if (!hotel) return null;

    // --- CORRECTIONS START ---
    // Use the correct camelCase properties from the API response.
    // The '||' operator provides a fallback to the old PascalCase names for robustness.
    const hotelName = hotel.hotelName || hotel.HotelName;
    const address = hotel.address || hotel.Address;
    const rating = hotel.hotelRating || hotel.HotelRating;
    const description = hotel.description || hotel.Description;
    const facilities = hotel.hotelFacilities || hotel.HotelFacilities || [];
    const phoneNumber = hotel.phoneNumber || hotel.PhoneNumber;
    // Use the 'images' array for the image, falling back to 'ImageUrl'.
    const imageUrl = hotel.images?.[0] || hotel.ImageUrl;
    // Use 'mapCoordinates' for the map source, falling back to 'Map'.
    const mapCoordinates = hotel.mapCoordinates || hotel.Map;
    // --- CORRECTIONS END ---

    const renderStars = (rating) => {
        // Safely parse rating string to a number.
        const numericRating = parseInt(rating, 10) || 0;
        return Array.from({ length: 5 }, (_, i) =>
            i < numericRating ? (
                <StarIcon key={i} sx={{ color: "#FFD700" }} />
            ) : (
                <StarBorderIcon key={i} sx={{ color: "#FFD700" }} />
            )
        );
    };

    const mapSrc = mapCoordinates
        ? `https://maps.google.com/maps?q=${mapCoordinates.replace("|", ",")}&output=embed`
        : null;

    const displayedFacilities = facilities.slice(0, 4);
    const remainingCount = facilities.length - displayedFacilities.length;

    const extractDescription = (desc) => {
        if (!desc) return {};
        // These regexes are designed to parse the HTML in the description field.
        const headlineMatch = desc.match(/HeadLine\s*:\s*(.*?)<\/p>/i);
        const locationMatch = desc.match(/Location\s*:\s*(.*?)<\/p>/i);
        const specialInstructionsMatch = desc.match(/Special Instructions\s*:\s*(.*?)<\/p>/i);
        const disclaimerMatch = desc.match(/Disclaimer notification:\s*(.*?)<\/b>/i);

        return {
            headline: headlineMatch ? headlineMatch[1].trim() : "",
            location: locationMatch ? locationMatch[1].trim() : "",
            specialInstructions: specialInstructionsMatch ? specialInstructionsMatch[1].trim() : "",
            disclaimer: disclaimerMatch ? disclaimerMatch[1].trim() : "",
        };
    };

    const descriptionParts = extractDescription(description);

    const handleClick = () => {
        // Pass the complete, merged hotel object to the next page.
        navigate("/bookinghotel", { state: { hotel } });
    };

    return (
        <Card
            onClick={handleClick}
            sx={{
                display: "flex",
                flexDirection: { xs: 'column', md: 'row' }, // Stack on small screens
                width: "100%",
                borderRadius: 4,
                boxShadow: customization.boxShadow || 5,
                margin: customization.cardMargin || "20px auto",
                padding: customization.cardPadding || 2,
                background: customization.background || "linear-gradient(to bottom, #ffffff, #f8f8f8)",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                "&:hover": {
                    transform: customization.hoverTransform || "scale(1.02)",
                    boxShadow: 8,
                },
                cursor: 'pointer',
                ...customization.cardStyle,
            }}
        >
            {/* Hotel Image */}
            {imageUrl && (
                <CardMedia
                    component="img"
                    sx={{
                        width: { xs: '100%', md: customization.imageWidth || 220 },
                        height: { xs: 180, md: 'auto' },
                        objectFit: "cover",
                        borderRadius: "8px",
                        mr: { md: 2 },
                        mb: { xs: 2, md: 0 },
                        ...customization.imageStyle,
                    }}
                    image={imageUrl || "https://via.placeholder.com/220x220?text=No+Image"}
                    alt={hotelName}
                />
            )}

            <CardContent sx={{ flex: "1", padding: customization.contentPadding || "20px", ...customization.contentStyle }}>
                <Typography variant="h5" fontWeight="bold" gutterBottom>
                    {hotelName}
                </Typography>

                <Typography variant="body2" color="text.secondary" gutterBottom>
                    {address}
                </Typography>

                <Grid container alignItems="center" spacing={1} mt={1}>
                    <Grid item>{renderStars(rating)}</Grid>
                </Grid>

                {descriptionParts.location && (
                    <Typography variant="body2" color="text.secondary" mt={2}>
                        {descriptionParts.location}
                    </Typography>
                )}

                <Grid container spacing={1} mt={2}>
                    {displayedFacilities.map((facility, index) => (
                        <Grid item key={index}>
                            <Chip label={facility} variant="outlined" size="small" />
                        </Grid>
                    ))}
                    {remainingCount > 0 && (
                        <Grid item>
                            <Chip
                                label={`+${remainingCount} more`}
                                variant="outlined"
                                size="small"
                                onClick={(e) => { e.stopPropagation(); setOpen(true); }} // Stop propagation to prevent card click
                                sx={{ cursor: "pointer", fontWeight: "bold" }}
                            />
                        </Grid>
                    )}
                </Grid>

                <Grid container spacing={2} mt={2} alignItems="center">
                    {phoneNumber && (
                        <Grid item>
                            <Button
                                variant="contained"
                                color="success"
                                startIcon={<Phone />}
                                href={`tel:${phoneNumber}`}
                                size="small"
                                onClick={(e) => e.stopPropagation()} // Stop propagation to prevent card click
                            >
                                Call Hotel
                            </Button>
                        </Grid>
                    )}
                </Grid>
            </CardContent>

            {/* Hotel Map */}
            {mapSrc && (
                <Box
                    sx={{
                        width: { xs: '100%', md: customization.mapWidth || 200 },
                        height: { xs: 160, md: 'auto' },
                        p: { xs: 2, md: '10px' },
                        ml: { md: '16px' },
                        ...customization.mapContainerStyle,
                    }}
                >
                    <iframe
                        src={mapSrc}
                        width="100%"
                        height="100%"
                        style={{ border: "1px solid #ddd", borderRadius: 8 }}
                        allowFullScreen
                        loading="lazy"
                        title={`${hotelName} Map`}
                    ></iframe>
                </Box>
            )}

            {/* Dialog for all facilities */}
            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>All Facilities at {hotelName}</DialogTitle>
                <DialogContent>
                    <Box display="flex" flexWrap="wrap" gap={1} p={2}>
                        {facilities.map((facility, index) => (
                            <Chip key={index} label={facility} variant="outlined" />
                        ))}
                    </Box>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)} color="primary">
                        Close
                    </Button>
                </DialogActions>
            </Dialog>
        </Card>
    );
};

export default HotelCard;
