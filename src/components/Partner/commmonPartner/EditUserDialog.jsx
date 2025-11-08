import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
  Box,
} from "@mui/material";
import { updateUser } from "./api";
import { toast } from "react-toastify";

const EditUserDialog = ({ open, handleClose, user, handleSave, onEditComplete }) => {
  console.log(user);
  const [userData, setUserData] = useState({
    userid: "",
    firstName: "",
    middleName: "",
    lastName: "",
    bussinessName: "",
    email: "",
    mobileNumber: "",
    address: {
      address: "",
      city: "",
      state: "",
      country: "",
      pincode: "",
    },
    dob: "",
    percentage: "",
  });

  useEffect(() => {
    if (user) {
      const updatedUserData = {
        userid: user.userid || "",
        firstName: user.firstName || "",
        middleName: user.middleName || "",
        lastName: user.lastName || "",
        bussinessName: user.bussinessName || "",
        email: user.email || "",
        mobileNumber: user.mobileNumber || "",
        address: {
          address: user.userAddress?.address || "",
          city: user.userAddress?.city || "",
          state: user.userAddress?.state || "",
          country: user.userAddress?.country || "",
          pincode: user.userAddress?.pincode || "",
        },
        dob: user?.dob || "",
        percentage: user?.percentage?.toString() || "",
      };
      console.log("Setting user data:", updatedUserData);
      setUserData(updatedUserData);
    }
  }, [user]);


  const handleCancel = () => {
    handleClose();
    setUserData({
      userid: "",
      firstName: "",
      middleName: "",
      lastName: "",
      bussinessName: "",
      email: "",
      mobileNumber: "",
      address: {
        address: "",
        city: "",
        state: "",
        country: "",
        pincode: "",
      },
      dob: "",
      percentage: "",
    });
  };

  const handleSaveUser = async () => {
    if (!userData.userid || !userData.firstName || !userData.lastName || !userData.bussinessName || !userData.email || !userData.address || !userData.dob) {
      toast.warn("All fields except middle name and mobile number are required.");
      return;
    }

    const emailRegex = /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i;
    if (!emailRegex.test(userData.email)) {
      toast.error("Invalid email format.");
      return;
    }

    try {
      const response = await updateUser(userData);
      const statusCode = response?.statusCodeValue;
      const message = response?.body?.message || "Unexpected response from server.";

      switch (statusCode) {
        case 200:
          toast.success(message, { position: "top-right", autoClose: 3000, theme: "colored" });

          // Ensure the parent component updates properly
          handleSave(userData);

          // Close the modal
          handleClose();

          // Optional: Ensure parent component refreshes data
          if (typeof onEditComplete === "function") {
            onEditComplete();
          }
          break;
        case 404:
          toast.error(message, { position: "top-right", autoClose: 5000, theme: "colored" });
          break;
        case 406:
          toast.warn(message, { position: "top-right", autoClose: 5000, theme: "colored" });
          break;
        case 500:
          toast.error(message, { position: "top-right", autoClose: 5000, theme: "colored" });
          break;
        default:
          toast.info(message);
          break;
      }
    } catch (error) {
      toast.error("Failed to update user!", { position: "top-right", autoClose: 5000, theme: "colored" });
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setUserData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleAddressChange = (event) => {
    const { name, value } = event.target;
    setUserData((prevData) => ({
      ...prevData,
      address: {
        ...prevData.address,
        [name]: value,
      },
    }));
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth="md"
      fullWidth
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: "12px",
          boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
        },
      }}
    >
      <DialogTitle
        sx={{
          background: "linear-gradient(45deg, #027BFE,rgb(158, 79, 249))",
          color: "white",
          textAlign: "center",
          fontSize: "1rem",
          fontWeight: "bold",
          py: 2,
        }}
      >
        Edit User Details
      </DialogTitle>

      <DialogContent
        sx={{
          p: 4,
          maxHeight: "500px",
          overflowY: "auto",
          "&::-webkit-scrollbar": { width: "6px" },
          "&::-webkit-scrollbar-thumb": { background: "#027BFE", borderRadius: "10px" },
        }}
      >
        <Grid container spacing={2} mt={4}>
          <Grid item xs={12} sm={6}>
            <TextField
              label="First Name"
              name="firstName"
              fullWidth
              variant="outlined"
              value={userData.firstName}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Middle Name"
              name="middleName"
              fullWidth
              variant="outlined"
              value={userData.middleName}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Last Name"
              name="lastName"
              fullWidth
              variant="outlined"
              value={userData.lastName}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Business Name"
              name="bussinessName"
              fullWidth
              variant="outlined"
              value={userData.bussinessName}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Email"
              name="email"
              fullWidth
              variant="outlined"
              value={userData.email}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Mobile Number"
              name="mobileNumber"
              fullWidth
              variant="outlined"
              value={userData.mobileNumber}
              InputProps={{ readOnly: true }}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>

          {/* Address Fields */}
          <Grid item xs={12} sm={6}>
            <TextField label="Country" name="country" fullWidth variant="outlined" value={userData.address.country || ""} onChange={handleAddressChange} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label="State" name="state" fullWidth variant="outlined" value={userData.address.state || ""} onChange={handleAddressChange} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label="City" name="city" fullWidth variant="outlined" value={userData.address.city || ""} onChange={handleAddressChange} />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField label="Pincode" name="pincode" fullWidth variant="outlined" value={userData.address.pincode || ""} onChange={handleAddressChange} />
          </Grid>
          <Grid item xs={12}>
            <TextField label="Address" name="address" fullWidth variant="outlined" value={userData.address.address || ""} onChange={handleAddressChange} />
          </Grid>

          <Grid item xs={12} sm={6}>
            <TextField
              label="DOB"
              name="dob"
              fullWidth
              variant="outlined"
              value={userData.dob}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              label="Commission (%)"
              name="percentage"
              fullWidth
              variant="outlined"
              value={userData.percentage}
              onChange={handleChange}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
        </Grid>
      </DialogContent>

      <DialogActions sx={{ p: 2, justifyContent: "center" }}>
        <Button
          onClick={handleCancel}
          variant="contained"
          sx={{
            backgroundColor: "#FF3B30",
            color: "#ffffff",
            "&:hover": { backgroundColor: "#D32F2F" }
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={handleSaveUser}
          variant="contained"
          sx={{
            backgroundColor: "#027BFE",
            color: "#ffffff",
            "&:hover": { backgroundColor: "#0056b3" }
          }}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditUserDialog;
