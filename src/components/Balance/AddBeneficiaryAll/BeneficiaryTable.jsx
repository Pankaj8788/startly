import {
  Grid,
  IconButton,
  InputBase,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import React, { useState, useEffect } from "react";
import { makeStyles } from "@mui/styles";
import SearchIcon from "@mui/icons-material/Search";
import { Delete } from "@mui/icons-material";
import axios from "axios";
import Swal from "sweetalert2";

const useStyles = makeStyles((theme) => ({
  evenRow: {
    backgroundColor: "#D0EFFF",
  },
  oddRow: {
    backgroundColor: "#FFFFFF",
  },
}));

const BeneficiaryTable = ({ bankDetails, onBeneficiaryDeleted, statusMessage }) => {
  const classes = useStyles();
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredBankDetails, setFilteredBankDetails] = useState(bankDetails);

  // Update filtered data when bankDetails changes
  useEffect(() => {
    setFilteredBankDetails(bankDetails);
  }, [bankDetails]);

  const handleSearch = async () => {
    if (searchQuery.trim()) {
      const token = sessionStorage.getItem("jwtToken");
      try {
        const response = await fetch(
          `https://testapi.ipaisa.co.in/myapp/auth/searchInBenificiary?searchBy=${encodeURIComponent(searchQuery)}`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch search results");
        }

        const result = await response.json();
        const searchResults = result.body?.data || [];
        setFilteredBankDetails(searchResults);
      } catch (error) {
        console.error("Error fetching search results:", error);
        Swal.fire({
          icon: "error",
          title: "Search Error",
          text: "Error fetching search results. Please try again.",
        });
      }
    } else {
      // If search query is empty, show all records
      setFilteredBankDetails(bankDetails);
    }
  };

  const handleDeleteBeneficiary = async (accountNo) => {
    // Show confirmation dialog
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        const token = sessionStorage.getItem("jwtToken");
        const response = await axios.delete(
          "https://testapi.ipaisa.co.in/myapp/auth/deleteBeneficiary",
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            data: {
              accountNo: accountNo,
            },
          }
        );

        if (response.status === 200 && response.data.statusCodeValue === 200) {
          Swal.fire({
            icon: "success",
            title: "Deleted!",
            text: response.data.body.message || "Beneficiary deleted successfully",
          });
          onBeneficiaryDeleted(); // Callback to refresh the data
        }
      } catch (error) {
        console.error("Error deleting beneficiary:", error);
        Swal.fire({
          icon: "error",
          title: "Delete Failed",
          text: error.response?.data?.body?.message || "Error deleting beneficiary",
        });
      }
    }
  };

  // Handle search on Enter key press
  const handleKeyPress = (event) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <>
      <Grid
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "3%",
        }}
      >
        <Grid>
          <Typography
            style={{
              fontWeight: "bold",
              fontFamily: "sans-serif",
              fontSize: "19px",
              color: "#343C6A",
            }}
          >
            History
          </Typography>
        </Grid>

        <Grid
          style={{
            display: "flex",
            backgroundColor: "rgba(255, 255, 255, 0.1)",
            maxWidth: "60%",
            borderRadius: 10,
            border: "1px solid rgba(0, 0, 0, 0.3)",
          }}
        >
          <IconButton onClick={handleSearch}>
            <SearchIcon style={{ color: "rgba(0, 0, 0, 0.5)" }} />
          </IconButton>
          <InputBase
            style={{ color: "rgba(0, 0, 0, 3)" }}
            placeholder="Search"
            sx={{ width: "100%" }}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={handleKeyPress}
          />
        </Grid>
      </Grid>

      <Grid style={{ marginTop: "2%" }}>
        <TableContainer
          component={Paper}
          sx={{
            maxWidth: "100%",
            overflowX: "auto",
            borderRadius: "12px 12px 0px 0px",
            boxShadow: "none",
          }}
        >
          <Table>
            <TableHead style={{ backgroundColor: "#027BFE" }}>
              <TableRow>
                <TableCell sx={{ color: "#FFFFFF", textAlign: "center" }}>
                  Sr.No
                </TableCell>
                <TableCell sx={{ color: "#FFFFFF", textAlign: "start" }}>
                  Name
                </TableCell>
                <TableCell sx={{ color: "#FFFFFF", textAlign: "start" }}>
                  Bank Name
                </TableCell>
                <TableCell sx={{ color: "#FFFFFF", textAlign: "start" }}>
                  Branch
                </TableCell>
                <TableCell sx={{ color: "#FFFFFF", textAlign: "start" }}>
                  IFSC
                </TableCell>
                <TableCell sx={{ color: "#FFFFFF", textAlign: "start" }}>
                  Account Number
                </TableCell>
                <TableCell sx={{ color: "#FFFFFF", textAlign: "start" }}>
                  Delete
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredBankDetails.length > 0 ? (
                filteredBankDetails.map((bank, index) => (
                  <TableRow
                    key={bank.id || index}
                    className={`${classes.tableRow} ${
                      index % 2 === 0 ? classes.oddRow : classes.evenRow
                    }`}
                  >
                    <TableCell sx={{ textAlign: "center" }}>
                      {index + 1}
                    </TableCell>
                    <TableCell sx={{ textAlign: "start" }}>
                      {bank.name || "N/A"}
                    </TableCell>
                    <TableCell sx={{ textAlign: "start" }}>
                      {bank.bankName}
                    </TableCell>
                    <TableCell sx={{ textAlign: "start" }}>
                      {bank.branch}
                    </TableCell>
                    <TableCell sx={{ textAlign: "start" }}>
                      {bank.ifsc}
                    </TableCell>
                    <TableCell sx={{ textAlign: "start" }}>
                      {bank.accountNumber}
                    </TableCell>
                    <TableCell sx={{ textAlign: "start" }}>
                      <IconButton
                        onClick={() =>
                          handleDeleteBeneficiary(bank.accountNumber)
                        }
                        color="error"
                      >
                        <Delete />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    {statusMessage ? (
                      <Typography>{statusMessage}</Typography>
                    ) : (
                      "No records found"
                    )}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Grid>
    </>
  );
};

export default BeneficiaryTable;
