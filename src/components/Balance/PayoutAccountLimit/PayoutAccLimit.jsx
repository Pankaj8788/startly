import React, { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Grid,
  Divider,
  CircularProgress,
  Alert,
  Snackbar,
  IconButton,
} from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import SaveIcon from "@mui/icons-material/Save";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CloseIcon from "@mui/icons-material/Close";
import { AlertCircleIcon } from "lucide-react";

const PayoutAccLimit = () => {
  const [limitData, setLimitData] = useState(null);
  const [limitCount, setLimitCount] = useState("");
  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [showAlert, setShowAlert] = useState(false);

  const token = sessionStorage.getItem("jwtToken");

  // Fetch limit data
  const fetchLimitData = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        "https://apiservices.ipaisa.co.in/admin/limit",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch limit data");
      }

      const result = await response.json();
      setLimitData(result.data);
      setLimitCount(result.data.limitCount.toString());
    } catch (err) {
      setError(err.message);
      setShowAlert(true);
    } finally {
      setLoading(false);
    }
  };

  // Update limit
  const updateLimit = async () => {
    if (!limitCount || limitCount === "" || parseInt(limitCount) < 0) {
      setError("Please enter a valid limit count");
      setShowAlert(true);
      return;
    }

    setUpdating(true);
    try {
      const response = await fetch(
        `https://apiservices.ipaisa.co.in/admin/payout-limit/${limitCount}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update limit");
      }

      await response.json();
      setSuccessMsg(`Payout limit updated successfully to ${limitCount}`);
      setShowAlert(true);
      fetchLimitData();
    } catch (err) {
      setError(err.message);
      setShowAlert(true);
    } finally {
      setUpdating(false);
    }
  };

  useEffect(() => {
    fetchLimitData();
    // eslint-disable-next-line
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleString("en-IN", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8fafc 0%, #e0e7ef 100%)",
        p: 4,
      }}
    >
      <Box sx={{ maxWidth: 700, mx: "auto" }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" fontWeight={700} color="#1e293b" mb={1}>
            Payout Account Limit
          </Typography>
          <Typography color="#64748b">
            Manage and configure payout account limits
          </Typography>
        </Box>

        {/* Main Card */}
        <Card
          sx={{
            borderRadius: 3,
            boxShadow: 3,
            overflow: "hidden",
          }}
        >
          {/* Card Header */}
          <Box
            sx={{
              background: "linear-gradient(90deg, #2563eb 0%, #1e40af 100%)",
              px: 3,
              py: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Typography variant="h6" color="white" fontWeight={600}>
              Configuration Settings
            </Typography>
            <Button
              onClick={fetchLimitData}
              disabled={loading}
              startIcon={
                loading ? (
                  <CircularProgress size={18} color="inherit" />
                ) : (
                  <RefreshIcon />
                )
              }
              sx={{
                color: "white",
                background: "rgba(255,255,255,0.15)",
                "&:hover": { background: "rgba(255,255,255,0.25)" },
                borderRadius: 2,
                px: 2,
                py: 1,
                fontWeight: 500,
                fontSize: 15,
              }}
            >
              Refresh
            </Button>
          </Box>

          {/* Card Body */}
          <CardContent>
            {loading && !limitData ? (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  py: 6,
                }}
              >
                <CircularProgress size={48} color="primary" />
              </Box>
            ) : limitData ? (
              <Box sx={{ mt: 2 }}>
                {/* Info Grid */}
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Box
                      sx={{
                        background: "#f1f5f9",
                        borderRadius: 2,
                        p: 2,
                        border: "1px solid #e2e8f0",
                      }}
                    >
                      <Typography
                        variant="body2"
                        color="#64748b"
                        mb={0.5}
                        fontSize={14}
                      >
                        Configuration ID
                      </Typography>
                      <Typography variant="h6" color="#1e293b" fontWeight={600}>
                        #{limitData.id}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Box
                      sx={{
                        background: "#f1f5f9",
                        borderRadius: 2,
                        p: 2,
                        border: "1px solid #e2e8f0",
                      }}
                    >
                      <Typography
                        variant="body2"
                        color="#64748b"
                        mb={0.5}
                        fontSize={14}
                      >
                        Config Name
                      </Typography>
                      <Typography variant="h6" color="#1e293b" fontWeight={600}>
                        {limitData.configName}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12}>
                    <Box
                      sx={{
                        background: "#e0e7ff",
                        borderRadius: 2,
                        p: 2,
                        border: "1px solid #a5b4fc",
                        textAlign: "center",
                      }}
                    >
                      <Typography
                        variant="body2"
                        color="#2563eb"
                        mb={0.5}
                        fontSize={14}
                      >
                        Current Limit Count
                      </Typography>
                      <Typography variant="h4" color="#1e40af" fontWeight={700}>
                        {limitData.limitCount}
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12}>
                    <Box
                      sx={{
                        background: "#f1f5f9",
                        borderRadius: 2,
                        p: 2,
                        border: "1px solid #e2e8f0",
                      }}
                    >
                      <Typography
                        variant="body2"
                        color="#64748b"
                        mb={0.5}
                        fontSize={14}
                      >
                        Last Updated
                      </Typography>
                      <Typography
                        variant="body1"
                        color="#1e293b"
                        fontWeight={500}
                      >
                        {formatDate(limitData.updatedAt)}
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>

                <Divider sx={{ my: 4 }} />

                {/* Update Section */}
                <Box>
                  <Typography
                    variant="h6"
                    color="#1e293b"
                    fontWeight={600}
                    mb={2}
                  >
                    Update Limit Count
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={8}>
                      <TextField
                        label="New Limit Count"
                        type="number"
                        value={limitCount}
                        onChange={(e) => setLimitCount(e.target.value)}
                        fullWidth
                        inputProps={{ min: 0 }}
                        placeholder="Enter new limit count"
                        variant="outlined"
                        sx={{
                          background: "#f8fafc",
                          borderRadius: 2,
                        }}
                      />
                    </Grid>
                    <Grid
                      item
                      xs={12}
                      sm={4}
                      sx={{ display: "flex", alignItems: "flex-end" }}
                    >
                      <Button
                        onClick={updateLimit}
                        disabled={updating || loading}
                        startIcon={
                          updating ? (
                            <CircularProgress size={18} color="inherit" />
                          ) : (
                            <SaveIcon />
                          )
                        }
                        sx={{
                          background:
                            "linear-gradient(90deg, #2563eb 0%, #1e40af 100%)",
                          color: "white",
                          borderRadius: 2,
                          px: 3,
                          py: 1.5,
                          fontWeight: 600,
                          fontSize: 16,
                          boxShadow: 2,
                          "&:hover": {
                            background:
                              "linear-gradient(90deg, #1e40af 0%, #2563eb 100%)",
                          },
                        }}
                        fullWidth
                      >
                        {updating ? "Updating..." : "Update Limit"}
                      </Button>
                    </Grid>
                  </Grid>
                </Box>

                {/* Info Alert */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 2,
                    background: "#fff7ed",
                    border: "1px solid #fed7aa",
                    borderRadius: 2,
                    p: 2,
                    mt: 4,
                  }}
                >
                  <WarningAmberIcon
                    sx={{ color: "#f59e42", fontSize: 28, mt: 0.5 }}
                  />
                  <Typography variant="body2" color="#b45309">
                    <strong>Note:</strong> Updating the payout limit will affect
                    all users immediately. Please ensure the value is correct
                    before confirming.
                  </Typography>
                </Box>
              </Box>
            ) : (
              <Box sx={{ textAlign: "center", py: 6 }}>
                <AlertCircleIcon
                  sx={{ color: "#94a3b8", fontSize: 48, mb: 2 }}
                />
                <Typography color="#64748b">No data available</Typography>
              </Box>
            )}
          </CardContent>
        </Card>

        {/* Footer Info */}
        <Box sx={{ mt: 4, textAlign: "center" }}>
          <Typography variant="body2" color="#64748b">
            All times are displayed in IST (Indian Standard Time)
          </Typography>
        </Box>

        {/* Snackbar Alerts */}
        <Snackbar
          open={showAlert && (!!error || !!successMsg)}
          autoHideDuration={4000}
          onClose={() => {
            setShowAlert(false);
            setError("");
            setSuccessMsg("");
          }}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert
            severity={!!error ? "error" : "success"}
            sx={{ width: "100%", fontSize: 16, alignItems: "center" }}
            icon={!!error ? <AlertCircleIcon /> : <CheckCircleIcon />}
            action={
              <IconButton
                size="small"
                color="inherit"
                onClick={() => {
                  setShowAlert(false);
                  setError("");
                  setSuccessMsg("");
                }}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            }
          >
            {!!error ? error : successMsg}
          </Alert>
        </Snackbar>
      </Box>
    </Box>
  );
};

export default PayoutAccLimit;
a