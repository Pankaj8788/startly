// src/components/PdfViewer.jsx

import React, { useState } from "react";
import { Worker, Viewer } from "@react-pdf-viewer/core";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
import { Container, Box, Typography, MenuItem, Select } from "@mui/material";

const PdfViewer = () => {
  const [selectedPdf, setSelectedPdf] = useState("ipaisaPolicY");

  const pdfFiles = {
    ipaisaPolicY: require("../Assets/website/pdf/ipaisaPolicY.pdf"),
    ipaisTerms: require("../Assets/website/pdf/ipaisTerms.pdf"),
    iPaisaRefundPolicy: require("../Assets/website/pdf/iPaisaRefundPolicy.pdf"),
    iPaisaFAQ: require("../Assets/website/pdf/iPaisaFAQ.pdf"),
  };

  const defaultLayoutPluginInstance = defaultLayoutPlugin();

  const handlePdfChange = (event) => {
    setSelectedPdf(event.target.value);
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Box sx={{ mb: 2 }}>
        <Typography variant="h5">View PDF Documents</Typography>
        <Select
          value={selectedPdf}
          onChange={handlePdfChange}
          displayEmpty
          inputProps={{ "aria-label": "Select PDF" }}
        >
          <MenuItem value="ipaisaPolicY">Privacy & Policy</MenuItem>
          <MenuItem value="ipaisTerms">Terms & Conditions</MenuItem>
          <MenuItem value="iPaisaRefundPolicy">
            Refund And Cancellation Policy
          </MenuItem>
          <MenuItem value="iPaisaFAQ">FAQ</MenuItem>
        </Select>
      </Box>
      <Box>
        <Worker workerUrl={`https://unpkg.com/pdfjs-dist@3.11.222/build/pdf.worker.min.js`}>
          <Viewer
            fileUrl={pdfFiles[selectedPdf]}
            plugins={[defaultLayoutPluginInstance]}
          />
        </Worker>
      </Box>
    </Container>
  );
};

export default PdfViewer;
