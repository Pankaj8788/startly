import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { 
  Button, 
  Box, 
  Container, 
  Paper, 
  Typography, 
  Grid,
  TextField 
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import DrawIcon from "@mui/icons-material/Draw";
import axios from "axios";

const Agreement = () => {
  const location = useLocation();
  const [parameter1, setParam1] = useState("");
  const [parameter2, setParam2] = useState("");
  const [parameter3, setParam3] = useState("");
  const [signStatus, setSignStatus] = useState(false);
  const [pdfUrl, setPdfUrl] = useState("");
  const [selectedDate, setSelectedDate] = useState(new Date());

  useEffect(() => {
    const downloadPdf = async () => {
      try {
        const token = sessionStorage.getItem("jwtToken");
        if (!token) {
          console.error("Authentication token missing");
          return;
        }

        const response = await axios.get(
          "https://testapi.ipaisa.co.in/myapp/auth/downloadPdf",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            responseType: "blob",
          }
        );

        const signStatusHeader =
          response.headers["sign-status"] || response.headers["Sign-Status"];

        if (signStatusHeader === "Signed") {
          setSignStatus(true);
        }

        const blob = new Blob([response.data], { type: "application/pdf" });
        const newPdfUrl = URL.createObjectURL(blob);
        setPdfUrl(newPdfUrl);
      } catch (error) {
        console.error("Error fetching PDF:", error);
      }
    };

    if (location.pathname === "/Agreement") {
      downloadPdf();
    }
  }, [location]);

  const handleSignClick = async () => {
    const apiEndpoint = "https://testapi.ipaisa.co.in/myapp/auth/get-sign-doc";

    try {
      const token = sessionStorage.getItem("jwtToken");
      if (!token) {
        alert("Authentication token is missing!");
        return;
      }

      const pdfFile = await fetch(pdfUrl).then((res) => res.blob());

      const formData = new FormData();
      formData.append("file", pdfFile, "AgreementCP.pdf");
      formData.append("date", selectedDate.toISOString().split('T')[0]);

      const response = await axios.post(apiEndpoint, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (
        response.data?.parameter1 &&
        response.data?.parameter2 &&
        response.data?.parameter3
      ) {
        const { parameter1, parameter2, parameter3 } = response.data;

        setParam1(parameter1);
        setParam2(parameter2);
        setParam3(parameter3);

        const Test_URL = "https://gateway.emsigner.com/eMsecure/V3_0/Index";

        const form = document.createElement("form");
        form.method = "POST";
        form.action = Test_URL;

        form.appendChild(createHiddenInput("Parameter1", parameter1));
        form.appendChild(createHiddenInput("Parameter2", parameter2));
        form.appendChild(createHiddenInput("Parameter3", parameter3));

        document.body.appendChild(form);
        form.submit();
      } else {
        console.error("Response lacks expected parameters:", response.data);
        alert("Failed to sign the agreement: Missing parameters in response.");
      }
    } catch (error) {
      console.error("Error signing the agreement:", error);
      alert("An error occurred while signing the agreement.");
    }
  };

  const createHiddenInput = (name, value) => {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value;
    return input;
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Container
        sx={{
          padding: { xs: "0.8rem", md: "0rem" },
          marginTop: "calc(3% + 56px)",
          marginBottom: "2%",
        }}
      >
        <Paper
          sx={{
            padding: { xs: "0.8rem", md: "2rem" },
            borderRadius: "12px",
            boxShadow: "none",
            marginTop: "3%",
          }}
        >
          <Typography
            style={{ fontSize: "22px", fontWeight: "bold", marginBottom: "2%" }}
          >
            Agreement Document
          </Typography>
          
          {/* Date Picker - Now allows past dates */}
          <Box sx={{ mb: 3 }}>
            <DatePicker
              label="Select Date"
              value={selectedDate}
              onChange={(newValue) => setSelectedDate(newValue)}
              renderInput={(params) => (
                <TextField 
                  {...params} 
                  fullWidth 
                  sx={{ maxWidth: 300 }}
                  helperText="You can select any date, including past dates"
                />
              )}
              // Removed disablePast prop to allow selecting past dates
            />
          </Box>
          
          <Box
            component="iframe"
            src={pdfUrl}
            title="Agreement PDF"
            sx={{
              width: "100%",
              height: { xs: 300, sm: 500 },
              border: "1px solid #ccc",
              borderRadius: 1,
            }}
          ></Box>

          <Grid container justifyContent="flex-end" sx={{ mt: 2 }}>
            <Button
              size="large"
              onClick={handleSignClick}
              disabled={signStatus}
              sx={{
                color: "white",
                backgroundColor: signStatus ? "grey" : "green",
                textTransform: "none",
                width: { xs: "100%", sm: "auto" },
                minWidth: 150,
                gap: 1,
                fontSize: "16px",
              }}
            >
              Sign
              <DrawIcon sx={{ fontSize: "18px" }} />
            </Button>
          </Grid>
        </Paper>
      </Container>
    </LocalizationProvider>
  );
};

export default Agreement;