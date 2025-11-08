import React, { useEffect, useState } from "react";
import {
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Button,
  Paper,
  CircularProgress,
  Box,
} from "@mui/material";
import Autocomplete from "@mui/material/Autocomplete";
import axios from "axios";
import { Formik } from "formik";

const SearchAndFilters = ({ searchParams, setSearchParams, handleSearch, tabValue }) => {
  const { userType, selectedUserId, searchTerm, fromDate, toDate } =
    searchParams;
  const [users, setUsers] = useState([]);
  const [availableUserTypes, setAvailableUserTypes] = useState([]);
  const [loading, setLoading] = useState(false);

  // Set default date range when component mounts
  useEffect(() => {
    const today = new Date();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(today.getDate() - 7);
    
    // Format dates as YYYY-MM-DD (required by input[type="date"])
    const formatDate = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };
    
    setSearchParams(prev => ({
      ...prev,
      fromDate: prev.fromDate || formatDate(sevenDaysAgo),
      toDate: prev.toDate || formatDate(today)
    }));
  }, []);

  const handleUserTypeChange = async (event) => {
    const selectedType = event.target.value;
    setSearchParams((prev) => ({
      ...prev,
      userType: selectedType,
      selectedUserId: null,
    }));
    const jwtToken = sessionStorage.getItem("jwtToken");

    try {
      setLoading(true);
      const response = await axios.get(
        "https://testapi.ipaisa.co.in/myapp/admin/getAllPartner",
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
          params: { userrole: selectedType },
        }
      );

      if (response.status === 200) {
        setUsers(response.data);
      }
    } catch (error) {
      console.error(
        "Error fetching partners:",
        error.response?.data || error.message
      );
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field, value) => {
    setSearchParams((prev) => ({ ...prev, [field]: value }));
  };

  const handleSearchClick = () => {
    handleSearch(searchParams);
  };

  useEffect(() => {
    const uType = sessionStorage.getItem("uType");
    updateAvailableUserTypes(uType, tabValue);
  }, [tabValue]);

  const updateAvailableUserTypes = (uType, currentTabValue) => {
    if(currentTabValue === "FTR" || currentTabValue === "Master Transactions") {
      if (uType === "ADMIN" || uType === "SUBADMIN") {
        setAvailableUserTypes(["ADMIN","CHANNELPARTNER", "SUPERDISTRIBUTOR", "MASTERDISTRIBUTOR", "AREADISTRIBUTOR", "RETAILER", "SUBADMIN"]);
      } else if (uType === "CHANNELPARTNER") {
        setAvailableUserTypes(["SUPERDISTRIBUTOR", "MASTERDISTRIBUTOR", "AREADISTRIBUTOR", "RETAILER"]);
      } else if (uType === "SUPERDISTRIBUTOR") {
        setAvailableUserTypes(["MASTERDISTRIBUTOR", "AREADISTRIBUTOR", "RETAILER"]);
      } else if (uType === "MASTERDISTRIBUTOR") {
        setAvailableUserTypes(["AREADISTRIBUTOR", "RETAILER"]);
      } else if (uType === "AREADISTRIBUTOR") {
        setAvailableUserTypes(["RETAILER"]);
      }
    } else {
      if (uType === "MASTERDISTRIBUTOR") {
        setAvailableUserTypes(["AREADISTRIBUTOR", "RETAILER"]);
      } else if (uType === "AREADISTRIBUTOR") {
        setAvailableUserTypes(["RETAILER"]);
      } else {
        setAvailableUserTypes(["AREADISTRIBUTOR", "RETAILER"]);
      }
    }
  };

  const handleClear = (resetForm) => {
    resetForm();
    
    // Reset to default date range when clearing
    const today = new Date();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(today.getDate() - 7);
    
    const formatDate = (date) => {
      const year = date.getFullYear();
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const day = String(date.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    };
    
    setSearchParams({
      userType: "",
      selectedUserId: null,
      searchTerm: "",
      fromDate: formatDate(sevenDaysAgo),
      toDate: formatDate(today)
    });
    setUsers([]);
  };

  return (
    <Paper
      sx={{
        padding: "3%",
        borderRadius: "8px",
        marginTop: "2%",
        boxShadow: "none",
      }}
    >
      <Formik
        initialValues={{ fromDate: "", toDate: "" }}
        onSubmit={handleSearch}
      >
        {({ resetForm }) => (
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>User Type</InputLabel>
                <Select
                  value={userType}
                  onChange={handleUserTypeChange}
                  label="User Type"
                >
                  {availableUserTypes.map((type) => {
                    const displayNames = {
                      AREADISTRIBUTOR: "Area Distributor",
                      RETAILER: "Retailer",
                      CHANNELPARTNER: "Channel Partner",
                      ADMIN: "Admin",
                      SUBADMIN: "Sub Admin",
                      SUPERDISTRIBUTOR: "Super Distributor",
                      MASTERDISTRIBUTOR: "Master Distributor"
                    };
                    
                    return (
                      <MenuItem key={type} value={type}>
                        {displayNames[type] || type}
                      </MenuItem>
                    );
                  })}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={6}>
              <Autocomplete
                options={users}
                getOptionLabel={(option) => `${option.userId} - ${option.Name}`}
                value={
                  users.find((user) => user.userId === selectedUserId) || null
                }
                onChange={(event, newValue) =>
                  handleInputChange("selectedUserId", newValue?.userId || null)
                }
                loading={loading}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="User"
                    placeholder="Select or Search User"
                    InputProps={{
                      ...params.InputProps,
                      endAdornment: (
                        <>
                          {loading ? (
                            <CircularProgress color="inherit" size={20} />
                          ) : null}
                          {params.InputProps.endAdornment}
                        </>
                      ),
                    }}
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                type="date"
                label="From Date"
                fullWidth
                variant="outlined"
                value={fromDate}
                onChange={(e) => handleInputChange("fromDate", e.target.value)}
                InputLabelProps={{ shrink: true }}
                inputProps={{
                  max: toDate // Ensure fromDate cannot be after toDate
                }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                type="date"
                label="To Date"
                fullWidth
                variant="outlined"
                value={toDate}
                onChange={(e) => handleInputChange("toDate", e.target.value)}
                InputLabelProps={{ shrink: true }}
                inputProps={{
                  min: fromDate, // Ensure toDate cannot be before fromDate
                  max: new Date().toISOString().split('T')[0] // Can't select future dates
                }}
              />
            </Grid>

            <Grid item xs={12} style={{ marginTop: "3%" }}>
              <Box
                display="flex"
                justifyContent="flex-end"
                alignItems="center"
                gap={2}
              >
                <Button
                  onClick={handleSearchClick}
                  sx={{
                    backgroundColor: "#027BFE",
                    color: "white",
                    height: "56px",
                    textTransform: "none",
                    borderRadius: "10px",
                    width: "120px",
                  }}
                  disabled={!userType || !selectedUserId}
                >
                  Search
                </Button>
                <Button
                  onClick={() => handleClear(resetForm)}
                  sx={{
                    backgroundColor: "gray",
                    color: "white",
                    height: "56px",
                    textTransform: "none",
                    borderRadius: "10px",
                    width: "120px",
                  }}
                >
                  Clear
                </Button>
              </Box>
            </Grid>
          </Grid>
        )}
      </Formik>
    </Paper>
  );
};

export default SearchAndFilters;