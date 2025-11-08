import { Box, Grid, Typography } from "@mui/material";
import React, { useState, useEffect } from "react";
import { PartnerArrowIcon } from "../../../res/NewWebIcons";
import { getBankDetails } from "../api";
import AddBeneficiaryForm from "./AddBeneficiaryForm";
import BeneficiaryTable from "./BeneficiaryTable";

const AddBeneficiaryAll = () => {
  const [bankDetails, setBankDetails] = useState([]);
  const [statusMessage, setStatusMessage] = useState("");

  // Fetch bank details on component mount
  useEffect(() => {
    fetchBankDetails();
  }, []);

  const fetchBankDetails = () => {
    getBankDetails(setBankDetails, setStatusMessage);
  };

  const handleBeneficiaryAdded = () => {
    // Refresh the bank details when a new beneficiary is added
    fetchBankDetails();
  };

  const handleBeneficiaryDeleted = () => {
    // Refresh the bank details when a beneficiary is deleted
    fetchBankDetails();
  };

  return (
    <Box style={{ padding: "2rem", marginTop: "calc(3% + 56px)" }}>
      {/* Breadcrumb */}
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
          Balance
        </Typography>
        <PartnerArrowIcon />
        <Typography
          color="textSecondary"
          style={{ fontFamily: "sans-serif", fontSize: "14px" }}
        >
          Add Beneficiary
        </Typography>
      </Grid>

      {/* Page Title */}
      <Grid style={{ marginTop: "1%" }}>
        <Typography
          style={{
            fontWeight: "bold",
            fontFamily: "sans-serif",
            fontSize: "19px",
            color: "#343C6A",
          }}
        >
          Add Beneficiary
        </Typography>
      </Grid>

      {/* Add Beneficiary Form */}
      <Grid spacing={2} style={{ marginTop: "3%" }}>
        <AddBeneficiaryForm onBeneficiaryAdded={handleBeneficiaryAdded} />
      </Grid>

      {/* Beneficiary Table */}
      <BeneficiaryTable
        bankDetails={bankDetails}
        onBeneficiaryDeleted={handleBeneficiaryDeleted}
        statusMessage={statusMessage}
      />
    </Box>
  );
};

export default AddBeneficiaryAll;
