import React, { useState } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Grid,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
} from "@mui/material";

const RenderPlans = ({ plans }) => {
  const [selectedPlan, setSelectedPlan] = useState(null);

  // Handle the change when a plan is selected
  const handlePlanChange = (event) => {
    setSelectedPlan(event.target.value);
  };

  // API call function
  const handleConfirmClick = async () => {
    if (!selectedPlan) {
      alert("Please select a plan first!");
      return;
    }

    const plan = plans.find((p) => p.amount === selectedPlan); // Find the selected plan by amount

    const data = {
      mn: "7798552844", // Replace with actual mobile number
      amt: selectedPlan,
      providerName: plan.operator, // Use the operator or provider info from the plan
      type: "prepaid recharge", // You can change this based on plan type
      field1: "",
      field2: "",
      field3: "",
      field4: "",
      field5: "",
    };

    try {
      const jwtToken = sessionStorage.getItem("jwtToken"); // Read JWT token from sessionStorage

      if (!jwtToken) {
        alert("User not authenticated. Please log in.");
        return;
      }

      const response = await axios.post(
        "https://testapi.ipaisa.co.in/myapp/auth/billPay/recharge",
        data,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${jwtToken}`, // Pass the token dynamically
          },
        }
      );
      console.log("API Response:", response.data);
      alert("Recharge successful!");
    } catch (error) {
      console.error("Error during API call:", error);
      alert("Failed to process recharge.");
    }
  };

  return (
    <Box
      sx={{
        maxHeight: "400px",
        overflowY: "auto",
        border: "1px solid #ccc",
        borderRadius: 2,
        padding: 2,
        mt: 3,
      }}
    >
      <RadioGroup value={selectedPlan} onChange={handlePlanChange}>
        <Grid container spacing={2}>
          {plans.map((plan, index) => (
            <Grid item xs={12} key={index}>
              <Box
                p={2}
                border="1px solid #ddd"
                borderRadius={2}
                bgcolor="#fff"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  boxShadow: 1,
                  "&:hover": {
                    boxShadow: 3,
                  },
                }}
              >
                <FormControlLabel
                  value={plan.amount}
                  control={<Radio />}
                  label=""
                  sx={{ marginRight: 2 }}
                />
                <Box>
                  <Typography variant="h6">₹{plan.amount}</Typography>
                  <Typography variant="body2">{plan.desc}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    Validity: {plan.validity || "N/A"}
                  </Typography>
                  <br />
                  <Typography variant="caption" color="text.secondary">
                    Last Updated: {plan.last_update || "N/A"}
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </RadioGroup>
      {selectedPlan && (
        <Box mt={2}>
          <Typography color="green">Selected Plan: ₹{selectedPlan}</Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={handleConfirmClick}
            sx={{ mt: 2 }}
          >
            Confirm Recharge
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default RenderPlans;
