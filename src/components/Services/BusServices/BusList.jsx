import React from "react";
import { Card, CardContent, Typography } from "@mui/material";

const BusList = ({ buses }) => {
  return (
    <div>
      {buses.length > 0 ? (
        buses.map((bus, index) => (
          <Card key={index} style={{ marginBottom: "10px" }}>
            <CardContent>
              <Typography variant="h6">{bus.name}</Typography>
              <Typography>Departure: {bus.departure}</Typography>
              <Typography>Arrival: {bus.arrival}</Typography>
              <Typography>Price: ₹{bus.price}</Typography>
            </CardContent>
          </Card>
        ))
      ) : (
        <Typography>No buses available</Typography>
      )}
    </div>
  );
};

export default BusList;
