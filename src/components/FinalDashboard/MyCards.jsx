import React from "react";
import {
  Grid,
  Paper,
  Typography,
  Button,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from "@mui/material";
import axios from "axios";
import { IDFCBankIcon } from "../../res/icons";

const MyCards = () => {
  const [idfcDetails, setIdfcDetails] = React.useState(null);
  const [showBalance, setShowBalance] = React.useState(false);
  const [loadingView, setLoadingView] = React.useState(false);
  const [downloadDialogOpen, setDownloadDialogOpen] = React.useState(false);
  const [downloadLoading, setDownloadLoading] = React.useState(false);
  const [selectedDate, setSelectedDate] = React.useState("");
  const hideTimerRef = React.useRef(null);

  const fetchIDFCDetails = React.useCallback(async () => {
    const token = sessionStorage.getItem("jwtToken");
    try {
      const response = await axios.get(
        "https://testapi.ipaisa.co.in/myapp/admin/get-idfc-acc-balance",
        { headers: { Authorization: `Bearer ${token}` } }
      );
      if (response.status === 200) {
        const resource =
          response.data?.data?.prefetchAccountResp?.resourceData ?? null;
        setIdfcDetails(resource);
        return resource;
      }
    } catch (err) {
      console.error("Error fetching IDFC details:", err);
    }
    return null;
  }, []);

  React.useEffect(() => {
    fetchIDFCDetails();
    return () => {
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
      }
    };
  }, [fetchIDFCDetails]);

  const formatBalance = (balance) => {
    if (balance === null || balance === undefined || balance === "")
      return "--";
    const n = Number(String(balance).replace(/,/g, ""));
    if (!Number.isFinite(n)) return "--";
    return n.toFixed(2);
  };

  const handleViewBalance = async () => {
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    setLoadingView(true);
    await fetchIDFCDetails();
    setLoadingView(false);
    setShowBalance(true);
    hideTimerRef.current = setTimeout(() => {
      setShowBalance(false);
      hideTimerRef.current = null;
    }, 3000);
  };

  const formatAccountNumber = (accNo, chunkSize = 4) => {
    if (!accNo) return "--";
    return accNo
      .toString()
      .replace(new RegExp(`(.{${chunkSize}})`, "g"), "$1 ")
      .trim();
  };

  // Download Statement Feature
  const handleDownloadStatement = async () => {
    setDownloadLoading(true);
    const token = sessionStorage.getItem("jwtToken");
    try {
      const payload = {
        fromDate: selectedDate,
        toDate: selectedDate,
        numberOfTransactions: 9999,
      };
      const response = await axios.post(
        "https://testapi.ipaisa.co.in/myapp/auth/idfc/account-statement",
        payload,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          responseType: "blob", // for file download
        }
      );
      // Download the file
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `IDFC_Statement_${selectedDate}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert("Failed to download statement");
    } finally {
      setDownloadLoading(false);
      setDownloadDialogOpen(false);
      setSelectedDate("");
    }
  };

  const card = {
    bankName: "IDFC Bank",
    company: "EDSOM FINTECH PVT.LTD.",
    icon: IDFCBankIcon,
    color: "#991F35",
  };

  return (
    <Paper
      style={{
        padding: "1.5rem",
        backgroundColor: "#FFFFFF",
        borderRadius: 18,
      }}
    >
      {/* Download Statement Button */}
      <Grid container justifyContent="flex-end" sx={{ mb: 2 }}>
        <Button
          variant="contained"
          color="primary"
          onClick={() => setDownloadDialogOpen(true)}
          sx={{ fontWeight: 600 }}
        >
          Download IDFC Statement
        </Button>
      </Grid>
      {/* Download Dialog */}
      <Dialog
        open={downloadDialogOpen}
        onClose={() => setDownloadDialogOpen(false)}
      >
        <DialogTitle>Download IDFC Statement</DialogTitle>
        <DialogContent>
          <TextField
            label="Select Date"
            type="date"
            fullWidth
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            InputLabelProps={{ shrink: true }}
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setDownloadDialogOpen(false)}
            disabled={downloadLoading}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleDownloadStatement}
            disabled={!selectedDate || downloadLoading}
          >
            {downloadLoading ? (
              <CircularProgress size={18} color="inherit" />
            ) : (
              "Download"
            )}
          </Button>
        </DialogActions>
      </Dialog>
      <Typography
        style={{ fontWeight: "bold", fontSize: 20, marginBottom: "1rem" }}
      >
        My Banks
      </Typography>
      <Grid container spacing={2} justifyContent="center">
        <Grid item xs={12} sm={6} md={4}>
          <Paper
            style={{
              backgroundColor: card.color,
              color: "#fff",
              padding: "1rem",
              borderRadius: 12,
            }}
          >
            <Grid
              container
              style={{
                marginBottom: "1rem",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Grid item>
                <card.icon style={{ fontSize: "3rem", color: "#fff" }} />
              </Grid>
              <Grid item>
                <Typography
                  style={{
                    fontWeight: "bold",
                    fontSize: 16,
                    textAlign: "right",
                  }}
                >
                  {card.bankName}
                </Typography>
              </Grid>
            </Grid>
            <Typography
              style={{
                fontSize: 18,
                marginBottom: 6,
                color: "#F6D657",
                fontWeight: "bold",
              }}
            >
              {card.company}
            </Typography>
            <Typography style={{ fontSize: 22, marginBottom: 6 }}>
              {idfcDetails?.accountNumber
                ? formatAccountNumber(idfcDetails.accountNumber, 4)
                : "----"}
            </Typography>
            <Typography style={{ fontSize: 16, marginBottom: 6 }}>
              Balance:{" "}
              {showBalance
                ? `₹ ${formatBalance(idfcDetails?.availableBalance)}`
                : "****"}
            </Typography>
            <Typography style={{ fontSize: 16, marginBottom: 6 }}>
              Status: {idfcDetails?.accountStatus ?? "--"}
            </Typography>
            <Typography style={{ fontSize: 14 }}>
              Freeze: {idfcDetails?.freeze ?? "--"}
            </Typography>
            <div style={{ marginTop: 6 }}>
              <Button
                size="small"
                onClick={handleViewBalance}
                disabled={loadingView}
                style={{ color: "#FFFFFF", border: "1px solid white" }}
              >
                {loadingView ? (
                  <CircularProgress size={18} color="inherit" />
                ) : (
                  "View Balance"
                )}
              </Button>
            </div>
          </Paper>
        </Grid>
      </Grid>
    </Paper>
  );
};
export default MyCards;
