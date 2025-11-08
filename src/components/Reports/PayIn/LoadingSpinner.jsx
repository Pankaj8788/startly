import React from "react";
import { Grid, CircularProgress } from "@mui/material";

const LoadingSpinner = () => {
  return (
    <Grid container justifyContent="center" alignItems="center" style={{ height: "100vh" }}>
      <CircularProgress />
    </Grid>
  );
};

export default LoadingSpinner;
