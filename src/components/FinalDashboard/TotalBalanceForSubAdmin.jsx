import React, { useState, useEffect } from "react";
import {
  Paper,
  Typography,
  Grid,
  CircularProgress,
  Card,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Fade,
} from "@mui/material";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingFlatIcon from "@mui/icons-material/TrendingFlat";

const statusOptions = [
  { label: "OverAll", value: "OverAll", icon: <TrendingUpIcon sx={{ color: "#1976d2" }} /> },
  { label: "Active User", value: "ActiveUser", icon: <TrendingFlatIcon sx={{ color: "#43cea2" }} /> },
  { label: "Active Payout", value: "ActivePayout", icon: <TrendingUpIcon sx={{ color: "#f44336" }} /> },
];

const TotalBalanceForSubAdmin = () => {
  const paperStyle = {
    boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.15)",
    padding: "2rem",
    borderRadius: "24px",
    minHeight: "100%",
    width: "100%",
    background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    flexGrow: 1,
    overflow: "hidden",
    wordWrap: "break-word",
  };

  const [selectedStatus, setSelectedStatus] = useState("OverAll");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async (status) => {
    const token = sessionStorage.getItem("jwtToken");
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(
        `https://testapi.ipaisa.co.in/myapp/admin/getAllUsersWalletBalanceByStatus?status=${status}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch data");
      }

      const result = await response.json();
      setData(result.body);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData(selectedStatus);
  }, [selectedStatus]);

  return (
    <Paper style={paperStyle}>
      <Grid container direction="column" spacing={2}>
        <Grid item xs={12} md={5} sx={{ mb: 2 }}>
          <FormControl fullWidth>
            <InputLabel>Status</InputLabel>
            <Select
              value={selectedStatus}
              label="Status"
              onChange={(e) => setSelectedStatus(e.target.value)}
              sx={{
                background: "#fff",
                borderRadius: "8px",
                fontWeight: 600,
              }}
            >
              {statusOptions.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  <Box display="flex" alignItems="center" gap={1}>
                    {option.icon}
                    {option.label}
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item>
          <Typography
            sx={{
              fontWeight: "bold",
              fontSize: "18px",
              wordBreak: "break-word",
              overflow: "hidden",
              mb: 2,
              color: "#1976d2",
              letterSpacing: 1,
            }}
          >
            Total Balance Overview
          </Typography>
        </Grid>
        <Grid container spacing={2} style={{ marginTop: "1%" }}>
          <Grid
            item
            xs={12}
            md={12}
            container
            direction="column"
            justifyContent="center"
          >
            <Fade in={loading}>
              <Box
                sx={{
                  display: loading ? "flex" : "none",
                  alignItems: "center",
                  justifyContent: "center",
                  minHeight: 120,
                }}
              >
                <CircularProgress size={40} thickness={5} color="primary" />
              </Box>
            </Fade>
            {!loading && !error && (
                <Card
                sx={{
                    background: "linear-gradient(90deg, #185a9d 0%, #43cea2 100%)",
                    color: "white",
                    padding: "28px 24px",
                    textAlign: "center",
                    borderRadius: "18px",
                    fontWeight: "bold",
                    marginBottom: "18px",
                    boxShadow: "0 6px 24px 0 rgba(67,206,162,0.18)",
                    position: "relative",
                    overflow: "visible",
                    transition: "box-shadow 0.3s",
                    "&:hover": {
                    boxShadow: "0 12px 36px 0 rgba(31, 38, 135, 0.25)",
                    transform: "scale(1.03)",
                    },
                }}
                >
                <Box
                    sx={{
                    position: "absolute",
                    top: -24,
                    left: "50%",
                    transform: "translateX(-50%)",
                    background: "white",
                    borderRadius: "50%",
                    boxShadow: "0 2px 8px rgba(31,38,135,0.10)",
                    width: 48,
                    height: 48,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mb: 2,
                    }}
                >
                    <AccountBalanceWalletIcon sx={{ fontSize: 32, color: "#185a9d" }} />
                </Box>
                <Typography sx={{ fontSize: "18px", fontWeight: 600, mt: 3, letterSpacing: 0.5 }}>
                    Total Wallet Balance
                </Typography>
                <Typography
                    sx={{
                    fontSize: "36px",
                    fontWeight: 700,
                    letterSpacing: 1,
                    mt: 1,
                    mb: 1,
                    textShadow: "0 2px 8px rgba(31,38,135,0.10)",
                    }}
                >
                    ₹ {data?.totalWalletBalance?.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                </Typography>
                <Typography sx={{ fontSize: "13px", opacity: 0.8 }}>
                    {selectedStatus === "OverAll"
                    ? "All users included"
                    : selectedStatus === "ActiveUser"
                    ? "Active users only"
                    : "Active payout users only"}
                </Typography>
                </Card>
            )}
            {!loading && error && (
              <Card
                sx={{
                  background: "linear-gradient(90deg, #ff5858 0%, #f857a6 100%)",
                  color: "white",
                  padding: "20px",
                  textAlign: "center",
                  borderRadius: "16px",
                  fontWeight: "bold",
                  marginBottom: "10px",
                  boxShadow: "none",
                }}
              >
                <Typography sx={{ fontSize: "16px" }}>
                  Error: {error}
                </Typography>
              </Card>
            )}
          </Grid>
        </Grid>
      </Grid>
    </Paper>
  );
};

export default TotalBalanceForSubAdmin;