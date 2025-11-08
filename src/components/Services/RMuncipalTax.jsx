import React, { useState } from "react";
import {
  Button,
  TextField,
  Container,
  Grid,
  Typography,
  Box,
  MenuItem,
  CardMedia,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import BBPSLogo from "../Assets/BBPSLogo/NewBBPS.png";
import logo from "../Assets/login/iPaisaLogo2.png";
import { NewBBPSIcon } from "../../res/NewWebIcons";



export default function RMuncipalTax() {
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const formik = useFormik({
    initialValues: {
      operator: "",
      housenumber: "",
    },
    validationSchema: Yup.object({
      operator: Yup.string().required("Operator is required"),
      housenumber: Yup.string().required("House Number is required"),
    }),
    onSubmit: (values) => {
      // Perform form submission logic here
      setSubmitSuccess(true);
    },
  });

  const inputHeight = '56px'; 


  return (
    <Container maxWidth="lg" style={{marginTop:'12%', marginBottom:'3%'}}>
      <Box mt={4} p={4} boxShadow={2} bgcolor="#DDF1F5" borderRadius={8}
       sx={{
        background: 'linear-gradient(135deg, #0B1E59 0%, #1840BF 100%)',
        color: 'white',
      }}>
        <Grid container spacing={4}>
        <Grid item xs={12} sm={6} style={{marginTop:"1%"}}>
        <CardMedia
              component="img"
              image={logo}
              alt="iPaisa Logo"
              style={{ backgroundColor: "transparent", borderRadius: "50%", marginBottom:'4%' }}
              sx={{
                height: { xs: 50, md: 90 },
                width: { xs: 50, md: 90 },
                mt: { xs: 1, md: 1 },
                marginRight: { xs: "10px", md: "10px" }, // Adjusted to ensure space between logo and text
              }}
            /> 
            <Typography variant="h4" sx={{ fontWeight: 'bold', fontSize:'35px' }} >
              Simplify Municipal Bill Payments
            </Typography>
            <Typography variant="body1" paragraph sx={{fontSize:'20px', marginTop:'5%'}}>
              Simplify urban life with convenient municipality bill payments.
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6}>
            <Box p={4} bgcolor="white" boxShadow={2} borderRadius={8}>
              <Typography variant="h4"  color="#027BFE" sx={{ fontWeight: 'bold', fontSize:'30px'}}>
                Online Municipal Property Tax Payment
              </Typography>
              <Box display="flex" justifyContent="flex-end">
                <NewBBPSIcon/>
              </Box>
              <TextField
                select
                fullWidth
                name="operator"
                label="Operator"
                value={formik.values.operator}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.operator && Boolean(formik.errors.operator)
                }
                helperText={formik.touched.operator && formik.errors.operator}
                style={{ marginTop: "20px" }}
              >
                <MenuItem value="">Select Operator</MenuItem>
                <MenuItem value="Municipal Corporation of Greater Mumbai (MCGM)">Municipal Corporation of Greater Mumbai (MCGM)</MenuItem>
                <MenuItem value="Brihanmumbai Municipal Corporation (BMC)">Brihanmumbai Municipal Corporation (BMC)</MenuItem>
                <MenuItem value="Pune Municipal Corporation (PMC)">Pune Municipal Corporation (PMC)</MenuItem>
                <MenuItem value="Bruhat Bengaluru Mahanagara Palike (BBMP)">Bruhat Bengaluru Mahanagara Palike (BBMP)</MenuItem>
                <MenuItem value="Ahmedabad Municipal Corporation (AMC)">Ahmedabad Municipal Corporation (AMC)</MenuItem>
                <MenuItem value="Kolkata Municipal Corporation (KMC)">Kolkata Municipal Corporation (KMC)</MenuItem>
                <MenuItem value="Chennai Corporation">Chennai Corporation</MenuItem>
                <MenuItem value="Hyderabad Municipal Corporation (GHMC)">Hyderabad Municipal Corporation (GHMC)</MenuItem>
                <MenuItem value="Delhi Municipal Corporation (MCD)">Delhi Municipal Corporation (MCD)</MenuItem>
                <MenuItem value="Jaipur Municipal Corporation (JMC)">Jaipur Municipal Corporation (JMC)</MenuItem>
              </TextField>
              {formik.touched.operator && formik.errors.operator && (
                <Typography variant="body2" color="error">
                  {formik.errors.operator}
                </Typography>
              )}
              <TextField
                fullWidth
                type="text"
                label="House Number"
                name="housenumber"
                value={formik.values.housenumber}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.housenumber &&
                  Boolean(formik.errors.housenumber)
                }
                helperText={
                  formik.touched.housenumber &&
                  formik.errors.housenumber
                }
                style={{ marginTop: "20px" }}
              />
              <Button
                fullWidth
                type="submit"
                onClick={formik.handleSubmit}
                style={{ 
                  marginTop: "4%", 
                  backgroundColor: '#027BFE', 
                  color: 'white', 
                  textTransform: 'none', 
                  height: inputHeight ,
                  fontSize: 20
                }}
              >
                Confirm
              </Button>
              {submitSuccess && (
                <Typography
                  variant="body2"
                  style={{ color: "green", marginTop: "20px" }}
                >
                  Bill successfully submitted!
                </Typography>
              )}
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
}
