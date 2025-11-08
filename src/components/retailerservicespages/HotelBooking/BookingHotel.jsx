import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import {
  Box,
  Typography,
  Grid,
  Chip,
  Divider,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Tooltip,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import {
  Phone,
  LocationOn,
  Star,
  Directions,
  Flight,
  Restaurant,
} from "@mui/icons-material";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { IconButton } from "@mui/material";
import { ArrowForward } from "@mui/icons-material";
import { styled } from "@mui/system";
import {
  Pool,
  Wifi,
  FitnessCenter,
  LocalParking,
  Spa,
  LocalBar,
  BusinessCenter,
  AcUnit,
  Pets,
  Room,
  RoomService,
  AirportShuttle,
  Lock,
  Luggage,
  Newspaper,
  Elevator,
  SupportAgent,
  ConfirmationNumber,
  Accessible,
  Coffee,
  Bathroom,
  MeetingRoom,
  LocalLaundryService,
  SmokeFree,
  DirectionsCar,
  AirlineSeatFlat,
} from "@mui/icons-material";
import BookingValidation from "./BookingValidation";
import { useBooking } from "./BookingContext";

const SwipeButton = styled(IconButton)(({ processing }) => ({
  background: "linear-gradient(90deg, #3f51b5, #2196f3)", // Blue gradient
  color: "white",
  padding: "15px",
  borderRadius: "50%",
  boxShadow: "0px 4px 16px rgba(33, 150, 243, 0.3)", // Blue shadow
  border: "2px solid #fff", // White border for contrast
  transition: "background 0.5s ease-in-out",
  animation: processing ? "fillColor 2s forwards" : "pulse 2s infinite",

  "@keyframes pulse": {
    "0%": { transform: "scale(1)" },
    "50%": { transform: "scale(1.05)" },
    "100%": { transform: "scale(1)" },
  },

  "@keyframes fillColor": {
    "0%": {
      background: "linear-gradient(90deg, #1976d2, #2196f3)",
    },
    "50%": {
      background: "linear-gradient(90deg, #64b5f6, #1976d2)",
    },
    "100%": { background: "linear-gradient(90deg, #3f51b5, #2196f3)" },
  },

  "&:hover": {
    transform: "none",
    background: "linear-gradient(90deg, #1976d2, #2196f3)", // Slightly darker on hover
  },
}));

const BookingHotel = () => {
  const [processing, setProcessing] = useState(false);
  const [selectedRoomIndex, setSelectedRoomIndex] = useState(0);
  const { setBookingCode } = useBooking();

  const [hotelData, setHotelData] = useState(null);
  const [hotelValidation, setHotelValidation] = useState(null);
  const location = useLocation();
  const hotel = location.state?.hotel;

  const [swipeProgress, setSwipeProgress] = useState(0);
  const [isSwiping, setIsSwiping] = useState(false);
  const swipeRef = React.useRef();

  const formikRef = useRef();

  useEffect(() => {
    const formik = formikRef.current;
    if (
      formik &&
      formik.values &&
      formik.values.guests &&
      formik.values.guests[0]
    ) {
      formik.values.children?.forEach((child, idx) => {
        if (child.phoneNo !== formik.values.guests[0].phoneNo) {
          formik.setFieldValue(
            `children[${idx}].phoneNo`,
            formik.values.guests[0].phoneNo
          );
        }
        if (child.email !== formik.values.guests[0].email) {
          formik.setFieldValue(
            `children[${idx}].email`,
            formik.values.guests[0].email
          );
        }
      });
    }
  }, []);

  if (!hotel) {
    return <Typography variant="h6">No hotel data found. Please go back and select a hotel.</Typography>;
  }

  // --- SAFE VARIABLE DEFINITIONS TO PREVENT CRASHES ---
  const hotelName = hotel.hotelName || hotel.HotelName || 'Hotel Name Unavailable';
  const rating = hotel.hotelRating || hotel.HotelRating;
  const address = hotel.address || hotel.Address || 'Address unavailable.';
  const phoneNumber = hotel.phoneNumber || hotel.PhoneNumber || 'Phone unavailable.';
  const imageUrl = (hotel.images && hotel.images[0]) || hotel.ImageUrl || 'https://via.placeholder.com/1200x300?text=Hotel+Image';
  const description = hotel.description || hotel.Description || '';
  const checkInTime = hotel.checkInTime || hotel.CheckInTime || 'N/A';
  const checkOutTime = hotel.checkOutTime || hotel.CheckOutTime || 'N/A';
  const currency = hotel.Currency || 'USD';
  // FIX: Ensure 'facilities' and 'rooms' are always arrays to prevent .map() error.
  const facilities = hotel.hotelFacilities || hotel.HotelFacilities || [];
  const rooms = hotel.Rooms || [];
  // --- END SAFE VARIABLE DEFINITIONS ---

  const facilityIcons = {
    "Swimming Pool": <Pool />,
    "Free WiFi": <Wifi />,
    Gym: <FitnessCenter />,
    Restaurant: <Restaurant />,
    Parking: <LocalParking />,
    Spa: <Spa />,
    Bar: <LocalBar />,
    "Business Center": <BusinessCenter />,
    "Air Conditioning": <AcUnit />,
    "Pet Friendly": <Pets />,
    "Room Service": <RoomService />,
    "Airport Shuttle": <AirportShuttle />,
    "Safe-deposit box at front desk": <Lock />,
    "Luggage storage": <Luggage />,
    "Newspapers in lobby (surcharge)": <Newspaper />,
    Elevator: <Elevator />,
    "Concierge services": <SupportAgent />,
    "24-hour front desk": <Room />,
    "Tours/ticket assistance": <ConfirmationNumber />,
    "Wheelchair accessible path of travel": <Accessible />,
    "Coffee shop or café": <Coffee />,
    "Accessible bathroom": <Bathroom />,
    "One meeting room": <MeetingRoom />,
    "Free self parking": <LocalParking />,
    "Dry cleaning/laundry service": <LocalLaundryService />,
    "Free valet parking": <DirectionsCar />,
    "Smoke-free property": <SmokeFree />,
    "Braille or raised signage": <AirlineSeatFlat />,
    "In-room accessibility": <Accessible />,
    "Wheelchair accessible parking": <Accessible />,
  };

  const renderStars = (rating) => {
    const numericRating = parseInt(rating, 10) || 0;
    return Array.from({ length: 5 }, (_, i) =>
      i < numericRating ? (
        <Star key={i} sx={{ color: "#FFD700", fontSize: "1.2rem" }} />
      ) : (
        <Star key={i} sx={{ color: "#ddd", fontSize: "1.2rem" }} />
      )
    );
  }


  const parseAttractions = (attractions) => {
    if (!attractions) return { attractionsList: [], airportsList: [] };
    const parser = new DOMParser();
    const doc = parser.parseFromString(attractions, "text/html");
    const attractionsList = [];
    const airportsList = [];

    doc.querySelectorAll("p").forEach((p) => {
      const text = p.textContent.trim();
      if (text.includes("km") || text.includes("mi")) {
        if (text.toLowerCase().includes("airport")) {
          airportsList.push(text);
        } else {
          attractionsList.push(text);
        }
      }
    });

    return { attractionsList, airportsList };
  };

  const attractionsObject = hotel.attractions || hotel.Attractions;
  const attractionsData = attractionsObject?.["1) "] ?? "";
  const { attractionsList, airportsList } = parseAttractions(attractionsData);

  const handleBookNowClick = async () => {
    if (!rooms || rooms.length === 0) {
      alert("No rooms available for booking");
      return;
    }

    const bookingCode = rooms[selectedRoomIndex]?.BookingCode;
    if (!bookingCode) {
      alert("No booking code available for the selected room");
      return;
    }

    setBookingCode(bookingCode);
    setProcessing(true);

    console.log("Selected Booking Code:", bookingCode);

    const authToken = sessionStorage.getItem("jwtToken");
    const apiUrl = "https://testapi.ipaisa.co.in/myapp/hotels/prebook";

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
        body: JSON.stringify({
          BookingCode: bookingCode,
          PaymentMode: "Limit",
        }),
      });

      const data = await response.json();
      console.log("API Response:", data);

      if (data.Status && data.Status.Code === 200) {
        alert("Hotel validation successful! You can now proceed with booking.");
        if (data.HotelResult && data.HotelResult.length > 0) {
          setHotelData(data.HotelResult[0]);
        }
        if (data.ValidationInfo) {
          setHotelValidation(data.ValidationInfo);
          console.log("Validation Info:", data.ValidationInfo);
        }
      } else {
        const errorMessage =
          data.Status?.Description || data.message || "Hotel validation failed";
        alert(`Error: ${errorMessage}`);
      }
    } catch (error) {
      console.error("There was a problem with the API call:", error);
      alert("Network error occurred. Please try again.");
    } finally {
      setTimeout(() => {
        setProcessing(false);
      }, 2000);
    }
  };

  const handleSwipeStart = (e) => {
    setIsSwiping(true);
  };

  const handleSwipeMove = (e) => {
    if (!isSwiping) return;
    const clientX = e.type.includes("touch")
      ? e.touches[0].clientX
      : e.clientX;
    const rect = swipeRef.current.getBoundingClientRect();
    let progress = (clientX - rect.left) / rect.width;
    progress = Math.max(0, Math.min(1, progress));
    setSwipeProgress(progress);
  };

  const handleSwipeEnd = () => {
    setIsSwiping(false);
    if (swipeProgress > 0.85) {
      setSwipeProgress(1);
      handleBookNowClick();
      setTimeout(() => setSwipeProgress(0), 1000);
    } else {
      setSwipeProgress(0);
    }
  };

  return (
    <Box sx={{ padding: 3, maxWidth: 1200, margin: "0 auto", marginTop: "4%" }}>
      {/* Hotel Name and Rating */}
      <Box sx={{ position: "relative", height: 300, mb: 4, borderRadius: 2, overflow: 'hidden' }}>
        <img
          src={imageUrl}
          alt={hotelName}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
        <Box
          sx={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            background:
              "linear-gradient(to top, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0))",
            padding: 3,
          }}
        >
          <Typography variant="h3" fontWeight="bold" color="white">
            {hotelName}
          </Typography>
          <Box display="flex" alignItems="center" gap={1}>
            {renderStars(rating)}
            <Typography variant="body1" color="white">
              {rating}-Star Hotel
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Address and Contact */}
      <Grid container spacing={2} mb={4}>
        <Grid item xs={12} md={6}>
          <Box display="flex" alignItems="center" gap={1}>
            <LocationOn color="primary" />
            <Typography variant="body1">{address}</Typography>
          </Box>
        </Grid>
        <Grid item xs={12} md={6}>
          <Box display="flex" alignItems="center" gap={1}>
            <Phone color="primary" />
            <Typography variant="body1">{phoneNumber}</Typography>
          </Box>
        </Grid>
      </Grid>

      <Divider sx={{ my: 3 }} />

      {/* Using the safe 'rooms' variable for mapping */}
      {rooms.map((room, index) => (
        <Accordion
          key={index}
          sx={{
            mb: 2,
            transition: "all 0.3s",
            "&:hover": { boxShadow: 3 },
            border: selectedRoomIndex === index ? "2px solid #1976d2" : "none",
            backgroundColor:
              selectedRoomIndex === index ? "#f3f8ff" : "transparent",
          }}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={selectedRoomIndex === index}
                    onChange={(e) => {
                      e.stopPropagation();
                      setSelectedRoomIndex(index);
                    }}
                    sx={{ mr: 2 }}
                  />
                }
                label=""
                sx={{ mr: 0 }}
              />
              <Typography variant="h6" fontWeight="bold" sx={{ flexGrow: 1 }}>
                {Array.isArray(room.Name)
                  ? room.Name.join(", ")
                  : room.Name || "Room"}
              </Typography>
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            <Box display="flex" alignItems="center" gap={1} mb={1}>
              <Restaurant color="primary" />
              <Typography variant="body1" color="text.secondary">
                {room.MealType}
              </Typography>
            </Box>
            <Box mt={2}>
              <Typography variant="body1">
                <strong>Total Fare:</strong>{" "}
                <span style={{ color: "#4CAF50", fontWeight: "bold" }}>
                  {currency} {room.TotalFare?.toFixed(2)}
                </span>
              </Typography>
              <Typography variant="body1">
                <strong>Tax:</strong> {currency}{" "}
                {room.TotalTax?.toFixed(2)}
              </Typography>
              <Typography variant="body1">
                <strong>Inclusion:</strong> {room.Inclusion}
              </Typography>
              <Typography variant="body1" sx={{ color: "red" }}>
                <strong>Promotion:</strong>{" "}
                {Array.isArray(room.RoomPromotion)
                  ? room.RoomPromotion.join(", ")
                  : room.RoomPromotion || "No promotion"}
              </Typography>
              <Typography variant="body1" color="error">
                <strong>Cancellation Policy:</strong>{" "}
                {Array.isArray(room.CancelPolicies)
                  ? room.CancelPolicies.map((policy, i) => {
                    if (policy.CancellationCharge === 0) {
                      return (
                        <span key={i}>
                          No cancellation charge if cancelled before{" "}
                          <b>{policy.FromDate}</b>
                          <br />
                        </span>
                      );
                    } else if (policy.CancellationCharge === 100) {
                      return (
                        <span key={i}>
                          100% cancellation charge if cancelled after{" "}
                          <b>{policy.FromDate}</b>
                          <br />
                        </span>
                      );
                    } else {
                      return (
                        <span key={i}>
                          {policy.CancellationCharge}% cancellation charge if
                          cancelled after <b>{policy.FromDate}</b>
                          <br />
                        </span>
                      );
                    }
                  })
                  : "No cancellation policy available"}
              </Typography>
            </Box>
          </AccordionDetails>
        </Accordion>
      ))}

      <Divider sx={{ my: 3 }} />

      {/* Hotel Facilities - using the safe 'facilities' variable */}
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Hotel Facilities
      </Typography>
      <Grid container spacing={1}>
        {facilities.map((facility, index) => (
          <Grid item key={index}>
            <Tooltip title={facility} arrow>
              <Chip
                icon={facilityIcons[facility] || null}
                label={facility}
                variant="outlined"
                sx={{ backgroundColor: "#e3f2fd", fontWeight: "bold" }}
              />
            </Tooltip>
          </Grid>
        ))}
      </Grid>

      <Divider sx={{ my: 3 }} />

      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Location
      </Typography>
      <Box sx={{ height: 300, borderRadius: 3, overflow: "hidden" }}>
        <iframe
          title="hotel-location"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          src={`https://www.google.com/maps?q=${encodeURIComponent(
            address
          )}&output=embed`}
          allowFullScreen
        />
      </Box>

      <Box
        sx={{ padding: 3, maxWidth: 1200, margin: "0 auto", marginTop: "4%" }}
      >
        {/* Nearby Attractions */}
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Nearby Attractions
        </Typography>
        <List>
          {attractionsList.map((attraction, index) => (
            <ListItem
              key={index}
              sx={{ "&:hover": { backgroundColor: "#f5f5f5" } }}
            >
              <ListItemIcon>
                <Directions color="primary" />
              </ListItemIcon>
              <ListItemText primary={attraction} />
            </ListItem>
          ))}
        </List>

        {/* Nearby Airports */}
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          Nearby Airports
        </Typography>
        <List>
          {airportsList.map((airport, index) => (
            <ListItem key={index}>
              <ListItemIcon>
                <Flight color="primary" />
              </ListItemIcon>
              <ListItemText primary={airport} />
            </ListItem>
          ))}
        </List>
      </Box>

      <Divider sx={{ my: 3 }} />

      {/* Hotel Description */}
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Hotel Description
      </Typography>
      <Box
        sx={{ lineHeight: 1.6 }}
        dangerouslySetInnerHTML={{ __html: description }}
      />

      <Divider sx={{ my: 3 }} />

      {/* Check-In/Check-Out */}
      <Typography variant="h5" fontWeight="bold" gutterBottom>
        Check-In & Check-Out
      </Typography>
      <Typography variant="body1">
        <strong>Check-In:</strong> {checkInTime}
      </Typography>
      <Typography variant="body1">
        <strong>Check-Out:</strong> {checkOutTime}
      </Typography>

      {/* Selected Room Summary Card */}
      {!hotelValidation && (
        <Box
          sx={{
            position: "fixed",
            bottom: 90,
            right: 20,
            zIndex: 1000,
            minWidth: 320,
            maxWidth: 400,
          }}
        >
          <Box sx={{ boxShadow: 3, borderRadius: 2, bgcolor: "#fff", p: 2, mb: 2 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Selected Room Details
            </Typography>
            {rooms && rooms[selectedRoomIndex] ? (
              <>
                <Typography variant="subtitle1" fontWeight="bold">
                  {Array.isArray(rooms[selectedRoomIndex].Name)
                    ? rooms[selectedRoomIndex].Name.join(", ")
                    : rooms[selectedRoomIndex].Name || "Room"}
                </Typography>
              </>
            ) : (
              <Typography variant="body2" color="text.secondary">
                No room selected.
              </Typography>
            )}
          </Box>
        </Box>
      )}

      {/* Book Now Button */}
      {!hotelValidation && (
        <Box
          sx={{
            position: "fixed",
            bottom: 20,
            right: 20,
            zIndex: 1000,
          }}
        >
          <Box
            ref={swipeRef}
            sx={{
              position: "relative",
              width: 250,
              height: 56,
              background: "linear-gradient(135deg, #3f51b5, #2196f3)",
              borderRadius: "28px",
              overflow: "hidden",
              boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
              userSelect: "none",
              cursor: isSwiping ? "grabbing" : "pointer",
              mt: 2,
            }}
            onMouseDown={handleSwipeStart}
            onMouseMove={handleSwipeMove}
            onMouseUp={handleSwipeEnd}
            onMouseLeave={handleSwipeEnd}
            onTouchStart={handleSwipeStart}
            onTouchMove={handleSwipeMove}
            onTouchEnd={handleSwipeEnd}
          >
            <Box
              sx={{
                position: "absolute",
                left: `${swipeProgress * 100}%`,
                top: 0,
                transform: "translateX(-50%)",
                height: "100%",
                display: "flex",
                alignItems: "center",
                transition: isSwiping ? "none" : "left 0.3s",
                zIndex: 2,
              }}
            >
              <IconButton
                sx={{
                  background: "#fff",
                  color: "#1976d2",
                  boxShadow: 2,
                  width: 48,
                  height: 48,
                  borderRadius: "50%",
                  pointerEvents: "none",
                }}
                disableRipple
              >
                <ArrowForward fontSize="large" />
              </IconButton>
            </Box>
            <Typography
              variant="subtitle1"
              sx={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 0,
                bottom: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#fff",
                opacity: swipeProgress < 0.5 ? 1 : 0.5,
                fontWeight: "bold",
                zIndex: 1,
                pointerEvents: "none",
              }}
            >
              Slide to Book
            </Typography>
          </Box>
        </Box>
      )}
      {hotelData && (
        <BookingValidation
          hotelData={hotelData}
          hotelValidation={hotelValidation}
          formikRef={formikRef}
        />
      )}
    </Box>
  );
};

export default BookingHotel;
