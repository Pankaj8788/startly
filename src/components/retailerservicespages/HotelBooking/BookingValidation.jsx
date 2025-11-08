import React, { useEffect, useState, useRef } from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Grid,
  List,
  ListItem,
  Divider,
  Box,
  Collapse,
  IconButton,
  Button,
  TextField,
  MenuItem,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Formik, Form, Field, FieldArray } from "formik";
import * as Yup from "yup";
import { useBooking } from "./BookingContext";

const BookingValidation = ({ hotelData, hotelValidation }) => {
  const { bookingData, bookingCode } = useBooking();
  const [expandedRoom, setExpandedRoom] = useState(null);
  const [netAmount, setNetAmount] = useState(0); // State to store NetAmount
  const formikRef = useRef();

  console.log(hotelValidation);
  useEffect(() => {
    console.log("Booking Data from Context:", bookingData);
    // Set NetAmount from hotelData
    if (hotelData && hotelData.Rooms && hotelData.Rooms.length > 0) {
      setNetAmount(hotelData.Rooms[0].NetAmount);
    }
  }, [bookingData, hotelData]);

  // Removed useEffect for phone/email sync since fields are removed from UI

  if (!hotelData) return <Typography>Loading...</Typography>;

  const handleExpandClick = (index) => {
    setExpandedRoom(expandedRoom === index ? null : index);
  };

  const validationSchema = Yup.object().shape({
    guests: Yup.array().of(
      Yup.object().shape({
        title: Yup.string().required("Title is required"),
        firstName: Yup.string()
          .required("First Name is required")
          .min(2, "First Name must be at least 2 characters")
          .max(50, "First Name must not exceed 50 characters")
          .test("name-length", "Name length must be between 1 and 50 characters", function (value) {
            if (!hotelValidation?.CharLimit) return true;
            return value && value.length >= (hotelValidation?.PaxNameMinLength || 0) &&
              value.length <= (hotelValidation?.PaxNameMaxLength || 50);
          })
          .test("no-special-chars", "Special characters are not allowed", function (value) {
            if (!hotelValidation?.SpecialCharAllowed) {
              return !value || /^[a-zA-Z\s]+$/.test(value);
            }
            return true;
          })
          .test("no-spaces", "Spaces are not allowed in names", function (value) {
            if (!hotelValidation?.SpaceAllowed) {
              return !value || !value.includes(' ');
            }
            return true;
          })
          .test("no-numbers", "Numbers are not allowed in names", function (value) {
            return !value || !/\d/.test(value);
          }),
        middleName: Yup.string()
          .max(50, "Middle Name must not exceed 50 characters")
          .test("no-special-chars", "Special characters are not allowed", function (value) {
            if (!value) return true;
            if (!hotelValidation?.SpecialCharAllowed) {
              return /^[a-zA-Z\s]+$/.test(value);
            }
            return true;
          })
          .test("no-numbers", "Numbers are not allowed in names", function (value) {
            if (!value) return true;
            return !/\d/.test(value);
          }),
        lastName: Yup.string()
          .required("Last Name is required")
          .min(2, "Last Name must be at least 2 characters")
          .max(50, "Last Name must not exceed 50 characters")
          .test("name-length", "Name length must be between 1 and 50 characters", function (value) {
            if (!hotelValidation?.CharLimit) return true;
            return value && value.length >= (hotelValidation?.PaxNameMinLength || 0) &&
              value.length <= (hotelValidation?.PaxNameMaxLength || 50);
          })
          .test("no-special-chars", "Special characters are not allowed", function (value) {
            if (!hotelValidation?.SpecialCharAllowed) {
              return !value || /^[a-zA-Z\s]+$/.test(value);
            }
            return true;
          })
          .test("no-spaces", "Spaces are not allowed in names", function (value) {
            if (!hotelValidation?.SpaceAllowed) {
              return !value || !value.includes(' ');
            }
            return true;
          })
          .test("no-numbers", "Numbers are not allowed in names", function (value) {
            return !value || !/\d/.test(value);
          }),
        age: Yup.number()
          .required("Age is required")
          .min(18, "Adults must be 18 years or older")
          .max(120, "Age must be realistic")
          .test("is-adult", "Adults must be older than 18", function (value) {
            return value > 18; // Ensure all adults are older than 18
          }),
        phoneNo: Yup.string()
          .required("Phone Number is required")
          .matches(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian mobile number")
          .min(10, "Phone number must be 10 digits")
          .max(10, "Phone number must be 10 digits"),
        email: Yup.string()
          .required("Email is required")
          .email("Please enter a valid email address")
          .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "Please enter a valid email format")
          .max(100, "Email must not exceed 100 characters"),
        leadPassenger: Yup.boolean().required(
          "Lead Passenger status is required"
        ),
        // PAN validation for lead passenger only
        panNumber: Yup.string().when('leadPassenger', {
          is: true,
          then: (schema) => hotelValidation?.PanMandatory ?
            schema
              .required("PAN Number is required for lead passenger")
              .matches(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, "Please enter a valid PAN number (e.g., ABCDE1234F)")
              .length(10, "PAN number must be exactly 10 characters") :
            schema.optional(),
          otherwise: (schema) => schema.optional(),
        }),
        // Passport validation
        passportNumber: Yup.string().when('leadPassenger', {
          is: true,
          then: (schema) => hotelValidation?.PassportMandatory ?
            schema
              .required("Passport Number is required for lead passenger")
              .matches(/^[A-Z0-9]{6,9}$/, "Please enter a valid passport number")
              .min(6, "Passport number must be at least 6 characters")
              .max(9, "Passport number must not exceed 9 characters") :
            schema.optional(),
          otherwise: (schema) => schema.optional(),
        }),
        passportIssueDate: Yup.date().when('passportNumber', {
          is: (val) => val && val.length > 0,
          then: (schema) => hotelValidation?.PassportMandatory ?
            schema
              .required("Passport Issue Date is required")
              .max(new Date(), "Issue date cannot be in the future")
              .test("not-too-old", "Passport issue date cannot be more than 50 years ago", function (value) {
                if (!value) return true;
                const fiftyYearsAgo = new Date();
                fiftyYearsAgo.setFullYear(fiftyYearsAgo.getFullYear() - 50);
                return value >= fiftyYearsAgo;
              }) :
            schema.optional(),
          otherwise: (schema) => schema.optional(),
        }),
        passportExpiryDate: Yup.date().when('passportNumber', {
          is: (val) => val && val.length > 0,
          then: (schema) => hotelValidation?.PassportMandatory ?
            schema
              .required("Passport Expiry Date is required")
              .min(new Date(), "Passport must be valid (not expired)")
              .test("validity-period", "Passport must be valid for at least 6 months", function (value) {
                if (!value) return true;
                const sixMonthsFromNow = new Date();
                sixMonthsFromNow.setMonth(sixMonthsFromNow.getMonth() + 6);
                return value >= sixMonthsFromNow;
              }) :
            schema.optional(),
          otherwise: (schema) => schema.optional(),
        }),
        // GST fields for corporate booking
        gstNumber: Yup.string().when('leadPassenger', {
          is: true,
          then: (schema) => hotelValidation?.GSTAllowed ?
            schema
              .optional()
              .matches(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/, "Please enter a valid GST number")
              .length(15, "GST number must be exactly 15 characters") :
            schema.notRequired(),
          otherwise: (schema) => schema.notRequired(),
        }),
        gstCompanyName: Yup.string().when('gstNumber', {
          is: (val) => val && val.length > 0,
          then: (schema) => schema
            .required("Company Name is required when GST is provided")
            .min(2, "Company Name must be at least 2 characters")
            .max(100, "Company Name must not exceed 100 characters")
            .matches(/^[a-zA-Z0-9\s&.,'-]+$/, "Company Name contains invalid characters"),
          otherwise: (schema) => schema.optional(),
        }),
        gstCompanyAddress: Yup.string().when('gstNumber', {
          is: (val) => val && val.length > 0,
          then: (schema) => schema
            .required("Company Address is required when GST is provided")
            .min(10, "Company Address must be at least 10 characters")
            .max(200, "Company Address must not exceed 200 characters"),
          otherwise: (schema) => schema.optional(),
        }),
        gstCompanyContactNumber: Yup.string().when('gstNumber', {
          is: (val) => val && val.length > 0,
          then: (schema) => schema
            .required("Company Contact Number is required when GST is provided")
            .matches(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian mobile number")
            .min(10, "Contact number must be 10 digits")
            .max(10, "Contact number must be 10 digits"),
          otherwise: (schema) => schema.optional(),
        }),
        gstCompanyEmail: Yup.string().when('gstNumber', {
          is: (val) => val && val.length > 0,
          then: (schema) => schema
            .required("Company Email is required when GST is provided")
            .email("Please enter a valid email address")
            .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "Please enter a valid email format")
            .max(100, "Email must not exceed 100 characters"),
          otherwise: (schema) => schema.optional(),
        }),
      })
    ),
    children: Yup.array().of(
      Yup.object().shape({
        title: Yup.string().required("Title is required"),
        firstName: Yup.string()
          .required("First Name is required")
          .min(2, "First Name must be at least 2 characters")
          .max(50, "First Name must not exceed 50 characters")
          .test("name-length", "Name length must be between 1 and 50 characters", function (value) {
            if (!hotelValidation?.CharLimit) return true;
            return value && value.length >= (hotelValidation?.PaxNameMinLength || 0) &&
              value.length <= (hotelValidation?.PaxNameMaxLength || 50);
          })
          .test("no-special-chars", "Special characters are not allowed", function (value) {
            if (!hotelValidation?.SpecialCharAllowed) {
              return !value || /^[a-zA-Z\s]+$/.test(value);
            }
            return true;
          })
          .test("no-spaces", "Spaces are not allowed in names", function (value) {
            if (!hotelValidation?.SpaceAllowed) {
              return !value || !value.includes(' ');
            }
            return true;
          })
          .test("no-numbers", "Numbers are not allowed in names", function (value) {
            return !value || !/\d/.test(value);
          }),
        middleName: Yup.string()
          .max(50, "Middle Name must not exceed 50 characters")
          .test("no-special-chars", "Special characters are not allowed", function (value) {
            if (!value) return true;
            if (!hotelValidation?.SpecialCharAllowed) {
              return /^[a-zA-Z\s]+$/.test(value);
            }
            return true;
          })
          .test("no-numbers", "Numbers are not allowed in names", function (value) {
            if (!value) return true;
            return !/\d/.test(value);
          }),
        lastName: Yup.string()
          .required("Last Name is required")
          .min(2, "Last Name must be at least 2 characters")
          .max(50, "Last Name must not exceed 50 characters")
          .test("name-length", "Name length must be between 1 and 50 characters", function (value) {
            if (!hotelValidation?.CharLimit) return true;
            return value && value.length >= (hotelValidation?.PaxNameMinLength || 0) &&
              value.length <= (hotelValidation?.PaxNameMaxLength || 50);
          })
          .test("no-special-chars", "Special characters are not allowed", function (value) {
            if (!hotelValidation?.SpecialCharAllowed) {
              return !value || /^[a-zA-Z\s]+$/.test(value);
            }
            return true;
          })
          .test("no-spaces", "Spaces are not allowed in names", function (value) {
            if (!hotelValidation?.SpaceAllowed) {
              return !value || !value.includes(' ');
            }
            return true;
          })
          .test("no-numbers", "Numbers are not allowed in names", function (value) {
            return !value || !/\d/.test(value);
          }),
        age: Yup.number()
          .required("Age is required")
          .min(0, "Age cannot be negative")
          .max(12, "Child age must be 12 or below")
          .test("is-child", "Child age must be between 0 and 12 years", function (value) {
            return value >= 0 && value <= 12;
          }),
      })
    ),
  });

  const initialValues = {
    guests: Array.from({ length: parseInt(bookingData.adults, 10) }, (_, i) => ({
      title: "Mr.",
      firstName: "",
      middleName: "",
      lastName: "",
      age: "",
      phoneNo: "",
      email: "",
      leadPassenger: i === 0, // Only first adult is lead passenger
      // PAN and Passport fields (only for lead passenger)
      panNumber: "",
      passportNumber: "",
      passportIssueDate: "",
      passportExpiryDate: "",
      // GST fields for corporate booking
      gstNumber: "",
      gstCompanyName: "",
      gstCompanyAddress: "",
      gstCompanyContactNumber: "",
      gstCompanyEmail: "",
    })),
    children: Array.from(
      { length: parseInt(bookingData.children, 10) },
      () => ({
        title: "Mr.",
        firstName: "",
        middleName: "",
        lastName: "",
        age: "",
        // Children will inherit PAN, phone, and email from lead passenger in payload
      })
    ),
  };

  const handleSubmit = async (values) => {
    const bookingPayload = {
      BookingCode: bookingCode,
      GuestNationality: "IN",
      NetAmount: netAmount, // Use the stored NetAmount
      HotelRoomsDetails: [
        {
          HotelPassenger: [
            ...values.guests.map((guest, i) => ({
              Title: guest.title,
              FirstName: guest.firstName,
              MiddleName: guest.middleName,
              LastName: guest.lastName,
              Email: guest.email,
              PaxType: 1,
              LeadPassenger: i === 0,
              Age: guest.age,
              PAN: i === 0 ? guest.panNumber || null : null,
              PassportNo: i === 0 ? guest.passportNumber || null : null,
              PassportIssueDate: i === 0 ? guest.passportIssueDate || null : null,
              PassportExpDate: i === 0 ? guest.passportExpiryDate || null : null,
              Phoneno: guest.phoneNo,
              PaxId: 0,
              GSTCompanyAddress: i === 0 ? guest.gstCompanyAddress || null : null,
              GSTCompanyContactNumber: i === 0 ? guest.gstCompanyContactNumber || null : null,
              GSTCompanyName: i === 0 ? guest.gstCompanyName || null : null,
              GSTNumber: i === 0 ? guest.gstNumber || null : null,
              GSTCompanyEmail: i === 0 ? guest.gstCompanyEmail || null : null,
            })),
            ...values.children.map((child) => ({
              Title: child.title,
              FirstName: child.firstName,
              MiddleName: child.middleName,
              LastName: child.lastName,
              Email: values.guests[0].email,
              PaxType: 2,
              Age: child.age,
              PassportNo: null,
              PassportIssueDate: null,
              PassportExpDate: null,
              Phoneno: values.guests[0].phoneNo,
              PaxId: 0,
              PAN: values.guests[0].panNumber || null,
              GSTCompanyAddress: null,
              GSTCompanyContactNumber: null,
              GSTCompanyName: null,
              GSTNumber: null,
              GSTCompanyEmail: null,
            })),
          ],
        },
      ],
    };

    try {
      // First API call to book the hotel
      const response = await fetch(
        "https://testapi.ipaisa.co.in/myapp/hotels/book",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${sessionStorage.getItem("jwtToken")}`,
          },
          body: JSON.stringify(bookingPayload),
        }
      );

      // Get the outer JSON response
      const result = await response.json();

      // Handle HTTP-level errors (e.g., 401, 500)
      if (!response.ok) {
        alert(`Booking Failed: ${result.message || "An unknown server error occurred."}`);
        return;
      }

      // Check if bookingResponse is a valid string, then parse it
      if (result.bookingResponse && typeof result.bookingResponse === 'string') {
        const bookingDetails = JSON.parse(result.bookingResponse);
        const bookResult = bookingDetails.BookResult;

        // Check for business-level errors (ResponseStatus 2 indicates an error)
        if (bookResult && bookResult.ResponseStatus === 2 && bookResult.Error) {
          alert(`Booking Failed: ${bookResult.Error.ErrorMessage}`);
        }
        // Check for a successful booking (BookingId is present and greater than 0)
        else if (bookResult && bookResult.BookingId > 0) {
          alert("Booking Successful!");
          const bookingId = bookResult.BookingId;

          // Second API call to get booking details
          const bookingDetailsResponse = await fetch(
            "https://testapi.ipaisa.co.in/myapp/hotels/hotelbookingdetails",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${sessionStorage.getItem("jwtToken")}`,
              },
              body: JSON.stringify({ bookingId }),
            }
          );

          const bookingDetailsResult = await bookingDetailsResponse.json();

          if (bookingDetailsResponse.ok) {
            console.log("Booking Details:", bookingDetailsResult);
            // You can optionally navigate the user or show a success page here
          } else {
            alert(
              `Successfully booked, but failed to fetch details: ${bookingDetailsResult.message}`
            );
          }
        } else {
          // Handle other unexpected scenarios in the supplier response
          alert("Booking failed due to an unexpected response from the supplier.");
        }
      } else {
        // Handle cases where the top-level response format is incorrect
        alert(`Booking Failed: Invalid response format from the server.`);
      }
    } catch (error) {
      console.error("An error occurred during the booking process:", error);
      alert("An error occurred while booking. Please try again later.");
    }
  };


  return (
    <Box
      sx={{ padding: "20px", backgroundColor: "#f9f9f9", minHeight: "100vh" }}
    >
      {/* Rooms Section */}
      <Typography
        variant="h5"
        sx={{ fontWeight: "bold", color: "#1976d2", marginBottom: 2 }}
      >
        Rooms
      </Typography>
      <Grid container spacing={3}>
        {hotelData.Rooms.map((room, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card sx={{ boxShadow: 4, borderRadius: 2, overflow: "hidden" }}>
              {room.ImageUrl && (
                <CardMedia
                  component="img"
                  height="180"
                  image={room.ImageUrl}
                  alt={room.Name}
                />
              )}
              <CardContent>
                <Typography
                  variant="h6"
                  gutterBottom
                  sx={{ fontWeight: "bold", color: "#2e7d32" }}
                >
                  {room.Name.join(", ")}
                </Typography>

                <Typography variant="body2">
                  <strong>Inclusion:</strong> {room.Inclusion}
                </Typography>
                <Typography variant="body2">
                  <strong>Total Fare:</strong> {room.TotalFare.toFixed(2)}{" "}
                  {hotelData.Currency}
                </Typography>
                <Typography variant="body2">
                  <strong>Net Amount:</strong> {room.NetAmount.toFixed(2)}
                </Typography>
                <Typography variant="body2">
                  <strong>Refundable:</strong>{" "}
                  {room.IsRefundable ? "Yes" : "No"}
                </Typography>
                <Typography variant="body2">
                  <strong>Meal Type:</strong> {room.MealType}
                </Typography>

                <IconButton
                  onClick={() => handleExpandClick(index)}
                  sx={{ marginTop: 1 }}
                  aria-expanded={expandedRoom === index}
                >
                  <ExpandMoreIcon />
                </IconButton>
                <Collapse
                  in={expandedRoom === index}
                  timeout="auto"
                  unmountOnExit
                >
                  <Divider sx={{ marginY: 2 }} />
                  {/* Room Promotions */}
                  {room.RoomPromotion && room.RoomPromotion.length > 0 && (
                    <Box sx={{ marginBottom: 2 }}>
                      <Typography
                        variant="subtitle1"
                        sx={{ fontWeight: "bold", color: "#d32f2f" }}
                      >
                        Promotions:
                      </Typography>
                      <List dense>
                        {room.RoomPromotion.map((promo, i) => (
                          <ListItem key={i} sx={{ paddingY: 0.5 }}>
                            - {promo}
                          </ListItem>
                        ))}
                      </List>
                    </Box>
                  )}
                  <Divider sx={{ marginY: 2 }} />
                  {/* Amenities */}
                  {room.Amenities && room.Amenities.length > 0 && (
                    <>
                      <Typography
                        variant="subtitle1"
                        sx={{ fontWeight: "bold", color: "#0288d1" }}
                      >
                        Amenities:
                      </Typography>
                      <List dense>
                        {room.Amenities.slice(0, 5).map((amenity, i) => (
                          <ListItem key={i} sx={{ paddingY: 0.5 }}>
                            - {amenity}
                          </ListItem>
                        ))}
                      </List>
                    </>
                  )}
                  {/* Cancellation Policies */}
                  {room.CancelPolicies && room.CancelPolicies.length > 0 && (
                    <Box sx={{ marginTop: 2 }}>
                      <Divider sx={{ marginY: 2 }} />
                      <Typography
                        variant="subtitle1"
                        sx={{ fontWeight: "bold", color: "#e65100" }}
                      >
                        Cancellation Policies:
                      </Typography>
                      {room.CancelPolicies.map((policy, i) => (
                        <Typography key={i} variant="body2">
                          From <strong>{policy.FromDate}</strong>, Charge:{" "}
                          <strong>
                            {policy.CancellationCharge.toFixed(2)}%
                          </strong>
                        </Typography>
                      ))}
                    </Box>
                  )}
                </Collapse>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Divider sx={{ marginY: 3 }} />

      {/* Booking Form */}
      <Typography
        variant="h5"
        sx={{ fontWeight: "bold", color: "#1976d2", marginBottom: 2 }}
      >
        Book a Room
      </Typography>
      <Formik
        innerRef={formikRef}
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, errors, touched, setFieldValue }) => {
          return (
            <Form>
              {/* Adults Form */}
              <Typography
                variant="h6"
                sx={{ fontWeight: "bold", marginBottom: 2 }}
              >
                Adults
              </Typography>
              <FieldArray name="guests">
                {() => (
                  <>
                    {values.guests.map((_, index) => (
                      <Grid container spacing={2} key={index}>
                        <Grid item xs={12} sm={6}>
                          <Field
                            as={TextField}
                            name={`guests[${index}].title`}
                            label="Title"
                            select
                            fullWidth
                            error={
                              touched.guests?.[index]?.title &&
                              !!errors.guests?.[index]?.title
                            }
                            helperText={
                              touched.guests?.[index]?.title &&
                              errors.guests?.[index]?.title
                            }
                          >
                            <MenuItem value="Mr.">MR</MenuItem>
                            <MenuItem value="Mrs.">MRS</MenuItem>
                            <MenuItem value="Ms.">MS</MenuItem>
                          </Field>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <Field
                            as={TextField}
                            name={`guests[${index}].firstName`}
                            label="First Name"
                            fullWidth
                            error={
                              touched.guests?.[index]?.firstName &&
                              !!errors.guests?.[index]?.firstName
                            }
                            helperText={
                              touched.guests?.[index]?.firstName &&
                              errors.guests?.[index]?.firstName
                            }
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <Field
                            as={TextField}
                            name={`guests[${index}].middleName`}
                            label="Middle Name"
                            fullWidth
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <Field
                            as={TextField}
                            name={`guests[${index}].lastName`}
                            label="Last Name"
                            fullWidth
                            error={
                              touched.guests?.[index]?.lastName &&
                              !!errors.guests?.[index]?.lastName
                            }
                            helperText={
                              touched.guests?.[index]?.lastName &&
                              errors.guests?.[index]?.lastName
                            }
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <Field
                            as={TextField}
                            name={`guests[${index}].age`}
                            label="Age"
                            type="number"
                            fullWidth
                            error={
                              touched.guests?.[index]?.age &&
                              !!errors.guests?.[index]?.age
                            }
                            helperText={
                              touched.guests?.[index]?.age &&
                              errors.guests?.[index]?.age
                            }
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <Field
                            as={TextField}
                            name={`guests[${index}].phoneNo`}
                            label="Phone Number"
                            fullWidth
                            error={
                              touched.guests?.[index]?.phoneNo &&
                              !!errors.guests?.[index]?.phoneNo
                            }
                            helperText={
                              touched.guests?.[index]?.phoneNo &&
                              errors.guests?.[index]?.phoneNo
                            }
                          />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                          <Field
                            as={TextField}
                            name={`guests[${index}].email`}
                            label="Email"
                            fullWidth
                            error={
                              touched.guests?.[index]?.email &&
                              !!errors.guests?.[index]?.email
                            }
                            helperText={
                              touched.guests?.[index]?.email &&
                              errors.guests?.[index]?.email
                            }
                          />
                        </Grid>
                        {/* Lead Passenger logic for adults */}
                        {index === 0 ? (
                          <Grid item xs={12} sm={6}>
                            <Field
                              as={TextField}
                              name={`guests[${index}].leadPassenger`}
                              label="Lead Passenger"
                              value="Yes"
                              fullWidth
                              InputProps={{ readOnly: true }}
                              helperText="First adult is always the lead passenger."
                            />
                          </Grid>
                        ) : null}

                        {/* PAN Number - Only for lead passenger */}
                        {index === 0 && hotelValidation?.PanMandatory && (
                          <Grid item xs={12} sm={6}>
                            <Field
                              as={TextField}
                              name={`guests[${index}].panNumber`}
                              label="PAN Number"
                              fullWidth
                              error={
                                touched.guests?.[index]?.panNumber &&
                                !!errors.guests?.[index]?.panNumber
                              }
                              helperText={
                                touched.guests?.[index]?.panNumber &&
                                errors.guests?.[index]?.panNumber
                              }
                            />
                          </Grid>
                        )}

                        {/* Passport Fields - Only for lead passenger */}
                        {index === 0 && hotelValidation?.PassportMandatory && (
                          <>
                            <Grid item xs={12} sm={6}>
                              <Field
                                as={TextField}
                                name={`guests[${index}].passportNumber`}
                                label="Passport Number"
                                fullWidth
                                error={
                                  touched.guests?.[index]?.passportNumber &&
                                  !!errors.guests?.[index]?.passportNumber
                                }
                                helperText={
                                  touched.guests?.[index]?.passportNumber &&
                                  errors.guests?.[index]?.passportNumber
                                }
                              />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Field
                                as={TextField}
                                name={`guests[${index}].passportIssueDate`}
                                label="Passport Issue Date"
                                type="date"
                                fullWidth
                                InputLabelProps={{ shrink: true }}
                                error={
                                  touched.guests?.[index]?.passportIssueDate &&
                                  !!errors.guests?.[index]?.passportIssueDate
                                }
                                helperText={
                                  touched.guests?.[index]?.passportIssueDate &&
                                  errors.guests?.[index]?.passportIssueDate
                                }
                              />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Field
                                as={TextField}
                                name={`guests[${index}].passportExpiryDate`}
                                label="Passport Expiry Date"
                                type="date"
                                fullWidth
                                InputLabelProps={{ shrink: true }}
                                error={
                                  touched.guests?.[index]?.passportExpiryDate &&
                                  !!errors.guests?.[index]?.passportExpiryDate
                                }
                                helperText={
                                  touched.guests?.[index]?.passportExpiryDate &&
                                  errors.guests?.[index]?.passportExpiryDate
                                }
                              />
                            </Grid>
                          </>
                        )}

                        {/* GST Fields - Only for lead passenger and if GST is allowed */}
                        {index === 0 && hotelValidation?.GSTAllowed && (
                          <>
                            <Grid item xs={12}>
                              <Typography variant="h6" sx={{ fontWeight: "bold", marginTop: 2, marginBottom: 1, color: "#1976d2" }}>
                                GST Information (Optional)
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Field
                                as={TextField}
                                name={`guests[${index}].gstNumber`}
                                label="GST Number"
                                fullWidth
                                error={
                                  touched.guests?.[index]?.gstNumber &&
                                  !!errors.guests?.[index]?.gstNumber
                                }
                                helperText={
                                  touched.guests?.[index]?.gstNumber &&
                                  errors.guests?.[index]?.gstNumber
                                }
                              />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Field
                                as={TextField}
                                name={`guests[${index}].gstCompanyName`}
                                label="Company Name"
                                fullWidth
                                error={
                                  touched.guests?.[index]?.gstCompanyName &&
                                  !!errors.guests?.[index]?.gstCompanyName
                                }
                                helperText={
                                  touched.guests?.[index]?.gstCompanyName &&
                                  errors.guests?.[index]?.gstCompanyName
                                }
                              />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Field
                                as={TextField}
                                name={`guests[${index}].gstCompanyAddress`}
                                label="Company Address"
                                fullWidth
                                multiline
                                rows={2}
                                error={
                                  touched.guests?.[index]?.gstCompanyAddress &&
                                  !!errors.guests?.[index]?.gstCompanyAddress
                                }
                                helperText={
                                  touched.guests?.[index]?.gstCompanyAddress &&
                                  errors.guests?.[index]?.gstCompanyAddress
                                }
                              />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Field
                                as={TextField}
                                name={`guests[${index}].gstCompanyContactNumber`}
                                label="Company Contact Number"
                                fullWidth
                                error={
                                  touched.guests?.[index]?.gstCompanyContactNumber &&
                                  !!errors.guests?.[index]?.gstCompanyContactNumber
                                }
                                helperText={
                                  touched.guests?.[index]?.gstCompanyContactNumber &&
                                  errors.guests?.[index]?.gstCompanyContactNumber
                                }
                              />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Field
                                as={TextField}
                                name={`guests[${index}].gstCompanyEmail`}
                                label="Company Email"
                                fullWidth
                                error={
                                  touched.guests?.[index]?.gstCompanyEmail &&
                                  !!errors.guests?.[index]?.gstCompanyEmail
                                }
                                helperText={
                                  touched.guests?.[index]?.gstCompanyEmail &&
                                  errors.guests?.[index]?.gstCompanyEmail
                                }
                              />
                            </Grid>
                          </>
                        )}
                      </Grid>
                    ))}
                  </>
                )}
              </FieldArray>

              {/* Children Form */}
              {parseInt(bookingData.children, 10) > 0 && (
                <>
                  <Typography
                    variant="h6"
                    sx={{ fontWeight: "bold", marginTop: 3, marginBottom: 2 }}
                  >
                    Children
                  </Typography>
                  <FieldArray name="children">
                    {() => (
                      <>
                        {values.children.map((_, index) => (
                          <Grid container spacing={2} key={index}>
                            <Grid item xs={12} sm={6}>
                              <Field
                                as={TextField}
                                name={`children[${index}].title`}
                                label="Title"
                                select
                                fullWidth
                                error={
                                  touched.children?.[index]?.title &&
                                  !!errors.children?.[index]?.title
                                }
                                helperText={
                                  touched.children?.[index]?.title &&
                                  errors.children?.[index]?.title
                                }
                              >
                                <MenuItem value="Mr.">MR</MenuItem>
                                <MenuItem value="Ms.">MS</MenuItem>
                              </Field>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Field
                                as={TextField}
                                name={`children[${index}].firstName`}
                                label="First Name"
                                fullWidth
                                error={
                                  touched.children?.[index]?.firstName &&
                                  !!errors.children?.[index]?.firstName
                                }
                                helperText={
                                  touched.children?.[index]?.firstName &&
                                  errors.children?.[index]?.firstName
                                }
                              />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Field
                                as={TextField}
                                name={`children[${index}].middleName`}
                                label="Middle Name"
                                fullWidth
                              />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Field
                                as={TextField}
                                name={`children[${index}].lastName`}
                                label="Last Name"
                                fullWidth
                                error={
                                  touched.children?.[index]?.lastName &&
                                  !!errors.children?.[index]?.lastName
                                }
                                helperText={
                                  touched.children?.[index]?.lastName &&
                                  errors.children?.[index]?.lastName
                                }
                              />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Field
                                as={TextField}
                                name={`children[${index}].age`}
                                label="Age"
                                type="number"
                                fullWidth
                                error={
                                  touched.children?.[index]?.age &&
                                  !!errors.children?.[index]?.age
                                }
                                helperText={
                                  touched.children?.[index]?.age &&
                                  errors.children?.[index]?.age
                                }
                              />
                            </Grid>
                          </Grid>
                        ))}
                      </>
                    )}
                  </FieldArray>
                </>
              )}

              <Button
                type="submit"
                variant="contained"
                color="primary"
                sx={{ marginTop: 3 }}
              >
                Submit Booking
              </Button>
            </Form>
          );
        }}
      </Formik>
    </Box>
  );
};

export default BookingValidation;
