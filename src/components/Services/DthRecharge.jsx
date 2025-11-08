import React, { useState } from "react";
import {
  Button,
  TextField,
  Container,
  Grid,
  Typography,
  Card,
  CardContent,
  MenuItem,
  Box,
  CardMedia,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import BBPSLogo from "../Assets/BBPSLogo/NewBBPS.png"
import logo from "../Assets/login/iPaisaLogo2.png";
import { NewBBPSIcon } from "../../res/NewWebIcons";


export default function DthRecharge() {
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const formik = useFormik({
    initialValues: {
      mobileNumber: "",
      operator: "",
      amount: "",
    },
    validationSchema: Yup.object({
      mobileNumber: Yup.string()
        .matches(/^[0-9]{10}$/, "Please enter a valid 10-digit mobile number")
        .test(
          "not-all-zeros",
          "Mobile number cannot be all zeros",
          (value) => value !== "0000000000"
        )
        .test(
          "not-eight-consecutive-zeros",
          "Mobile number cannot contain eight consecutive zeros",
          (value) => value !== undefined && !/00000000/.test(value)
        )
        .required("Mobile number is required"),
      operator: Yup.string().required("Operator is required"),
      amount: Yup.string()
        .matches(
          /^[1-9][0-9]*$/,
          "Amount must be a positive number without leading zeros"
        )
        .required("Amount is required"),
    }),
    onSubmit: (values) => {
      // Perform form submission logic here
      console.log("Form submitted with values:", values);
      setSubmitSuccess(true);
    },
  });

  const inputHeight = '56px'; 


  return (
    <Container  style={{marginTop:'12%', marginBottom:'3%'}}>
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
            <Typography variant="h4" sx={{ fontWeight: 'bold', fontSize:'35px' }}>
            DTH Recharge: Uninterrupted Entertainment!
          </Typography>
          <Typography variant="body1" paragraph sx={{fontSize:'20px', marginTop:'5%'}}>
            Elevate your entertainment with hassle-free DTH recharges that put
            you in control of your TV experience
          </Typography>
        </Grid>
        <Grid item xs={12} sm={6}>
            <Box p={4} bgcolor="white" boxShadow={2} borderRadius={8}>
              <Typography variant="h4" color="#027BFE" sx={{ fontWeight: 'bold', fontSize:'30px'}}>
                DTH Recharge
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
                <MenuItem value="Airtel Digital TV">Airtel Digital TV</MenuItem>
                <MenuItem value="Videocon D2H">Videocon D2H</MenuItem>
                <MenuItem value="Tata Play (Formerly Tata Sky)">
                  Tata Play (Formerly Tata Sky)
                </MenuItem>
                <MenuItem value="Sun Direct">Sun Direct</MenuItem>
                <MenuItem value="Dish TV">Dish TV</MenuItem>
                <MenuItem value="Reliance Digital TV">
                  Reliance Digital TV
                </MenuItem>
                <MenuItem value="Jio Fiber">Jio Fiber</MenuItem>
              </TextField>
              {formik.touched.operator && formik.errors.operator && (
                <Typography variant="body2" color="error">
                  {formik.errors.operator}
                </Typography>
              )}
              <TextField
                fullWidth
                type="text"
                label="Mobile Number / Customer Id"
                name="mobileNumber"
                value={formik.values.mobileNumber}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.mobileNumber &&
                  Boolean(formik.errors.mobileNumber)
                }
                helperText={
                  formik.touched.mobileNumber && formik.errors.mobileNumber
                }
                inputProps={{
                  maxLength: 10,
                  pattern: "[0-9]*",
                  title: "Please enter a 10-digit number",
                }}
                style={{ marginTop: "20px" }}
              />
              <TextField
                fullWidth
                type="text"
                label="Amount"
                placeholder="₹ Amount"
                name="amount"
                value={formik.values.amount}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.amount && Boolean(formik.errors.amount)}
                helperText={formik.touched.amount && formik.errors.amount}
                inputProps={{
                  pattern: "[0-9]*",
                  title: "Please enter a valid amount",
                }}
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
                  Recharge successfully submitted!
                </Typography>
              )}
              </Box>
        </Grid>
      </Grid>
      </Box>
    </Container>
  );
}







