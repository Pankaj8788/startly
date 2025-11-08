import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  IconButton,
  Container,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { PartnerArrowIcon } from "../../../res/NewWebIcons";

const SubAdminList = () => {
  const [subAdminList, setSubAdminList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedSubAdminId, setSelectedSubAdminId] = useState(null);

  const fetchSubAdminList = async () => {
    const token = sessionStorage.getItem("jwtToken");
    try {
      const response = await axios.get(
        "https://testapi.ipaisa.co.in/myapp/auth/subadminlist",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data?.message === "success") {
        setSubAdminList(response.data.list);
      } else {
        toast.error("Failed to fetch sub-admin list");
      }
    } catch (error) {
      console.error("Error fetching sub-admin list:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (subAdminId) => {
    setSelectedSubAdminId(subAdminId);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      const token = sessionStorage.getItem("jwtToken");
      await axios.delete(
        `https://testapi.ipaisa.co.in/myapp/admin/deletePartner/${selectedSubAdminId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Update the list after successful deletion
      setSubAdminList((prevList) =>
        prevList.filter((admin) => admin.userid !== selectedSubAdminId)
      );
      fetchSubAdminList();
      toast.success("User deleted successfully");
    } catch (error) {
      console.error("Error deleting user:", error);
      toast.error("Error deleting user. Please try again later.");
    } finally {
      setDeleteModalOpen(false);
      setSelectedSubAdminId(null);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteModalOpen(false);
    setSelectedSubAdminId(null);
  };

  useEffect(() => {
    fetchSubAdminList();
  }, []);

  return (
    <Box style={{ padding: "2rem", marginTop: "calc(3% + 56px)" }}>
      <ToastContainer />
      <Grid>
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
            style={{ fontFamily: "sans-serif", fontSize: "13px" }}
          >
            Sub Admin
          </Typography>
          <PartnerArrowIcon />
          <Typography
            color="textSecondary"
            style={{ fontFamily: "sans-serif", fontSize: "13px" }}
          >
            Sub Admin List
          </Typography>
        </Grid>
        <Grid
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "1%",
          }}
        >
          <Grid>
            <Typography
              style={{
                fontWeight: "bold",
                fontFamily: "sans-serif",
                fontSize: "20px",
                color: "#343C6A",
              }}
            >
              Sub Admin List
            </Typography>
          </Grid>
        </Grid>
      </Grid>

      <Grid item xs={12} sx={{ marginTop: "2%" }}>
        <TableContainer
          component={Paper}
          sx={{ borderRadius: "12px 12px 0px 0px" }}
        >
          <Table>
            <TableHead sx={{ backgroundColor: "#027BFE" }}>
              <TableRow>
                <TableCell sx={{ color: "white" }}>Sr. No.</TableCell>
                <TableCell sx={{ color: "white" }}>User ID</TableCell>
                <TableCell sx={{ color: "white" }}>Name</TableCell>
                <TableCell sx={{ color: "white" }}>Email</TableCell>
                <TableCell sx={{ color: "white" }}>Mobile Number</TableCell>
                <TableCell sx={{ color: "white" }}>Created At</TableCell>
                <TableCell sx={{ color: "white" }}>Wallet Balance</TableCell>
                <TableCell sx={{ color: "white" }}>Delete</TableCell>
              </TableRow>
            </TableHead>
            {loading ? (
              <TableBody>
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    <Typography variant="h6">Loading...</Typography>
                  </TableCell>
                </TableRow>
              </TableBody>
            ) : subAdminList.length === 0 ? (
              <TableBody>
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    <Typography variant="h6">Sub Admin Not Available</Typography>
                  </TableCell>
                </TableRow>
              </TableBody>
            ) : (
              <TableBody>
                {subAdminList.map((subAdmin, index) => (
                  <TableRow key={subAdmin.userid}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{subAdmin.userid}</TableCell>
                    <TableCell>
                      {`${subAdmin.firstName} ${subAdmin.middleName} ${subAdmin.lastName}`}
                    </TableCell>
                    <TableCell>{subAdmin.email}</TableCell>
                    <TableCell>{subAdmin.mobileNumber}</TableCell>
                    <TableCell>
                      {new Date(subAdmin.createdAt).toLocaleDateString()}{" "}
                      {new Date(subAdmin.createdAt).toLocaleTimeString()}
                    </TableCell>
                    <TableCell>{subAdmin.walletBalance}</TableCell>
                    <TableCell>
                      <IconButton
                        color="error"
                        onClick={() => handleDeleteClick(subAdmin.userid)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            )}
          </Table>
        </TableContainer>
      </Grid>

      {/* Delete Confirmation Modal */}
      <Dialog
        open={deleteModalOpen}
        onClose={handleDeleteCancel}
        aria-labelledby="delete-dialog-title"
      >
        <DialogTitle id="delete-dialog-title">Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this Sub Admin?</Typography>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={handleDeleteCancel}
            sx={{
              border: "1.5px solid #FF0000",
              color: "#FF0000",
              textTransform: "none",
              height: "46px",
              fontSize: "18px",
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleDeleteConfirm}
            sx={{
              color: "white",
              backgroundColor: "#027BFE",
              textTransform: "none",
              height: "46px",
              fontSize: "18px",
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SubAdminList;
