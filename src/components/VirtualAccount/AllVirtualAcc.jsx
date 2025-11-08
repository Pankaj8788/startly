import { makeStyles } from "@material-ui/styles";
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
  TablePagination,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import { styled } from "@mui/material/styles";

// Custom styled IOSSwitch component
const MaterialUISwitch = styled((props) => (
  <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
))(({ theme }) => ({
  width: 42,
  height: 26,
  padding: 0,
  "& .MuiSwitch-switchBase": {
    padding: 0,
    margin: 2,
    transitionDuration: "300ms",
    "&.Mui-checked": {
      transform: "translateX(16px)",
      color: "#fff",
      "& + .MuiSwitch-track": {
        backgroundColor: "#65C466",
        opacity: 1,
        border: 0,
      },
      "&.Mui-disabled + .MuiSwitch-track": {
        opacity: 0.5,
      },
    },
  },
  "& .MuiSwitch-thumb": {
    boxSizing: "border-box",
    width: 22,
    height: 22,
  },
  "& .MuiSwitch-track": {
    borderRadius: 13,
    backgroundColor: "#B8AE96",
    opacity: 1,
    transition: theme.transitions.create(["background-color"], {
      duration: 500,
    }),
  },
}));
const useStyles = makeStyles((theme) => ({
  evenRow: {
    backgroundColor: "#D0EFFF",
  },
  oddRow: {
    backgroundColor: "#FFFFFF",
  },
}));

const AllVirtualAcc = () => {
  const [totalPages, setTotalPages] = useState();
  const [currentPage, setCurrentPage] = useState(0); // Current page
  const [accountList, setAccList] = useState([]);
  const [totalRecords, setTotalRecords] = useState(0);

  const [search, setSearch] = useState(null);
  const classes = useStyles();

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
        // "https://testapi.ipaisa.co.in/myapp/virtual/changeaccountstatus",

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
      } else {
        // toast.success("Status of Account is Changed Successfully!!!");
        Swal.fire({
          title: "Success",
          text: `Status of Account is Changed to ${response.data.data.virtual_account.is_active ? "Actived" : "Deactivated"} Successfully!!!`,
          icon: "success",
        });
      }
      //   console.log(response);
    } catch (e) {}
  };

  // Function to handle change in the search field
  const handleSearchChange = (event) => {
    setSearch(event.target.value); // Update the state with the new value
    fetchAccList(currentPage, event.target.value);
  };

  const fetchAccList = async (current, search) => {
    const jwtToken = sessionStorage.getItem("jwtToken");
    try {
      const response = await axios.get(
        // "https://testapi.ipaisa.co.in/myapp/virtual/fetchallaccounts",

        "https://testapi.ipaisa.co.in/myapp/virtual/fetchallaccounts",
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
            current: current,
            query: search,
          },
        }
      );

      if (response.status !== 200) {
        // toast.error("Error with " + response.status);
        Swal.fire({
          title: "Something Went Wrong..!!",
          text: "With Status Code" + response.status,
          icon: "error",
        });
        return;
      }

      setTotalPages(response.data.totalPages);
      var list = response.data.content;
      //   console.log(list);
      setAccList(list);
      setTotalRecords(response.data.totalElements);
      setTotalPages(response.data.totalPages);
      //   console.log(response);
    } catch (e) {}
  };

  useEffect(() => {
    fetchAccList(currentPage, search);
  }, []);

  return (
    <>
      <Box style={{ padding: "2rem", marginTop: "calc(3% + 56px)" }}>
        <Typography
          sx={{ fontSize: "22px", fontWeight: "bold", marginBottom: "1%" }}
        >
          This is All Queen QR List...
        </Typography>
        <TextField
          sx={{ marginBottom: "1%", minWidth: "30%" }}
          label="Search"
          value={search} // Bind state value to the input field
          onChange={handleSearchChange} // Call handleSearchChange on input change
        />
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
                  UserID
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
                  Mobile No
                </TableCell>
                <TableCell
                  style={{
                    fontWeight: "bold",
                    color: "white",
                  }}
                  align="center"
                >
                  Virtual UPI Handle / ID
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
                      <TableCell align="center">{item.user.userid}</TableCell>
                      <TableCell align="center">{item.label}</TableCell>
                      <TableCell align="center">
                        {item.user.mobileNumber}
                      </TableCell>
                      <TableCell align="center">
                        {item.virtual_upi_handle}
                      </TableCell>
                      <TableCell
                        align="center"
                        // sx={{ width: "100px", height: "200px" }}
                      >
                        <MaterialUISwitch
                          checked={item?.is_active}
                          onChange={() => handleToggle(item.id, item.is_active)}
                        />
                      </TableCell>
                    </TableRow>
                  );
                })
              ) : (
                <TableRow>
                  <TableCell colSpan={12} align="center">
                    No Data Available
                  </TableCell>
                </TableRow>
              )}
              {/* <TableRow>
                <TableCell colSpan={10} align="center">
                  <span>
                    Showing Transactions From {pageFrom} To {pageTo}
                  </span> 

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
              </TableRow> */}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          showFirstButton
          showLastButton
          component="div"
          rowsPerPageOptions={-1}
          count={totalRecords} // Ensure correct total count
          rowsPerPage={25}
          page={currentPage}
          onPageChange={(event, newPage) => {
            setCurrentPage(newPage);
            fetchAccList(newPage, search);
          }}
        />
      </Box>
    </>
  );
};

export default AllVirtualAcc;
