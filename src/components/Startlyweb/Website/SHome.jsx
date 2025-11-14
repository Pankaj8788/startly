// import React from 'react'

// const SHome = () => {
//   return (
//     <div>SHome</div>
//   )
// }

// export default SHome

import React from "react";
import {
  Box,
  Grid,
  Typography,
  Button,
  Stack,
  Card,
  CardContent,
  useTheme,
  useMediaQuery,
  Paper,
} from "@mui/material";
import {
  Security,
  Bolt,
  Public,
  CreditCard,
  Smartphone,
  TrendingUp,
  Star,
  ArrowForward,
} from "@mui/icons-material";

const SHome = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        background: "linear-gradient(135deg, #ede9fe, #e0e7ff, #e0f2fe)",
      }}
      id="home"
    >
      {/* Animated Gradient Blobs */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          "& div": {
            position: "absolute",
            borderRadius: "50%",
            mixBlendMode: "multiply",
            filter: "blur(80px)",
            opacity: 0.25,
            animation: "blob 7s infinite",
          },
          "& .blob1": {
            top: 80,
            left: 60,
            width: 260,
            height: 260,
            backgroundColor: "#c084fc",
          },
          "& .blob2": {
            top: 200,
            right: 100,
            width: 260,
            height: 260,
            backgroundColor: "#818cf8",
            animationDelay: "2s",
          },
          "& .blob3": {
            bottom: -50,
            left: "50%",
            width: 260,
            height: 260,
            backgroundColor: "#60a5fa",
            animationDelay: "4s",
          },
          "@keyframes blob": {
            "0%,100%": { transform: "translate(0,0) scale(1)" },
            "33%": { transform: "translate(30px,-50px) scale(1.1)" },
            "66%": { transform: "translate(-20px,20px) scale(0.9)" },
          },
        }}
      >
        <div className="blob1"></div>
        <div className="blob2"></div>
        <div className="blob3"></div>
      </Box>

      {/* Content */}
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          py: { xs: 10, md: 14 },
          px: { xs: 3, md: 8 },
        }}
      >
        <Grid container spacing={8} alignItems="center">
          {/* LEFT CONTENT */}
          <Grid item xs={12} md={6}>
            <Stack spacing={4}>
              {/* Badge */}
              <Paper
                elevation={3}
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 1,
                  px: 2,
                  py: 0.8,
                  borderRadius: 5,
                  bgcolor: "rgba(255,255,255,0.8)",
                  backdropFilter: "blur(6px)",
                  border: "1px solid #e9d5ff",
                }}
              >
                <Star fontSize="small" sx={{ color: "#7c3aed" }} />
                <Typography variant="body2" fontWeight={500} color="text.secondary">
                  Welcome to the Future of Finance
                </Typography>
              </Paper>

              {/* Title */}
              <Box>
                <Typography
                  variant={isMobile ? "h4" : "h2"}
                  fontWeight="bold"
                  lineHeight={1.2}
                  sx={{
                    background:
                      "linear-gradient(90deg,#7e22ce,#4f46e5,#2563eb)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Hello from
                </Typography>
                <Typography
                  variant={isMobile ? "h3" : "h2"}
                  fontWeight="bold"
                  sx={{
                    background:
                      "linear-gradient(90deg,#7e22ce,#4f46e5,#2563eb)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Startly Ecosystem
                </Typography>
                <Typography
                  variant="h6"
                  color="text.secondary"
                  sx={{ mt: 2, maxWidth: 500 }}
                >
                  Empowering digital payments and fintech solutions across India
                  through technology-driven services.
                </Typography>
              </Box>

              {/* Feature Pills */}
              <Stack direction="row" spacing={1.5} flexWrap="wrap">
                <Paper
                  elevation={3}
                  sx={{
                    px: 2,
                    py: 0.8,
                    borderRadius: 5,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <Security fontSize="small" sx={{ color: "#7c3aed" }} />
                  <Typography variant="body2" fontWeight={500}>
                    Secure
                  </Typography>
                </Paper>
                <Paper
                  elevation={3}
                  sx={{
                    px: 2,
                    py: 0.8,
                    borderRadius: 5,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <Bolt fontSize="small" sx={{ color: "#4f46e5" }} />
                  <Typography variant="body2" fontWeight={500}>
                    Fast
                  </Typography>
                </Paper>
                <Paper
                  elevation={3}
                  sx={{
                    px: 2,
                    py: 0.8,
                    borderRadius: 5,
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <Public fontSize="small" sx={{ color: "#2563eb" }} />
                  <Typography variant="body2" fontWeight={500}>
                    Pan-India
                  </Typography>
                </Paper>
              </Stack>

              {/* CTA Buttons */}
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{ pt: 3 }}
              >
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForward />}
                  sx={{
                    px: 4,
                    py: 1.5,
                    borderRadius: 3,
                    fontWeight: 600,
                    background: "linear-gradient(90deg,#7e22ce,#4f46e5)",
                    "&:hover": {
                      background: "linear-gradient(90deg,#4f46e5,#7e22ce)",
                    },
                  }}
                >
                  Explore Services
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  sx={{
                    px: 4,
                    py: 1.5,
                    borderRadius: 3,
                    fontWeight: 600,
                    color: "text.primary",
                    borderColor: "#e5e7eb",
                    backgroundColor: "#fff",
                    "&:hover": {
                      boxShadow: 3,
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  Learn More
                </Button>
              </Stack>

              {/* Stats */}
              <Grid container spacing={3} sx={{ pt: 4 }}>
                {[
                  { value: "10M+", label: "Transactions" },
                  { value: "50K+", label: "Users" },
                  { value: "99.9%", label: "Uptime" },
                ].map((item, idx) => (
                  <Grid item xs={4} key={idx}>
                    <Typography
                      variant="h4"
                      fontWeight="bold"
                      sx={{
                        background:
                          "linear-gradient(90deg,#7e22ce,#4f46e5,#2563eb)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {item.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {item.label}
                    </Typography>
                  </Grid>
                ))}
              </Grid>
            </Stack>
          </Grid>

          {/* RIGHT CONTENT */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                position: "relative",
                height: { xs: 400, md: 550 },
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {/* Main Card */}
              <Card
                sx={{
                  width: 300,
                  height: 400,
                  borderRadius: 6,
                  background:
                    "linear-gradient(135deg,#7e22ce,#4f46e5,#2563eb)",
                  color: "#fff",
                  boxShadow: "0 10px 40px rgba(0,0,0,0.25)",
                  p: 3,
                  transition: "transform 0.4s",
                  "&:hover": { transform: "scale(1.05)" },
                }}
              >
                <CardContent
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    height: "100%",
                  }}
                >
                  <Box>
                    <Stack direction="row" alignItems="center" spacing={2}>
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          backgroundColor: "rgba(255,255,255,0.2)",
                          borderRadius: 3,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <CreditCard fontSize="medium" />
                      </Box>
                      <Box>
                        <Typography variant="body2" sx={{ opacity: 0.8 }}>
                          Digital Wallet
                        </Typography>
                        <Typography variant="h6" fontWeight={600}>
                          Startly Pay
                        </Typography>
                      </Box>
                    </Stack>

                    <Box sx={{ mt: 6 }}>
                      <Typography variant="h4" fontWeight="bold">
                        ₹1,24,567
                      </Typography>
                      <Typography variant="body2" sx={{ opacity: 0.8 }}>
                        Available Balance
                      </Typography>
                    </Box>
                  </Box>

                  <Box>
                    <Stack direction="row" justifyContent="space-between">
                      <Typography variant="body2" sx={{ opacity: 0.8 }}>
                        Card Number
                      </Typography>
                      <Typography variant="body2">**** 4567</Typography>
                    </Stack>
                    <Stack direction="row" justifyContent="space-between">
                      <Typography variant="body2" sx={{ opacity: 0.8 }}>
                        Valid Thru
                      </Typography>
                      <Typography variant="body2">12/28</Typography>
                    </Stack>
                  </Box>
                </CardContent>
              </Card>

              {/* Floating Mini Cards */}
              <FloatingMiniCard
                position={{ top: 40, right: 60 }}
                icon={<Security color="primary" />}
                title="Security"
                value="100%"
              />
              <FloatingMiniCard
                position={{ bottom: 90, right: 100 }}
                icon={<Smartphone color="secondary" />}
                title="App Rating"
                value="4.9★"
                delay="2s"
              />
              <FloatingMiniCard
                position={{ top: 200, left: 0 }}
                icon={
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      background:
                        "linear-gradient(135deg,#4ade80,#10b981)",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    <TrendingUp sx={{ color: "#fff" }} />
                  </Box>
                }
                title="Growth"
                value="+127%"
                delay="4s"
              />
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

const FloatingMiniCard = ({ icon, title, value, position, delay }) => (
  <Paper
    elevation={6}
    sx={{
      position: "absolute",
      width: 120,
      height: 120,
      borderRadius: 3,
      p: 2,
      ...position,
      animation: "float 3s ease-in-out infinite",
      animationDelay: delay || "0s",
      "@keyframes float": {
        "0%,100%": { transform: "translateY(0)" },
        "50%": { transform: "translateY(-15px)" },
      },
    }}
  >
    <Stack justifyContent="space-between" height="100%">
      {icon}
      <Box>
        <Typography variant="caption" color="text.secondary">
          {title}
        </Typography>
        <Typography variant="subtitle1" fontWeight={600}>
          {value}
        </Typography>
      </Box>
    </Stack>
  </Paper>
);

export default SHome;
