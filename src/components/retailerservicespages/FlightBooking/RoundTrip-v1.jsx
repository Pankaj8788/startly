import {
  Box,
  Button,
  Container,
  Paper,
  Typography,
  Slider,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Checkbox,
  FormGroup,
  Radio,
  RadioGroup,
  FormControl,
  FormControlLabel,
  FormLabel,
} from "@mui/material";
import React, { useState } from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import brand from "../Assets/Services/Flight/brand.svg";
import before6am from "../Assets/Services/Flight/sun.svg";
import partlyCloudy from "../Assets/Services/Flight/partly_cloudy.svg";
import WbSunnyOutlinedIcon from "@mui/icons-material/WbSunnyOutlined";
import NightsStayOutlinedIcon from "@mui/icons-material/NightsStayOutlined";
import { Grid } from "@material-ui/core";
import EastIcon from "@mui/icons-material/East";
import Line from "../Assets/Services/Flight/Line.svg";
import DinnerDiningIcon from "@mui/icons-material/DinnerDining";
import FlightIcon from "@mui/icons-material/Flight";
import FlightClassIcon from "@mui/icons-material/FlightClass";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";

function RoundTrip() {
  const [priceRange, setPriceRange] = useState([0, 50000]);
  const [outSelectedValue, setOutSelectedValue] = useState("");
  const [inSelectedValue, setInSelectedValue] = useState("");

  const handleOutRadioChange = (event) => {
    setOutSelectedValue(event.target.value);
  };

  const handleInRadioChange = (event) => {
    setInSelectedValue(event.target.value);
  };

  const handlePriceChange = (event, newValue) => {
    setPriceRange(newValue);
  };

  const flightOutOptions = [
    {
      id: "1",
      airline: "Air India",
      flightNumber: "AI - 598",
      departureTime: "15:22",
      departureCity: "Mumbai",
      duration: "7 Hr 45 Min",
      arrivalTime: "23:07",
      arrivalCity: "Mumbai",
      seatsLeft: 9,
      price: 4000,
    },
    {
      id: "2",
      airline: "SpiceJet",
      flightNumber: "SG - 302",
      departureTime: "10:15",
      departureCity: "Delhi",
      duration: "6 Hr 30 Min",
      arrivalTime: "16:45",
      arrivalCity: "Bangalore",
      seatsLeft: 5,
      price: 3800,
    },
    {
      id: "3",
      airline: "IndiGo",
      flightNumber: "6E - 208",
      departureTime: "08:00",
      departureCity: "Pune",
      duration: "8 Hr 00 Min",
      arrivalTime: "16:00",
      arrivalCity: "Chennai",
      seatsLeft: 3,
      price: 4200,
    },
  ];

  const flightInOptions = [
    {
      id: "1",
      airline: "Air India",
      flightNumber: "AI - 598",
      departureTime: "15:22",
      departureCity: "Mumbai",
      duration: "7 Hr 45 Min",
      arrivalTime: "23:07",
      arrivalCity: "Mumbai",
      seatsLeft: 9,
      price: 4000,
    },
    {
      id: "2",
      airline: "SpiceJet",
      flightNumber: "SG - 302",
      departureTime: "10:15",
      departureCity: "Delhi",
      duration: "6 Hr 30 Min",
      arrivalTime: "16:45",
      arrivalCity: "Bangalore",
      seatsLeft: 5,
      price: 3800,
    },
    {
      id: "3",
      airline: "IndiGo",
      flightNumber: "6E - 208",
      departureTime: "08:00",
      departureCity: "Pune",
      duration: "8 Hr 00 Min",
      arrivalTime: "16:00",
      arrivalCity: "Chennai",
      seatsLeft: 3,
      price: 4200,
    },
  ];

  return (
    <Container maxWidth="lg" sx={{ marginTop: "8%" }}>
      <Typography>Service &gt; Flight Booking</Typography>

      <Paper
        sx={{
          p: 2,
          display: "flex",
          justifyContent: "space-between",
          mt: 2,
          borderRadius: "10px",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "row", gap: 4 }}>
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Typography
              sx={{
                fontSize: "16px",
                fontFamily: "Open Sans",
                fontWeight: 600,
              }}
            >
              BOM
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontFamily: "Open Sans", opacity: 0.8 }}
            >
              Mumbai
            </Typography>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <EastIcon />
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Typography
              sx={{
                fontSize: "16px",
                fontFamily: "Open Sans",
                fontWeight: 600,
              }}
            >
              DEL
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontFamily: "Open Sans", opacity: 0.8 }}
            >
              Delhi
            </Typography>
          </Box>
          <img src={Line} alt="Line" />

          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Typography
              sx={{
                fontSize: "12px",
                fontFamily: "Open Sans",
                opacity: 0.8,
              }}
            >
              Departure
            </Typography>
            <Typography
              sx={{ fontSize: "12px", fontFamily: "Open Sans", opacity: 0.8 }}
            >
              <span
                style={{
                  fontSize: "16px",
                  fontFamily: "Open Sans",
                  fontWeight: 600,
                }}
              >
                14
              </span>{" "}
              Nov,24, Sunday
            </Typography>
          </Box>
          <img src={Line} alt="Line" />
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Typography
              sx={{
                fontSize: "12px",
                fontFamily: "Open Sans",
                opacity: 0.8,
              }}
            >
              Travellers
            </Typography>
            <Typography
              sx={{
                fontSize: "16px",
                fontFamily: "Open Sans",
                fontWeight: 600,
              }}
            >
              01
            </Typography>
          </Box>
          <img src={Line} alt="Line" />
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Typography
              sx={{
                fontSize: "12px",
                fontFamily: "Open Sans",
                opacity: 0.8,
              }}
            >
              Travel Class
            </Typography>
            <Typography
              sx={{
                fontSize: "16px",
                fontFamily: "Open Sans",
                fontWeight: 600,
              }}
            >
              Economy
            </Typography>
          </Box>
        </Box>
        <Box sx={{ display: "flex", flexDirection: "row" }}>
          <Button
            sx={{
              background: "#027BFE",
              color: "white",
              textTransform: "none",
              px: 2,
              borderRadius: "10px",
            }}
          >
            Modify Search
          </Button>
        </Box>
      </Paper>

      <Box mt={2}>
        <Grid container spacing={6}>
          <Grid item xs={12} md={3}>
            <Box>
              <Typography>Filters</Typography>

              {/* Price */}
              <Accordion
                defaultExpanded
                sx={{ boxShadow: "none", border: "none" }}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography>Price</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Slider
                    getAriaLabel={() => "Price range"}
                    value={priceRange}
                    onChange={handlePriceChange}
                    valueLabelDisplay="auto"
                    min={0}
                    max={50000}
                  />
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      mt: 1,
                    }}
                  >
                    <Typography>₹{priceRange[0]}</Typography>
                    <Typography>₹{priceRange[1]}</Typography>
                  </Box>
                </AccordionDetails>
              </Accordion>
              <Divider />

              {/* Departure Time */}
              <Accordion
                defaultExpanded
                sx={{ boxShadow: "none", border: "none" }}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography>Departure Time</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 1,
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        p: 1,
                        textAlign: "center",
                        cursor: "pointer",
                      }}
                    >
                      <img
                        src={before6am}
                        alt="before6am"
                        style={{ height: "20px" }}
                      />
                      <Typography sx={{ fontSize: "10px" }}>
                        Before 6 AM
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        p: 1,
                        textAlign: "center",
                        cursor: "pointer",
                      }}
                    >
                      <Box>
                        <WbSunnyOutlinedIcon sx={{ fontSize: "20px" }} />
                      </Box>
                      <Typography sx={{ fontSize: "10px" }}>
                        6 AM - 12 PM
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        p: 1,
                        textAlign: "center",
                        cursor: "pointer",
                      }}
                    >
                      <img
                        src={partlyCloudy}
                        alt="partlyCloudy"
                        style={{ height: "20px" }}
                      />
                      <Typography sx={{ fontSize: "10px" }}>
                        12 PM - 6 PM
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        p: 1,
                        textAlign: "center",
                        cursor: "pointer",
                      }}
                    >
                      <Box>
                        <NightsStayOutlinedIcon sx={{ fontSize: "20px" }} />
                      </Box>
                      <Typography sx={{ fontSize: "10px" }}>
                        After 6 PM
                      </Typography>
                    </Box>
                  </Box>
                </AccordionDetails>
              </Accordion>
              <Divider />

              <Accordion
                defaultExpanded
                sx={{ boxShadow: "none", border: "none" }}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography>Airlines</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <FormGroup>
                    <FormControlLabel control={<Checkbox />} label="Emirated" />
                    <FormControlLabel
                      control={<Checkbox />}
                      label="Fly Dubai"
                    />
                    <FormControlLabel control={<Checkbox />} label="Qatar" />
                    <FormControlLabel control={<Checkbox />} label="Etihad" />
                  </FormGroup>
                </AccordionDetails>
              </Accordion>
            </Box>
          </Grid>
          <Grid item xs={12} md={9}>
            {/* Flight Details */}

            <Box>
              <Grid container md={12} spacing={2}>
                <Grid item md={6}>
                  <Grid item md={12}>
                    <RadioGroup
                      value={outSelectedValue}
                      onChange={handleOutRadioChange}
                    >
                      {flightOutOptions.map((flight) => (
                        <Paper
                          key={flight.id}
                          elevation={outSelectedValue === flight.id ? 4 : 1}
                          onClick={() => setOutSelectedValue(flight.id)}
                          sx={{
                            px: 1.5,
                            borderRadius: "20px",
                            mt: 2,
                            border:
                              outSelectedValue === flight.id
                                ? "2px solid #1976d2"
                                : "1px solid #ddd",
                            cursor: "pointer",
                            backgroundColor:
                              outSelectedValue === flight.id
                                ? "#f0f8ff"
                                : "#fff",
                          }}
                        >
                          <FormControlLabel
                            value={flight.id}
                            control={<Radio sx={{ display: "none" }} />} // Hide default radio icon
                            label=""
                          />
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                flexDirection: "row",
                                gap: 2,
                              }}
                            >
                              <Radio
                                sx={{ mt: -1 }}
                                checked={outSelectedValue === flight.id}
                              />
                              <Typography
                                sx={{
                                  fontSize: "18px",
                                  fontWeight: 600,
                                  fontFamily: "Open Sans",
                                }}
                              >
                                {flight.airline}
                              </Typography>
                              <Typography>{flight.flightNumber}</Typography>
                            </Box>
                            <Box
                              sx={{
                                display: "flex",
                                flexDirection: "row",
                                gap: 3,
                              }}
                            >
                              <Box
                                sx={{ display: "flex", flexDirection: "row" }}
                              >
                                <FlightClassIcon
                                  sx={{
                                    color: "#027BFE",
                                    mr: 0.5,
                                    transform: "scaleX(-1)",
                                    fontSize: "16px",
                                  }}
                                />
                                <Typography
                                  sx={{
                                    fontSize: "12px",
                                    fontWeight: 600,
                                    fontFamily: "Open Sans",
                                    color: "#027BFE",
                                  }}
                                >
                                  {flight.seatsLeft} Left
                                </Typography>
                              </Box>
                              <Typography
                                sx={{
                                  color: "#BC0000",
                                  fontSize: "14px",
                                  fontWeight: 700,
                                  fontFamily: "Open Sans",
                                }}
                              >
                                N
                              </Typography>
                            </Box>
                          </Box>

                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                            }}
                          >
                            <Box
                              sx={{
                                px: 1,
                                py: 3,
                                display: "flex",
                                justifyContent: "space-between",
                                flexDirection: "row",
                                alignItems: "center",
                              }}
                            >
                              <Box
                                sx={{ display: "flex", flexDirection: "row" }}
                              >
                                <Box>
                                  <img
                                    src={brand}
                                    alt="brand"
                                    style={{ width: "50px", height: "50px" }}
                                  />
                                </Box>
                                <Box
                                  sx={{
                                    display: "flex",
                                    flexDirection: "column",
                                    ml: 1,
                                  }}
                                >
                                  <Typography
                                    sx={{
                                      fontSize: "20px",
                                      fontWeight: 700,
                                      fontFamily: "Open Sans",
                                    }}
                                  >
                                    {flight.departureTime}
                                  </Typography>
                                  <Typography
                                    sx={{
                                      fontSize: "14px",
                                      fontWeight: 300,
                                      fontFamily: "Open Sans",
                                    }}
                                  >
                                    {flight.departureCity}
                                  </Typography>
                                </Box>
                              </Box>

                              <Box
                                sx={{
                                  display: "flex",
                                  flexDirection: "row",
                                  alignItems: "center",
                                }}
                              >
                                <Typography
                                  sx={{
                                    fontSize: "10px",
                                    fontWeight: 600,
                                    fontFamily: "Open Sans",
                                    color: "#027BFE",
                                  }}
                                >
                                  {flight.duration}
                                </Typography>
                                <FlightIcon
                                  sx={{
                                    rotate: "90deg",
                                    color: "#027BFE",
                                    ml: 0.5,
                                  }}
                                />
                              </Box>

                              <Box
                                sx={{
                                  display: "flex",
                                  flexDirection: "column",
                                }}
                              >
                                <Typography
                                  sx={{
                                    fontSize: "20px",
                                    fontWeight: 700,
                                    fontFamily: "Open Sans",
                                  }}
                                >
                                  {flight.arrivalTime}
                                </Typography>
                                <Typography
                                  sx={{
                                    fontSize: "14px",
                                    fontWeight: 300,
                                    fontFamily: "Open Sans",
                                  }}
                                >
                                  {flight.arrivalCity}
                                </Typography>
                              </Box>
                            </Box>

                            <Box
                              sx={{
                                display: "flex",
                                justifyContent: "space-between",
                              }}
                            >
                              <Button sx={{}}>+Details</Button>
                              <Typography>₹ {flight.price}</Typography>
                            </Box>
                          </Box>
                        </Paper>
                      ))}
                    </RadioGroup>
                  </Grid>
                </Grid>

                <Grid item md={6}>
                  <Grid item md={12}>
                    <RadioGroup
                      value={inSelectedValue}
                      onChange={handleInRadioChange}
                    >
                      {flightInOptions.map((flight) => (
                        <Paper
                          key={flight.id}
                          elevation={inSelectedValue === flight.id ? 4 : 1}
                          onClick={() => setInSelectedValue(flight.id)}
                          sx={{
                            px: 1.5,
                            borderRadius: "20px",
                            mt: 2,
                            border:
                              inSelectedValue === flight.id
                                ? "2px solid #1976d2"
                                : "1px solid #ddd",
                            cursor: "pointer",
                            backgroundColor:
                              inSelectedValue === flight.id
                                ? "#f0f8ff"
                                : "#fff",
                          }}
                        >
                          <FormControlLabel
                            value={flight.id}
                            control={<Radio sx={{ display: "none" }} />} // Hide default radio icon
                            label=""
                          />
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                            }}
                          >
                            <Box
                              sx={{
                                display: "flex",
                                flexDirection: "row",
                                gap: 2,
                              }}
                            >
                              <Radio
                                sx={{ mt: -1 }}
                                checked={inSelectedValue === flight.id}
                              />
                              <Typography
                                sx={{
                                  fontSize: "18px",
                                  fontWeight: 600,
                                  fontFamily: "Open Sans",
                                }}
                              >
                                {flight.airline}
                              </Typography>
                              <Typography>{flight.flightNumber}</Typography>
                            </Box>
                            <Box
                              sx={{
                                display: "flex",
                                flexDirection: "row",
                                gap: 3,
                              }}
                            >
                              <Box
                                sx={{ display: "flex", flexDirection: "row" }}
                              >
                                <FlightClassIcon
                                  sx={{
                                    color: "#027BFE",
                                    mr: 0.5,
                                    transform: "scaleX(-1)",
                                    fontSize: "16px",
                                  }}
                                />
                                <Typography
                                  sx={{
                                    fontSize: "12px",
                                    fontWeight: 600,
                                    fontFamily: "Open Sans",
                                    color: "#027BFE",
                                  }}
                                >
                                  {flight.seatsLeft} Left
                                </Typography>
                              </Box>
                              <Typography
                                sx={{
                                  color: "#BC0000",
                                  fontSize: "14px",
                                  fontWeight: 700,
                                  fontFamily: "Open Sans",
                                }}
                              >
                                N
                              </Typography>
                            </Box>
                          </Box>

                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                            }}
                          >
                            <Box
                              sx={{
                                px: 1,
                                py: 3,
                                display: "flex",
                                justifyContent: "space-between",
                                flexDirection: "row",
                                alignItems: "center",
                              }}
                            >
                              <Box
                                sx={{ display: "flex", flexDirection: "row" }}
                              >
                                <Box>
                                  <img
                                    src={brand}
                                    alt="brand"
                                    style={{ width: "50px", height: "50px" }}
                                  />
                                </Box>
                                <Box
                                  sx={{
                                    display: "flex",
                                    flexDirection: "column",
                                    ml: 1,
                                  }}
                                >
                                  <Typography
                                    sx={{
                                      fontSize: "20px",
                                      fontWeight: 700,
                                      fontFamily: "Open Sans",
                                    }}
                                  >
                                    {flight.departureTime}
                                  </Typography>
                                  <Typography
                                    sx={{
                                      fontSize: "14px",
                                      fontWeight: 300,
                                      fontFamily: "Open Sans",
                                    }}
                                  >
                                    {flight.departureCity}
                                  </Typography>
                                </Box>
                              </Box>

                              <Box
                                sx={{
                                  display: "flex",
                                  flexDirection: "row",
                                  alignItems: "center",
                                }}
                              >
                                <Typography
                                  sx={{
                                    fontSize: "10px",
                                    fontWeight: 600,
                                    fontFamily: "Open Sans",
                                    color: "#027BFE",
                                  }}
                                >
                                  {flight.duration}
                                </Typography>
                                <FlightIcon
                                  sx={{
                                    rotate: "90deg",
                                    color: "#027BFE",
                                    ml: 0.5,
                                  }}
                                />
                              </Box>

                              <Box
                                sx={{
                                  display: "flex",
                                  flexDirection: "column",
                                }}
                              >
                                <Typography
                                  sx={{
                                    fontSize: "20px",
                                    fontWeight: 700,
                                    fontFamily: "Open Sans",
                                  }}
                                >
                                  {flight.arrivalTime}
                                </Typography>
                                <Typography
                                  sx={{
                                    fontSize: "14px",
                                    fontWeight: 300,
                                    fontFamily: "Open Sans",
                                  }}
                                >
                                  {flight.arrivalCity}
                                </Typography>
                              </Box>
                            </Box>

                            <Box
                              sx={{
                                display: "flex",
                                justifyContent: "space-between",
                              }}
                            >
                              <Button sx={{}}>+Details</Button>
                              <Typography>₹ {flight.price}</Typography>
                            </Box>
                          </Box>
                        </Paper>
                      ))}
                    </RadioGroup>
                  </Grid>
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
}

export default RoundTrip;
