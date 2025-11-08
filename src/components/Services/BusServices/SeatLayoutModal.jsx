import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Button,
  Grid,
  Divider,
  IconButton,
  Modal,
  Tooltip,
  Card,
  TextField,
  InputAdornment,
  CircularProgress,
  Snackbar,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import SearchIcon from "@mui/icons-material/Search";
import ChairIcon from "@mui/icons-material/Chair";
import DirectionsBusIcon from "@mui/icons-material/DirectionsBus";
import axios from "axios";

const SeatLayoutModal = ({ open, onClose, seatLayout, traceId, TraceId, resultIndex }) => {
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [selectedBoarding, setSelectedBoarding] = useState(null);
  const [selectedDropping, setSelectedDropping] = useState(null);
  const [showBoardingList, setShowBoardingList] = useState(true);
  const [showDroppingList, setShowDroppingList] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [boardingPoints, setBoardingPoints] = useState([]);
  const [droppingPoints, setDroppingPoints] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch boarding and dropping points
  useEffect(() => {
    if (open) {
      const fetchData = async () => {
        setLoading(true);
        setError(null);
        const requestBody = {
          traceId: traceId || TraceId, // Replace with actual traceId later
          resultIndex: resultIndex,
        };
        const jwtToken = sessionStorage.getItem("jwtToken");
        try {
          const response = await axios.post("https://testapi.ipaisa.co.in/myapp/bus/boarding",
            requestBody, {
            headers: {
              Authorization: `Bearer ${jwtToken}`, // Replace with your token
              "Content-Type": "application/json",
            },
          });
          if (response.data.GetBusRouteDetailResult.ResponseStatus === 1) {
            setBoardingPoints(response.data.GetBusRouteDetailResult.BoardingPointsDetails);
            setDroppingPoints(response.data.GetBusRouteDetailResult.DroppingPointsDetails);
          } else {
            setError("Failed to fetch data. Please try again.");
          }
        } catch (err) {
          setError("An error occurred. Please check your connection.");
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }
  }, [open]);

  // Handle seat selection
  const handleSeatClick = (seat) => {
    if (seat.SeatStatus) {
      if (selectedSeats.includes(seat.SeatName)) {
        setSelectedSeats(selectedSeats.filter((s) => s !== seat.SeatName));
      } else {
        setSelectedSeats([...selectedSeats, seat.SeatName]);
      }
    }
  };

  // Handle boarding point selection
  const handleBoardingSelect = (point) => {
    setSelectedBoarding(point);
    setShowBoardingList(false);
    setShowDroppingList(true);
  };

  // Handle dropping point selection
  const handleDroppingSelect = (point) => {
    setSelectedDropping(point);
    setShowDroppingList(false);
  };

  // Handle change boarding point
  const handleChangeBoarding = () => {
    setSelectedBoarding(null);
    setShowBoardingList(true);
    setShowDroppingList(false);
  };

  // Handle change dropping point
  const handleChangeDropping = () => {
    setSelectedDropping(null);
    setShowDroppingList(true);
  };

  // Filter boarding and dropping points based on search query
  const filteredBoardingPoints = boardingPoints?.filter((point) =>
    point.CityPointName.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const filteredDroppingPoints = droppingPoints?.filter((point) =>
    point.CityPointName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Modal open={open} onClose={onClose}>
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: { xs: "90%", sm: "80%", md: "60%" },
          maxWidth: "800px",
          bgcolor: "background.paper",
          boxShadow: 24,
          borderRadius: "8px",
          p: 3,
          maxHeight: "90vh",
          overflowY: "auto",
        }}
      >
        {/* Modal Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: "bold" }}>
            Select Your Seats
          </Typography>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ mb: 2 }} />

        {/* Loading State */}
        {loading && (
          <Box sx={{ display: "flex", justifyContent: "center", my: 4 }}>
            <CircularProgress />
          </Box>
        )}

        {/* Error State */}
        {error && (
          <Snackbar
            open={!!error}
            autoHideDuration={6000}
            onClose={() => setError(null)}
            message={error}
            sx={{ mb: 2 }}
          />
        )}

        {/* Boarding and Dropping Points Section */}
        {!loading && !error && (
          <>
          {showBoardingList && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                Select Boarding Point
              </Typography>
              <TextField
                fullWidth
                placeholder="Search Boarding Point"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
                sx={{ mb: 2 }}
              />
              <Grid container spacing={2}>
                {filteredBoardingPoints?.map((point) => (
                  <Grid item xs={12} key={point.CityPointIndex}>
                    <Card
                      sx={{
                        p: 2,
                        cursor: "pointer",
                        "&:hover": { backgroundColor: "#f5f5f5" },
                      }}
                      onClick={() => handleBoardingSelect(point)}
                    >
                      {/* City Point Name (Bold) */}
                      <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                        {point.CityPointName}
                      </Typography>

                      {/* Time */}
                      <Typography variant="body2" sx={{ color: "#666", mt: 1 }}>
                        {new Date(point.CityPointTime).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </Typography>

                      {/* Landmark, Location, and Contact Number */}
                      <Box sx={{ mt: 1 }}>
                        <Typography variant="body2" sx={{ color: "#666" }}>
                          {point.CityPointLandmark}
                        </Typography>
                        <Typography variant="body2" sx={{ color: "#666" }}>
                          {point.CityPointLocation}
                        </Typography>
                        <Typography variant="body2" sx={{ color: "#666" }}>
                          {point.CityPointContactNumber}
                        </Typography>
                      </Box>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {showDroppingList && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                Select Dropping Point
              </Typography>
              <TextField
                fullWidth
                placeholder="Search Dropping Point"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
                sx={{ mb: 2 }}
              />
              <Grid container spacing={2}>
                {filteredDroppingPoints?.map((point) => (
                  <Grid item xs={12} key={point.CityPointIndex}>
                    <Card
                      sx={{
                        p: 2,
                        cursor: "pointer",
                        "&:hover": { backgroundColor: "#f5f5f5" },
                      }}
                      onClick={() => handleDroppingSelect(point)}
                    >
                      {/* City Point Name (Bold) */}
                      <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                        {point.CityPointName}
                      </Typography>

                      {/* Time */}
                      <Typography variant="body2" sx={{ color: "#666", mt: 1 }}>
                        {new Date(point.CityPointTime).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </Typography>

                      {/* Location */}
                      <Box sx={{ mt: 1 }}>
                        <Typography variant="body2" sx={{ color: "#666" }}>
                          {point.CityPointLocation}
                        </Typography>
                      </Box>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}


            {/* Selected Points Section */}
            {selectedBoarding && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                  Boarding Point: {selectedBoarding.CityPointName}
                </Typography>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={handleChangeBoarding}
                  sx={{ ml: 1 }}
                >
                  Change
                </Button>
              </Box>
            )}

            {selectedDropping && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="body1" sx={{ fontWeight: "bold" }}>
                  Dropping Point: {selectedDropping.CityPointName}
                </Typography>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={handleChangeDropping}
                  sx={{ ml: 1 }}
                >
                  Change
                </Button>
              </Box>
            )}

            {/* Seat Layout Section */}
            <Box>
              <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
                Select Your Seats
              </Typography>
              <Grid container spacing={1}>
                {seatLayout?.SeatLayout.SeatDetails.flat().map((seat, index) => (
                  <Grid item xs={2} key={index}>
                    <Tooltip title={`Seat ${seat.SeatName} - ₹${seat.Price.OfferedPriceRoundedOff}`}>
                      <Box
                        sx={{
                          p: 0.5,
                          border: "1px solid #e0e0e0",
                          borderRadius: "4px",
                          textAlign: "center",
                          backgroundColor: selectedSeats.includes(seat.SeatName)
                            ? "#1e89fe"
                            : seat.SeatStatus
                            ? "#e0f7fa"
                            : "#ffcdd2",
                          cursor: seat.SeatStatus ? "pointer" : "not-allowed",
                          color: selectedSeats.includes(seat.SeatName) ? "white" : "#333",
                        }}
                        onClick={() => handleSeatClick(seat)}
                      >
                        <Typography variant="caption" sx={{ fontWeight: "bold" }}>
                          {seat.SeatName}
                        </Typography>
                        <ChairIcon sx={{ fontSize: 16 }} />
                      </Box>
                    </Tooltip>
                  </Grid>
                ))}
              </Grid>
            </Box>

            {/* Continue Button */}
            <Box sx={{ mt: 3, textAlign: "right" }}>
              <Button
                variant="contained"
                color="primary"
                disabled={!selectedSeats.length || !selectedBoarding || !selectedDropping}
                onClick={onClose}
                sx={{ textTransform: "none" }}
              >
                {selectedSeats.length ? `Continue with Seat ${selectedSeats.join(", ")}` : "Continue"}
              </Button>
            </Box>
          </>
        )}
      </Box>
    </Modal>
  );
};

export default SeatLayoutModal;
