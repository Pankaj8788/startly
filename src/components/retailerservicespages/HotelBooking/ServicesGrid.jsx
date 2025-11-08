import React from "react";
import {
  Box,
  Card,
  CardMedia,
  Typography,
  ImageList,
  ImageListItem,
} from "@mui/material";

// Importing images
import RoomsImg from "../../../res/Services/HotelBooking/Rooms.jpg";
import Dining from "../../../res/Services/HotelBooking/Dining.jpg";
import WeddingPakagesImg from "../../../res/Services/HotelBooking/WeddingPakagesImg.jpg";
import Conference_Meetings from "../../../res/Services/HotelBooking/Conferences_Meetings.svg";
import Services_Facilities from "../../../res/Services/HotelBooking/Services_Facilities.svg";

const services = [
  { title: "Dining", image: Dining },
  { title: "Conferences & Meetings", image: Conference_Meetings },
  { title: "Services & Facilities", image: Services_Facilities },
  { title: "Wedding Packages", image: WeddingPakagesImg },
];

const ServicesGrid = () => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        gap: { xs: "2rem", md: "6%" },
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#e8e3e3",
        padding:'2rem',
        maxWidth: "1200px",
        margin: "5% auto",
      }}
    >
      {/* Left Side: Rooms Image */}
      <Card
        sx={{
          width: { xs: "100%", md: 400 },
          height: { xs: 400, md: 560 },
          borderRadius: "40px",
          overflow: "hidden",
          boxShadow: "none",
          position: "relative",
        }}
      >
        <CardMedia
          component="img"
          sx={{ width: "100%", height: "100%", objectFit: "cover" }}
          image={RoomsImg}
          alt="Rooms"
        />
        <Typography
          variant="h6"
          fontWeight="bold"
          align="center"
          sx={{
            position: "absolute",
            bottom: "10%",
            left: "50%",
            transform: "translateX(-50%)",
            color: "white",
            textShadow: "2px 2px 4px rgba(0, 0, 0, 0.5)",
          }}
        >
          Rooms
        </Typography>
      </Card>

      {/* Right Side: Optimized Image Grid */}
      <ImageList
        sx={{ width: { xs: "100%", md: "600px" } }}
        cols={2}
        gap={16}
      >
        {services.map((service, index) => (
          <ImageListItem key={index}>
            <Card
              sx={{
                width: "100%",
                height: { xs: 200, sm: 260 },
                borderRadius: "22px",
                overflow: "hidden",
                boxShadow: "none",
                position: "relative",
              }}
            >
              <CardMedia
                component="img"
                sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                image={service.image}
                alt={service.title}
              />
              <Typography
                variant="h6"
                fontWeight="bold"
                align="center"
                sx={{
                  position: "absolute",
                  bottom: "10%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  color: "white",
                  textShadow: "2px 2px 4px rgba(0, 0, 0, 0.5)",
                }}
              >
                {service.title}
              </Typography>
            </Card>
          </ImageListItem>
        ))}
      </ImageList>
    </Box>
  );
};

export default ServicesGrid;
