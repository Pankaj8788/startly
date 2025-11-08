import React, { useState, useEffect } from "react";
import {
  Grid,
  Box,
  Button,
  TextField,
  MenuItem,
  Typography,
  Card,
  CardContent,
  FormLabel,
  Divider,
} from "@mui/material";
import axios from "axios";
import { toast } from "react-toastify";
import BillDetailsComponent from "./BillDetailsComponent";

const CreditCard = ({ billers }) => {
  const [parameters, setParameters] = useState([]);
  const [inputValues, setInputValues] = useState({});
  const [selectedBiller, setSelectedBiller] = useState("");
  const [selectedBillerDetails, setSelectedBillerDetails] = useState({});
  const [billerId, setBillerId] = useState("");
  const [inputErrors, setInputErrors] = useState({});
  const [transactionDetails, setTransactionDetails] = useState(null);
  const [billDetails, setBillDetails] = useState(null);

  const fetchBillerParameters = async (billerId) => {
    const jwtToken = sessionStorage.getItem("jwtToken");

    if (!jwtToken) {
      toast.error("Authorization token not found.");
      return;
    }

    try {
      const response = await axios.get(
        `https://testapi.ipaisa.co.in/myapp/billPayments/parameters?billerId=${billerId}`,
        {
          headers: { Authorization: `Bearer ${jwtToken}` },
        }
      );

      if (response.data.body && response.data.body.parameters) {
        setParameters(response.data.body.parameters);
      } else {
        toast.error("No parameters found for the selected credit card.");
      }
    } catch (error) {
      console.error("Error fetching parameters:", error);
      toast.error("Failed to fetch credit card details. Please try again.");
    }
  };

  const handleBillerChange = (e) => {
    const selectedValue = e.target.value;
    setSelectedBiller(selectedValue);

    const selectedDetails = billers.find(
      (biller) => biller.billerName === selectedValue
    );

    if (selectedDetails) {
      setSelectedBillerDetails(selectedDetails);
      setBillerId(selectedDetails.billerId);
      fetchBillerParameters(selectedDetails.billerId);
    }
  };

  const handleInputChange = (name, value, regex, desc) => {
    let errorMessage = "";

    if (regex && !new RegExp(regex).test(value)) {
      errorMessage = `${desc} is invalid.`;
    } else if (!value && regex) {
      errorMessage = "";
    }

    setInputErrors((prev) => ({ ...prev, [name]: errorMessage }));
    setInputValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleProceedToPay = async () => {
    if (!selectedBiller) {
      toast.error("Please select a credit card and enter your details.");
      return;
    }

    for (const param of parameters) {
      const value = inputValues[param.name] || "";

      if (param.mandatory && !value) {
        toast.error(`${param.desc} is required.`);
        return;
      }

      if (param.regex && value && !new RegExp(param.regex).test(value)) {
        toast.error(`Invalid ${param.desc}.`);
        return;
      }
    }

    try {
      const jwtToken = sessionStorage.getItem("jwtToken");
      const requestBody = {
        billerId: billerId,
        initChannel: "AGT",
        inputParameters: inputValues,
        remarks: 8378054080,
        transactionAmount: 0,
      };

      const response = await axios.post(
        "https://testapi.ipaisa.co.in/myapp/billPayments/billfetch",
        requestBody,
        { headers: { Authorization: `Bearer ${jwtToken}` } }
      );

      if (response.data.body && response.data.body.response) {
        setBillDetails(response.data.body.response.data);
        toast.success("Credit card details fetched successfully.");
      } else {
        toast.error("Failed to fetch credit card details.");
      }
    } catch (error) {
      console.error("Error fetching credit card details:", error);
      toast.error("Failed to fetch credit card details. Please try again.");
    }
  };

  return (
    <Box sx={{ padding: "2rem" }}>
      <Grid
        style={{
          marginTop: "1%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <FormLabel
          component="legend"
          style={{ fontWeight: "bold", fontSize: "18px", color: "black" }}
        >
          Credit Card Payment
        </FormLabel>
      </Grid>

      <Grid container spacing={2} style={{ marginTop: "1%" }}>
        {/* Credit Card Selection */}
        <Grid item md={6} xs={12}>
          <TextField
            select
            fullWidth
            label="Select Credit Card"
            variant="outlined"
            value={selectedBiller}
            onChange={handleBillerChange}
          >
            {billers.map((biller) => (
              <MenuItem key={biller.id} value={biller.billerName}>
                {biller.billerName}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        {/* Credit Card Details */}
        {parameters.map((param) => (
          <Grid item xs={12} md={6} key={param.name}>
            <TextField
              fullWidth
              label={param.desc}
              variant="outlined"
              value={inputValues[param.name] || ""}
              onChange={(e) =>
                handleInputChange(
                  param.name,
                  e.target.value,
                  param.regex,
                  param.desc
                )
              }
              inputProps={{
                pattern: param.regex,
                maxLength: param.maxLength,
                minLength: param.minLength,
              }}
              required={param.mandatory === 1}
              helperText={inputErrors[param.name]}
              error={!!inputErrors[param.name]}
            />
          </Grid>
        ))}

        {/* Proceed Button */}
        <Grid
          item
          xs={12}
          style={{ display: "flex", justifyContent: "flex-end" }}
        >
          <Button
            onClick={handleProceedToPay}
            style={{
              backgroundColor: "#027BFE",
              color: "white",
              textTransform: "none",
              fontSize: "16px",
              padding: "10px 20px",
            }}
          >
            Proceed to Payment
          </Button>
        </Grid>
      </Grid>

      {/* Display Transaction Details */}
      <BillDetailsComponent billDetails={billDetails} billerId={billerId} />
    </Box>
  );
};

export default CreditCard;
