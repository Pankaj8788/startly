import React from "react";
import { TextField, Button, Box, Typography, Paper, Link, Grid } from "@mui/material";
import Saly from "../Assets/login/Saly.png";

const CMSLogin = () => {
  return (
    <Grid
      container
      sx={{
        height: "100vh",
        background: "linear-gradient(to bottom, #007bff 50%, #ffffff 50%)",
        color: "#fff",
        padding: { xs: 2, md: 4 }, // Responsive padding
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
      }}
    >
      {/* Left Section */}
      <Grid
        item
        xs={12}
        md={3}
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: { xs: "center", md: "flex-start" },
          textAlign: { xs: "center", md: "start" },
        }}
      >
        <Typography sx={{ fontSize: { xs: "18px", md: "20px" }, fontWeight: "bold" }} gutterBottom>
          Login to
        </Typography>
        <Typography sx={{ fontSize: { xs: "14px", md: "16px" } }}>
          Lorem Ipsum is simply
        </Typography>
        <Typography sx={{ fontSize: { xs: "12px", md: "16px" }, marginTop:{xs:'0px', md:'9%'}, color:{xs:'white', md:'#0165FF'} ,maxWidth: "400px", fontWeight:'bold' }}>
          Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.
        </Typography>
      </Grid>

      {/* Image Section */}
      <Grid
        item
        xs={12}
        md={3}
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <img src={Saly} alt="Saly" style={{ width: "70%", maxWidth: "300px" }} />
      </Grid>

      {/* Right Section */}
      <Grid
        item
        xs={12}
        md={6}
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          marginTop: { xs: 4, md: 0 },
        }}
      >
        <Paper
          elevation={3}
          sx={{
            padding: { xs: 3, md: 4 },
            width: "100%",
            maxWidth: "400px",
            borderRadius: "16px",
          }}
        >
          <Typography variant="h5" fontWeight="bold" textAlign="center" gutterBottom>
            Welcome Back!
          </Typography>
          <Typography variant="body2" textAlign="center" gutterBottom>
            Log in to your account and manage your cash effortlessly
          </Typography>
          <Box
            component="form"
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              marginTop: 2,
            }}
          >
            <TextField label="Email/Phone Number" variant="outlined" fullWidth />
            <TextField
              label="Password"
              variant="outlined"
              fullWidth
              type="password"
              InputProps={{
                endAdornment: <span role="img">🔒</span>,
              }}
            />
            <Link href="#" variant="body2" sx={{ alignSelf: "flex-end" }}>
              Forgot Password?
            </Link>
            <Button fullWidth style={{ color: "#FFFFFF", backgroundColor: "#0165FF", borderRadius: "18px" }}>
              Login
            </Button>
            <Typography variant="body2" textAlign="center" mt={2}>
              New to App Name?{" "}
              <Link href="#" underline="none">
                Sign Up
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Grid>
    </Grid>
  );
};

export default CMSLogin;
