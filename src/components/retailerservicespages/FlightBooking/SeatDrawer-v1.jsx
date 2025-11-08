import React, { useState } from "react";
import {
  SwipeableDrawer,
  Box,
  Typography,
  IconButton,
  Button,
  Divider,
  Paper,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const SeatDrawer = ({ open, onClose, onOpen }) => {
  const [selectedSeats, setSelectedSeats] = useState([]);

  const handleSeatClick = (seat) => {
    setSelectedSeats(
      (prev) =>
        prev.includes(seat)
          ? prev.filter((s) => s !== seat) // Deselect
          : [...prev, seat] // Select
    );
  };

  const renderRow = (rowNumber, seatsPerRow, className) => {
    return (
      <Box
        key={rowNumber}
        sx={{
          display: "flex",
          alignItems: "center",
          marginBottom: "10px",
          gap: 1,
        }}
      >
        <Typography
          variant="body2"
          sx={{ width: "30px", textAlign: "center", fontWeight: "bold" }}
        >
          {rowNumber}
        </Typography>
        <Box sx={{ display: "flex", gap: 1 }}>
          {Array.from({ length: seatsPerRow }).map((_, index) => {
            const seatId = `${className}-${rowNumber}-${String.fromCharCode(
              65 + index
            )}`;
            return (
              <Paper
                key={seatId}
                sx={{
                  width: 40,
                  height: 40,
                  backgroundColor: selectedSeats.includes(seatId)
                    ? "#2196F3"
                    : "#E3F2FD",
                  cursor: "pointer",
                  textAlign: "center",
                  lineHeight: "40px",
                  fontWeight: "bold",
                  "&:hover": {
                    backgroundColor: "#BBDEFB",
                  },
                }}
                onClick={() => handleSeatClick(seatId)}
              >
                {String.fromCharCode(65 + index)}
              </Paper>
            );
          })}
        </Box>
      </Box>
    );
  };

  const renderDeck = (startRow, endRow, seatsPerRow, className, isExitRow) => {
    return (
      <Box>
        {Array.from({ length: endRow - startRow + 1 }).map((_, index) => {
          const rowNumber = startRow + index;
          return (
            <React.Fragment key={rowNumber}>
              {isExitRow && (rowNumber === 10 || rowNumber === 20) && (
                <Typography
                  sx={{
                    fontSize: "12px",
                    color: "gray",
                    marginBottom: "5px",
                    textAlign: "center",
                  }}
                >
                  Exit Row
                </Typography>
              )}
              {renderRow(rowNumber, seatsPerRow, className)}
            </React.Fragment>
          );
        })}
      </Box>
    );
  };

  return (
    <SwipeableDrawer
      anchor="right"
      open={open}
      onClose={onClose}
      onOpen={onOpen}
      sx={{ zIndex: 1300 }}
    >
      <Box sx={{ width: "40vw", p: 3 }}>
        {/* Header */}
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" fontWeight="bold" fontFamily={"open sans"}>
            Select Seat
          </Typography>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider />
        {/* Seat Layout */}
        <Box sx={{ mt: 2, display: "flex", gap: 4, flexDirection: "column" }}>
          {/* Business Class */}
          <Box>
            <Typography
              variant="h6"
              fontWeight="bold"
              sx={{ marginBottom: "10px" }}
            >
              Business Class
            </Typography>
            {renderDeck(1, 5, 4, "Business")}
          </Box>

          {/* Economy Class */}
          <Box>
            <Typography
              variant="h6"
              fontWeight="bold"
              sx={{ marginBottom: "10px" }}
            >
              Economy Class
            </Typography>
            {renderDeck(6, 30, 6, "Economy", true)}
          </Box>
        </Box>
        <Divider sx={{ mt: 2, mb: 2 }} />
        <Box display="flex" justifyContent="space-between">
          <Typography>
            Selected Seats: {selectedSeats.join(", ") || "None"}
          </Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={() => alert(`Seats Booked: ${selectedSeats.join(", ")}`)}
          >
            Confirm Selection
          </Button>
        </Box>
      </Box>
    </SwipeableDrawer>
  );
};

export default SeatDrawer;
