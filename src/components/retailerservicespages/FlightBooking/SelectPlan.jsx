import { Box, Button, Divider, Link, Paper, Typography } from "@mui/material";
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import EastIcon from "@mui/icons-material/East";
import FlightClassIcon from "@mui/icons-material/FlightClass";
import FlightIcon from "@mui/icons-material/Flight";

function SelectPlan() {
  const navigate = useNavigate();
  const location = useLocation();
  const fdetails = location.state;
//   console.log("fdetails from select Plan:::::::", fdetails);

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours} Hr ${mins} Min`;
  };

  const formatTime = (isoString) => {
    const date = new Date(isoString);
    const hours = date.getHours().toString().padStart(2, "0"); // Ensures 2 digits
    const minutes = date.getMinutes().toString().padStart(2, "0"); // Ensures 2 digits
    return `${hours}:${minutes}`;
  };

  const calculateFare = (fare) => {
    const publishedFare = fare?.PublishedFare || 0;
    return (publishedFare * 1.11).toFixed(0);
  };

  const durationCalculator = (source, destination) => {
    const start = new Date(source);
    const end = new Date(destination);
    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return "Invalid Date";
    }

    const diffInMs = end.getTime() - start.getTime();

    const diffInHours = diffInMs / (1000 * 60 * 60);
    const hours = Math.floor(diffInHours);
    const minutes = Math.round((diffInHours - hours) * 60);

    return `${hours} hrs ${minutes} mins`;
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
    require.context("../Assets/Services/Flight/logos", false, /\.gif$/)
  );

  return (
    <Box px={3} maxWidth="lg" sx={{ marginTop: "8%" }}>
      <Typography>Service &gt; Flight Booking</Typography>

      <Box display={"flex"} justifyContent={"space-between"} mt={2}>
        <Typography fontSize={"24px"} fontFamily={"open sans"} fontWeight={700}>
          You have more fares to select from
        </Typography>
        <Box display={"flex"} gap={2}>
          <Button
            variant="outlined"
            sx={{ textTransform: "none", color: "black", borderColor: "gray" }}
          >
            Chargeable
          </Button>
          <Button
            variant="outlined"
            sx={{ textTransform: "none", color: "black", borderColor: "gray" }}
          >
            Included
          </Button>
          <Button
            variant="outlined"
            sx={{ textTransform: "none", color: "black", borderColor: "gray" }}
          >
            Excluded
          </Button>
          <Link
            onClick={() => navigate(-1)}
            sx={{
              textDecoration: "none",
              ":hover": {
                cursor: "pointer",
              },
              mt: 0.5,
              color: "#027BFE",
            }}
          >
            &lt; Back to Search
          </Link>
        </Box>
      </Box>
      {/* Render flight details */}
      <Box mt={4}>
        {fdetails?.Segments?.map((segmentGroup, index) => {
          const source = segmentGroup[0].Origin.Airport.CityName;
          const depTime = segmentGroup[0].Origin.DepTime;
          const destination =
            segmentGroup[segmentGroup.length - 1].Destination.Airport.CityName;
          const arrTime =
            segmentGroup[segmentGroup.length - 1].Destination.ArrTime;
          const airlineName = segmentGroup[0].Airline.AirlineName;
          const airlineCode = segmentGroup[0].Airline.AirlineCode;
          const flightNumber = segmentGroup[0].Airline.FlightNumber;
          const seatAvailable = segmentGroup[0].NoOfSeatAvailable;
          const totalFare = calculateFare(fdetails.Fare);

          const totalDuration = durationCalculator(
            segmentGroup[0].Origin.DepTime,
            segmentGroup[segmentGroup.length - 1].Destination.ArrTime
          );

          return (
            <Paper key={index} sx={{ p: 2, mt: 2, borderRadius: 3 }}>
              <Box
                display={"flex"}
                flexDirection={"row"}
                gap={2}
                alignItems={"center"}
              >
                <Typography fontWeight={300} fontSize={14}>
                  Depart
                </Typography>
                <Typography fontWeight={600} fontSize={18}>
                  {source}
                </Typography>
                <EastIcon />
                <Typography fontWeight={600} fontSize={18}>
                  {destination}
                </Typography>
              </Box>

              <Box
                display={"flex"}
                justifyContent={"space-between"}
                alignItems={"center"}
                textAlign={"center"}
              >
                <img
                  src={
                    airlineLogos[segmentGroup[0].Airline.AirlineCode] ||
                    "../Assets/Services/Flight/logos/default.gif"
                  }
                  alt={`${segmentGroup[0].Airline.AirlineName} logo`}
                  style={{
                    width: "50px",
                    height: "50px",
                    borderRadius: "10px",
                  }}
                />
                <Box>
                  <Typography fontSize={14} color="text.secondary" mt={1}>
                    {airlineName}
                  </Typography>
                  <Typography fontSize={14} color="text.secondary" mt={1}>
                    {airlineCode} - {flightNumber}
                  </Typography>
                </Box>
                <Box display={"flex"} flexDirection={"column"}>
                  <Typography fontSize={24} fontWeight={700}>
                    {new Date(depTime).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: false,
                    })}
                  </Typography>
                  <Typography>{source}</Typography>
                </Box>
                <Box
                  display={"flex"}
                  flexDirection={"row"}
                  alignItems={"center"}
                >
                  <Typography fontSize={12} color="#027BFE">
                    - - - - {totalDuration}
                  </Typography>
                  <FlightIcon
                    sx={{
                      rotate: "90deg",
                      color: "#027BFE",
                    }}
                  />
                  <Typography fontSize={12} color="#027BFE">
                    {" "}
                    - - - - -
                  </Typography>
                </Box>

                <Box display={"flex"} flexDirection={"column"}>
                  <Typography fontSize={24} fontWeight={700}>
                    {new Date(arrTime).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                      hour12: false,
                    })}
                  </Typography>
                  <Typography>{destination}</Typography>
                </Box>

                <Box
                  display={"flex"}
                  flexDirection={"column"}
                  alignItems={"center"}
                  justifyContent={"center"}
                >
                  <FlightClassIcon
                    sx={{
                      color: "#027BFE",
                      ml: 0.5,
                      transform: "scaleX(-1)",
                      fontSize: "16px",
                    }}
                  />
                  <Typography
                    fontSize={10}
                    color="#027BFE"
                    fontWeight={700}
                    width={"28px"}
                  >
                    {seatAvailable > 0 ? seatAvailable : 0} Left
                  </Typography>
                </Box>

                <Typography fontSize={24} fontWeight={700}>
                  ₹ {totalFare}
                </Typography>
              </Box>
            </Paper>
          );
        })}
      </Box>
      <Box display={"flex"} justifyContent={"flex-end"} mt={2}>
        <Button
          onClick={() => navigate("/booking-details", { state: fdetails })}
          sx={{
            background: "#027BFE",
            color: "white",
            textTransform: "none",
            width: "100px",
            borderRadius: "10px",
          }}
        >
          Book
        </Button>
      </Box>
    </Box>
  );
}

export default SelectPlan;
