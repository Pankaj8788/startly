import React, { memo } from "react";
import { Box, Card, CardContent, CardMedia, Grid, Typography, Button } from "@mui/material";
import { LazyLoadImage } from 'react-lazy-load-image-component';  // Import lazy loading

import Meetings from "../../../res/Services/HotelBooking/Meetings.jpg";
import RomanticDining from "../../../res/Services/HotelBooking/RomanticDining.jpg";
import Honeymoon from "../../../res/Services/HotelBooking/Honeymoon.jpg";

const SpecialOffers = () => {
    const cardData = [
        {
          title: "Honeymoon",
          image: Honeymoon,
          description: "Indulge in a Memorable One-Time Romantic Dinner for Two",
          price: "₹699",
          unit: "/night",
          category: "Room", // Added category
        },
        {
          title: "Meetings",
          image: Meetings,
          description: "Experience an Exclusively Private Environment to Boost Your Productivity",
          price: "₹999",
          unit: "/night",
          category: "Conference & Meeting", // Added category
        },
        {
          title: "Romantic Dining",
          image: RomanticDining,
          description: "Indulge in a Memorable One-Time Romantic Dinner for Two",
          price: "₹499",
          unit: "/table",
          category: "Dining", // Added category
        },
      ];

  return (
    <Box
      sx={{
        maxWidth: 1200,
        margin: "0 auto",
        padding: { xs: 2, md: 0 },
        borderRadius: "16px",
      }}
    >
                {/* Title Section */}
                <Typography
                    variant="h5"
                    fontWeight="bold"
                    align="start"
                    sx={{ color: "#65AEF2", mb: 2 }}
                >
                    Special Offers
                </Typography>
                <Grid container spacing={4}>
                    <Grid item xs={12} md={8}>
                        <Typography
                            variant="h4"
                            fontWeight="bold"
                            align="start"
                            sx={{ color: "#333", mb: 2 }}
                        >
                            Best offer of the month
                        </Typography>
                    </Grid>
                    <Grid item xs={12} md={4}>
                        {/* View All Button */}
                        <Box sx={{ textAlign: "center"}}>
                            <Button
                                sx={{
                                    color: "#65AEF2",
                                    fontWeight: "bold",
                                    textTransform:"none",
                                    fontSize:"18px"
                                }}
                            >
                                View all
                            </Button>
                        </Box>
                    </Grid>
                </Grid>
                <Typography
                    variant="body1"
                    align="start"
                    sx={{ color: "#666", mb: 4 }}
                >
                    Experience Fantastic Benefits and Obtain Better Rates When You Make a
                    Direct Booking on Our Official Website
                </Typography>

        {/* Offers Grid */}
        <Grid container spacing={4}>
        {cardData.map((card, index) => (
            <Grid item xs={12} md={4} key={index}>
            <Card
                sx={{
                backgroundColor: "#fff",
                borderRadius: "30px",
                boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.3)",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                padding:'1rem'
                }}
            >
                {/* Card Image */}
                <LazyLoadImage
                    effect="blur"  // Adds a blur effect before the image is loaded
                    component="img"
                    src={card.image}
                    alt={card.title}
                    height={240}
                    width="100%"
                    style={{
                        objectFit: "cover",
                        borderTopLeftRadius: "16px",
                        borderTopRightRadius: "16px",
                        borderRadius:"25px"
                    }}
                />

                {/* Card Content */}
                <CardContent
                sx={{
                    flexGrow: 1,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                }}
                >
                {/* Category */}
                <Typography
                    variant="body2"
                    fontWeight="bold"
                    sx={{ color: "#65AEF2"}}
                >
                    {card.category} {/* Added category text */}
                </Typography>

                {/* Title */}
                <Typography
                    variant="h6"
                    fontWeight="bold"
                    sx={{ color: "#333"}}
                >
                    {card.title}
                </Typography>

                {/* Description */}
                <Typography
                    variant="body1"
                    sx={{ color: "#666", fontSize:'12px' }}
                >
                    {card.description}
                </Typography>

                {/* Price */}
                <Typography
                    sx={{ color: "#333", fontWeight: "bold", fontSize: "30px"}}
                >
                    {card.price}{" "}
                    <span style={{ fontSize: "0.8rem", color: "#666" }}>
                    {card.unit}
                    </span>
                </Typography>
                </CardContent>
            </Card>
            </Grid>
        ))}
        </Grid>
    </Box>
  );
};

export default memo(SpecialOffers);  // Wrap the component in React.memo