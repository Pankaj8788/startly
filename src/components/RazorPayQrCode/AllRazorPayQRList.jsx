import { makeStyles, styled } from "@material-ui/styles";
import {
  Box,
  Button,
  Container,
  Paper,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

const useStyles = makeStyles((theme) => ({
  evenRow: {
    backgroundColor: "#D0EFFF",
  },
  oddRow: {
    backgroundColor: "#FFFFFF",
  },
}));

const AllRazorPayQRList = () => {
  const [checkedStatus, setCheckedStatus] = useState(false);
  const [totalPages, setTotalPages] = useState();
  const [currentPage, setCurrentPage] = useState(1); // Current page
  const [accountList, setAccList] = useState([]);
  const classes = useStyles();

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    fetchAccList(newPage);
  };

  // Handle toggle change for a specific item
  const handleToggle = async (id, status) => {
    // const newStatus = !status;
    setAccList((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, is_active: !status } : item
      )
    );

    try {
      const jwtToken = sessionStorage.getItem("jwtToken");

      const response = await axios.post(
        "https://testapi.ipaisa.co.in/myapp/virtual/changeaccountstatus",
        {
          id: id,
          status: !status,
        },
        {
          headers: { Authorization: `Bearer ${jwtToken}` },
        }
      );

      console.log(response.data);
      if (response.status !== 200) {
        // toast.error("Error with " + response.status);
        Swal.fire({
          title: "Something Went Wrong..!!",
          text: "With Status Code" + response.status,
          icon: "error",
        });
        fetchAccList(1);
      } else {
        // toast.success("Status of Account is Changed Successfully!!!");
        Swal.fire({
          title: "Success",
          text: `Status of Account is Changed to ${response.data.data.virtual_account.is_active ? "Actived" : "Deactivated"} Successfully!!!`,
          icon: "success",
        });
        fetchAccList(1);
      }
      fetchAccList(1);
      //   console.log(response);
    } catch (e) {}
  };

  const convertToDate = (timestamp) => {
    // Convert to milliseconds and create a Date object
    const date = new Date(timestamp * 1000);

    // Format the date as needed
    const formattedDate = date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      // hour: "2-digit",
      // minute: "2-digit",
      // second: "2-digit",
    });

    return formattedDate;
  };

  const fetchAccList = async (current) => {
    const jwtToken = sessionStorage.getItem("jwtToken");
    const params = {
      skip: 0,
    };
    try {
      const response = await axios.get(
        // "https://testapi.ipaisa.co.in/myapp/virtual/fetchallaccounts",

        "https://testapi.ipaisa.co.in/myapp/razorqr/allqr",
        {
          headers: { Authorization: `Bearer ${jwtToken}`, current: current },
          params: params,
        }
      );

      if (response.status !== 200) {
        // toast.error("Error with " + response.status);
        Swal.fire({
          title: "Something Went Wrong..!!",
          text: "With Status Code" + response.status,
          icon: "error",
        });
      }

      var list = response.data;
      setAccList(list);
      //   console.log(response);
    } catch (e) {}
  };

  useEffect(() => {
    fetchAccList(currentPage);
  }, []);

  return (
    <>
      <Box style={{ padding: "2rem", marginTop: "calc(3% + 56px)" }}>
        <Typography
          sx={{ fontSize: "22px", fontWeight: "bold", marginBottom: "1%" }}
        >
          This is All King QR List...
        </Typography>
        <TableContainer
          component={Paper}
          sx={{ boxShadow: "none", borderRadius: "12px 12px 0px 0px" }}
        >
          <Table>
            <TableHead
              style={{
                backgroundColor: "#027BFE",
                color: "white",
              }}
            >
              <TableRow>
                <TableCell
                  style={{
                    fontWeight: "bold",
                    color: "white",
                  }}
                  align="center"
                >
                  Sr no
                </TableCell>
                <TableCell
                  style={{
                    fontWeight: "bold",
                    color: "white",
                  }}
                  align="center"
                >
                  Label / Name
                </TableCell>
                <TableCell
                  style={{
                    fontWeight: "bold",
                    color: "white",
                  }}
                  align="center"
                >
                  Description
                </TableCell>
                <TableCell
                  style={{
                    fontWeight: "bold",
                    color: "white",
                  }}
                  align="center"
                >
                  QR Created Date
                </TableCell>

                <TableCell
                  style={{
                    fontWeight: "bold",
                    color: "white",
                  }}
                  align="center"
                >
                  Total Ammount
                </TableCell>
                <TableCell
                  style={{
                    fontWeight: "bold",
                    color: "white",
                  }}
                  align="center"
                >
                  Status
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {accountList && accountList.length > 0 ? (
                accountList?.map((item, i) => {
                  return (
                    <TableRow
                      key={item.id} // Use unique key based on the transaction ID
                      className={`${classes.tableRow} ${i % 2 === 0 ? classes.oddRow : classes.evenRow}`}
                    >
                      <TableCell align="center">{i + 1}</TableCell>{" "}
                      {/* Serial Number */}
                      <TableCell align="center">{item.name}</TableCell>
                      <TableCell align="center">{item.description}</TableCell>
                      <TableCell align="center">
                        {convertToDate(item.created_at)}
                      </TableCell>
                      <TableCell align="center">
                        {item.payments_amount_received / 100}
                      </TableCell>
                      <TableCell
                        align="center"
                        // sx={{ width: "100px", height: "200px" }}
                      >
                        <Switch
                          sx={{
                            "& .MuiSwitch-switchBase.Mui-checked": {
                              color: "green",
                            },
                            "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track":
                              {
                                backgroundColor: "green",
                              },
                            "& .MuiSwitch-switchBase": {
                              color: "red",
                            },
                            "& .MuiSwitch-switchBase + .MuiSwitch-track": {
                              backgroundColor: "red",
                            },
                          }}
                          checked={item?.status}
                          onChange={() => handleToggle(item.id, item.is_active)}
                        />
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={12} align="center">
                    List Not Available
                  </TableCell>
                </TableRow>
              )}
              <TableRow>
                <TableCell colSpan={10} align="center">
                  {/* <span>
                    Showing Transactions From {pageFrom} To {pageTo}
                  </span> */}

                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage <= 1}
                  >
                    Back
                  </Button>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage >= totalPages}
                    sx={{ marginLeft: 1 }}
                  >
                    Next
                  </Button>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </>
  );
};

export default AllRazorPayQRList;
