// import React from 'react';
// import {
//   Box,
//   Typography,
//   Grid,
//   Paper,
//   Button,
//   Stack,
//   Container
// } from '@mui/material';

// const RoundTripFare = ({ flightsData,fdetails,
//   handleToggleTabs,
//   showTabs,
//   activeTab,
//   durationCalculator,
//   selectedValue,
//   onRadioChange,
//   isSelected,
//   onSelect,
//  }) => {
//   const airlineCode = fdetails.Segments[0][0].Airline.AirlineCode;
//   const flightKey = `${airlineCode}-${fdetails.Segments[0][0].Airline.FlightNumber}`;
//   // ... (rest of the code, including importAllLogos and airlineLogos)
//   const importAllLogos = (requireContext) => {
//     const logos = {};
//     requireContext.keys().forEach((key) => {
//       const airlineCode = key.replace("./", "").replace(".gif", "");
//       logos[airlineCode] = requireContext(key);
//     });
//     return logos;
//   };
//   const airlineLogos = importAllLogos(
//     require.context("../Assets/Services/Flight/logos", false, /\.gif$/)
//   );

//   const theme = useTheme();
//   const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
//   const isMediumScreen = useMediaQuery(
//     theme.breakpoints.up("sm") && theme.breakpoints.down("md")
//   );

//   const [selectedCard, setSelectedCard] = useState(false);

//   const handleCardSelection = () => {
//     setSelectedCard(!selectedCard);
//   };

//   return (

//     <Paper elevation={3} sx={{ p: 2 }}>
//       <Grid container spacing={2}>
//         <Grid item xs={6}>
//           <Box sx={{ display: 'flex', alignItems: 'center' }}>
//             <Box sx={{ mr: 2 }}>{/* Add airline logo here */}</Box>
//             <Box>
//               <Typography variant="body1">{outbound.airline} - {outbound.flightNumber}</Typography>
//               <Typography variant="body2">{outbound.departureTime} - {outbound.arrivalTime}</Typography>
//               <Typography variant="body2">{outbound.duration}</Typography>
//               <Typography variant="body2">{outbound.stops}</Typography>
//             </Box>
//           </Box>
//           <Typography variant="h6">₹{outbound.price}</Typography>
//         </Grid>
//         <Grid item xs={6}>
//           <Box sx={{ display: 'flex', alignItems: 'center' }}>
//             <Box sx={{ mr: 2 }}>{/* Add airline logo here */}</Box>
//             <Box>
//               <Typography variant="body1">{inbound.airline} - {inbound.flightNumber}</Typography>
//               <Typography variant="body2">{inbound.departureTime} - {inbound.arrivalTime}</Typography>
//               <Typography variant="body2">{inbound.duration}</Typography>
//               <Typography variant="body2">{inbound.stops}</Typography>
//             </Box>
//           </Box>
//           <Typography variant="h6">₹{inbound.price}</Typography>
//         </Grid>
//       </Grid>
//       <Box sx={{ mt: 2 }}>
//         <Typography variant="h5">Total Price: ₹{totalPrice}</Typography>
//         <Button variant="contained" color="primary">View Fare & Flight Details</Button>
//       </Box>
//     </Paper>
//   );
// };

// export default RoundTripFare;

import React, { useState } from "react";
import {
  Box,
  Typography,
  Grid,
  Paper,
  Button,
  useTheme,
  useMediaQuery,
  Stack,
} from "@mui/material";
import RoundTripCard from "./RoundTripCard";
import RvFare from "./RvFare";
import RoundFlightDetailsDrawer from "./RoundFlightDetailsDrawer";
import FlightIcon from "@mui/icons-material/Flight";
import { useNavigate } from "react-router-dom";


const RoundTripFare = ({
  flightsData,
  fdetails,
  handleToggleTabs,
  showTabs,
  activeTab,
  durationCalculator,
  selectedValue,
  onRadioChange,
  isSelected,
  onSelect,
  outbound,
  inbound,
  totalPrice,
}) => {
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const handleDetailsClick = () => {
    console.log("handleDetailsClick...");
    setDrawerOpen(true);
  };
  const importAllLogos = (requireContext) => {
    const logos = {};
    requireContext.keys().forEach((key) => {
      const airlineCode = key.replace("./", "").replace(".gif", "");
      logos[airlineCode] = requireContext(key);
    });
    return logos;
  };

  const airlineLogos = importAllLogos(
    require.context("../../Assets/Services/Flight/logos", false, /\.gif$/)
  );

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const isMediumScreen = useMediaQuery(
    theme.breakpoints.up("sm") && theme.breakpoints.down("md")
  );

  console.log(outbound);

  return (
    <Paper
      elevation={9}
      //  sx={{ p: 0.5 }}
      sx={{
        width: "100%",
      }}
    >
      <Stack
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          // alignContent: "center",
          // alignItems: "center",
          // gap: 2,
          flexDirection: { md: "row", xs: "column" },
        }}
        // direction={"row"}
      >
        <Box
          display={"flex"}
          justifyContent={"center"}
          alignItems={"center"}
          flexDirection={"column"}
        >
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            width={"150px"}
            border={1}
            borderRadius={5}
            mb={-1.5}
            zIndex={1}
            sx={{ background: "white" }}
            gap={1}
          >
            <Typography>Onward</Typography>
            <FlightIcon
              sx={{ fontSize: 20, color: "#027BFE", rotate: "90deg" }}
            />
          </Box>
          <RvFare durationCalculator={durationCalculator} fdetails={outbound} />
        </Box>
        <Box
          display={"flex"}
          justifyContent={"center"}
          alignItems={"center"}
          flexDirection={"column"}
        >
          <Box
            display={"flex"}
            justifyContent={"center"}
            alignItems={"center"}
            width={"150px"}
            border={1}
            borderRadius={5}
            mb={-1.5}
            zIndex={1}
            sx={{ background: "white" }}
            gap={1}
          >
            <FlightIcon
              sx={{ fontSize: 20, color: "#027BFE", rotate: "270deg" }}
            />
            <Typography>Return</Typography>
          </Box>
          <RvFare durationCalculator={durationCalculator} fdetails={inbound} />
        </Box>

        <Box
          display={"flex"}
          justifyContent={"center"}
          gap={2}
          alignItems={"center"}
          alignContent={"center"}
          // justifyItems={"center"}
          ml={2}
          mt={2}
        >
          <Typography
            sx={{
              fontSize: "20px",
              fontWeight: 600,
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            ₹ 14000
          </Typography>
          <Box display={"flex"} flexDirection={"column"}>
            <Button
            onClick={()=> navigate("/round-booking-details")}
              sx={{
                height: "40px",
                width: "100px",
                textTransform: "none",
                fontWeight: 600,
                background: "red",
                color: "white",
                borderRadius: "10px",
              }}
            >
              Book Now
            </Button>
            <Button
              onClick={handleDetailsClick}
              sx={{
                textTransform: "none",
                textDecoration: "underline",
                fontSize: "12px",
              }}
            >
              Flight Details
            </Button>
            <RoundFlightDetailsDrawer
              open={drawerOpen}
              onClose={() => setDrawerOpen(false)}
              onOpen={() => setDrawerOpen(true)}
              // content={fareRuleDetail}
            />
          </Box>
        </Box>
      </Stack>
    </Paper>
  );
};

export default RoundTripFare;
