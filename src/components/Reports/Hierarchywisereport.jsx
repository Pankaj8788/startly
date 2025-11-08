import React, { useState, useEffect } from "react";
import {
  Grid,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
  Button,
  TextField,
  Container,
  Tabs,
  Tab,
} from "@mui/material";
import axios from "axios";
import { PartnerArrowIcon } from "../../res/NewWebIcons";

const UserDropdown = () => {
  const [userType, setUserType] = useState("");
  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [userRecords, setUserRecords] = useState([]);
  const [availableUserTypes, setAvailableUserTypes] = useState([]);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 5;

  // Search filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [transactionType, setTransactionType] = useState(""); // Pay-In/Pay-Out filter
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  // Tab states
  const [tabValue, setTabValue] = useState("Pay-In"); // Default to Pay-In

  const handleUserTypeChange = async (event) => {
    const selectedType = event.target.value;
    setUserType(selectedType);
    setSelectedUserId(null);

    // Fetch users based on selected user type
    const jwtToken = sessionStorage.getItem("jwtToken");
    try {
      setLoading(true);
      const response = await axios.get(
        `https://testapi.ipaisa.co.in/myapp/admin/getAllPartner`,
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
          params: {
            userrole: selectedType,
          },
        }
      );

      if (response.status === 200) {
        setUsers(response.data); // Assuming the response contains the list of users
      } else {
        console.error("Failed to fetch partners");
      }
    } catch (error) {
      console.error("Error fetching partners:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUserChange = (event) => {
    setSelectedUserId(event.target.value);
    setCurrentPage(1);
  };

  useEffect(() => {
    const uType = sessionStorage.getItem("uType");
    if (uType === "MASTERDISTRIBUTOR") {
      setAvailableUserTypes(["AREADISTRIBUTOR", "RETAILER"]);
    } else if (uType === "AREADISTRIBUTOR") {
      setAvailableUserTypes(["RETAILER"]);
    } else {
      setAvailableUserTypes(["AREADISTRIBUTOR", "RETAILER"]);
    }
  }, []);

  const handleSearch = async () => {
    if (!selectedUserId) {
      alert("Please select a user.");
      return;
    }

    setLoading(true);
    const jwtToken = sessionStorage.getItem("jwtToken");

    try {
      let apiEndpoint = "";
      const params = {
        searchTerm,
        page: currentPage - 1,
        fromDate,
        toDate,
      };

      if (tabValue === "Pay-In") {
        apiEndpoint =
          "https://testapi.ipaisa.co.in/myapp/admin/getAllPyInTxnsByUserId";
        params.userId = selectedUserId; // Pass selectedUserId when Pay-In is chosen
      } else if (tabValue === "Pay-Out") {
        apiEndpoint =
          "https://testapi.ipaisa.co.in/myapp/admin/getAllPayoutTxnsByUserId";
        params.userId = selectedUserId; // Pass selectedUserId when Pay-Out is chosen
      }

      const response = await axios.get(apiEndpoint, {
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
        params: params,
      });

      if (response.data.statusCodeValue === 200) {
        setUserRecords(response.data.body.data);
      } else {
        console.error("Failed to fetch data");
      }
    } catch (error) {
      console.error("Error fetching transaction data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setSearchTerm("");
    setTransactionType("");
    setFromDate("");
    setToDate("");
    setUserRecords([]); // Clear records on cancel
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    setUserRecords([]); // Clear records on tab change
  };

  return (
    <Container style={{ padding: "1rem", marginTop: "calc(4% + 58px)" }}>
      <Grid
        style={{
          display: "flex",
          alignItems: "center",
          gap: "1%",
          justifyContent: "start",
        }}
      >
        <Typography
          color="textSecondary"
          style={{ fontFamily: "sans-serif", fontSize: "14px" }}
        >
          Reports
        </Typography>
        <PartnerArrowIcon />
        <Typography
          color="textSecondary"
          style={{ fontFamily: "sans-serif", fontSize: "14px" }}
        >
          Hierarchywise Report
        </Typography>
      </Grid>

      <Grid style={{ marginTop: "1%" }}>
        <Typography
          style={{
            fontWeight: "bold",
            fontFamily: "sans-serif",
            fontSize: "19px",
            color: "#343C6A",
          }}
        >
          Hierarchywise Report
        </Typography>

        {/* Tabs for Pay-In and Pay-Out */}
        <Tabs value={tabValue} onChange={handleTabChange}>
          <Tab label="Pay-In" value="Pay-In" />
          <Tab label="Pay-Out" value="Pay-Out" />
        </Tabs>

        <Paper
          elevation={3}
          sx={{ padding: "3%", borderRadius: "8px", marginTop: "2%" }}
        >
          <Grid container spacing={2}>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel>User Type</InputLabel>
                <Select
                  value={userType}
                  onChange={handleUserTypeChange}
                  label="User Type"
                >
                  {availableUserTypes.map((type) => (
                    <MenuItem key={type} value={type}>
                      {type === "AREADISTRIBUTOR"
                        ? "Area Distributor"
                        : "Retailer"}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={4}>
              <FormControl fullWidth>
                <InputLabel>User</InputLabel>
                <Select
                  value={selectedUserId || ""}
                  onChange={handleUserChange}
                  label="User"
                >
                  {users.map((user) => (
                    <MenuItem key={user.userId} value={user.userId}>
                      {user.Name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            {/* Search Filter */}
            <Grid item xs={12} md={4}>
              <TextField
                label="Search by Payee Name, Payee Account, or User ID"
                variant="outlined"
                fullWidth
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </Grid>

            {/* Date Range Filter */}
            <Grid item xs={12} md={4} container spacing={2}>
              <Grid item xs={6}>
                <TextField
                  type="date"
                  label="From Date"
                  variant="outlined"
                  fullWidth
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
              </Grid>
              <Grid item xs={6}>
                <TextField
                  type="date"
                  label="To Date"
                  variant="outlined"
                  fullWidth
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  InputLabelProps={{
                    shrink: true,
                  }}
                />
              </Grid>
            </Grid>
          </Grid>

          <Grid container spacing={2} sx={{ marginTop: "2%" }}>
            <Grid item>
              <Button
                variant="contained"
                color="primary"
                onClick={handleSearch}
                disabled={!userType || !selectedUserId}
              >
                Search
              </Button>
            </Grid>
            <Grid item>
              <Button
                variant="outlined"
                color="secondary"
                onClick={handleCancel}
              >
                Cancel
              </Button>
            </Grid>
          </Grid>
        </Paper>

        {loading ? (
          <CircularProgress sx={{ marginTop: "2%" }} />
        ) : (
          <TableContainer
            component={Paper}
            sx={{
              maxWidth: "100%",
              overflowX: "auto",
              borderRadius: "12px 12px 0px 0px",
              marginTop: "7%",
            }}
          >
            <Table>
              <TableHead style={{ backgroundColor: "#027BFE", color: "white" }}>
                <TableRow>
                  <TableCell>User ID</TableCell>
                  <TableCell>Name</TableCell>
                  <TableCell>Account Number</TableCell>
                  <TableCell>Transaction Amount</TableCell>
                  <TableCell>Transaction Date</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {userRecords.length > 0 ? (
                  userRecords.map((record) => (
                    <TableRow key={record.userId}>
                      <TableCell>{record.userId}</TableCell>
                      <TableCell>{record.name}</TableCell>
                      <TableCell>{record.accountNumber}</TableCell>
                      <TableCell>{record.transactionAmount}</TableCell>
                      <TableCell>
                        {new Date(record.transactionDate).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} align="center">
                      No records found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Grid>
    </Container>
  );
};

export default UserDropdown;
