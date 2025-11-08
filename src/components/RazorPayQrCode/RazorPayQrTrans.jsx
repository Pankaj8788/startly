import {
  Autocomplete,
  Box,
  Button,
  CircularProgress,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  Menu,
  MenuItem,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { makeStyles } from "@mui/styles";
import axios from "axios";
import { useEffect, useRef, useState } from "react";
import dayjs from "dayjs";
import { Download, FilterAlt } from "@mui/icons-material";
import {
  DatePicker,
  DateTimePicker,
  LocalizationProvider,
  MobileDateTimePicker,
} from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { toast } from "react-toastify";
import debounce from "lodash/debounce";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import { useTheme } from "@mui/material/styles";
import * as writeXLSX from "xlsx";
import { LoadingButton } from "@mui/lab";

const useStyles = makeStyles((theme) => ({
  evenRow: {
    backgroundColor: "#D0EFFF",
  },
  oddRow: {
    backgroundColor: "#FFFFFF",
  },
}));

const RazorPayQrTrans = () => {
  const [trnsList, setTranslist] = useState([]);
  const [currentPage, setCurrentPage] = useState(0); // Current page
  const [pageSize, setPageSize] = useState(50);
  const [hasNext, setHasNext] = useState(true);
  const [filterMenuAnchor, setFilterMenuAnchor] = useState(null); // For filter icon menu
  const [current, setCurrent] = useState(1);
  const [accList, setAccList] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [debouncedValue, setDebouncedValue] = useState(inputValue);
  const [openDownloadWindow, setOpenDownloadWindow] = useState(false);
  const [triggerDownload, setTriggerDownload] = useState(false);
  const [loading, setLoading] = useState(false);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));
  const userType = sessionStorage.getItem("uType");
  const [filters, setFilters] = useState({
    startDate: dayjs().startOf("day").format("YYYY-MM-DDTHH:mm"), // Default from night
    endDate: dayjs().format("YYYY-MM-DDTHH:mm"), // Default to today
  }); // Filter states

  // Filter transactions based on selected date
  const filteredTrnsList =
    trnsList && trnsList.length > 0
      ? trnsList.filter((txn) => {
          const txnDate = dayjs(txn.transaction_date); // Assuming transaction_date is in a format parsable by dayjs
          const startDate = filters.startDate ? dayjs(filters.startDate) : null;
          const endDate = filters.endDate ? dayjs(filters.endDate) : null;

          // Filter conditions: If startDate or endDate is not provided, consider it unbounded
          const isAfterStartDate = startDate
            ? txnDate.isAfter(startDate) || txnDate.isSame(startDate, "day")
            : true;
          const isBeforeEndDate = endDate
            ? txnDate.isBefore(endDate) || txnDate.isSame(endDate, "day")
            : true;

          return isAfterStartDate && isBeforeEndDate;
        })
      : [];

  // Use a ref to prevent repeated calls for fetching the next page in the same render cycle
  const isFetchingNextPage = useRef(false);

  var totalAmount = 0;
  const classes = useStyles();
  const navigate = useNavigate();

  const statusColors = {
    received: "#67C529",
    pending: "#E8DC22",
    uncaptured: "#E8DC22",
    "timed out": "#E29D95",
    failure: "#FF0000",
    unsettled: "#E8DC22",
    "partially refunded": "#3D8AC5",
    refunded: "#655AA1",
  };

  const handleSearchInputChange = (event, newValue) => {
    console.log(newValue);
    setInputValue(newValue);
    setFilters((prevFilters) => ({
      ...prevFilters,
      virtualId: newValue.id || "", // Update virtualId in filters
    }));
  };

  const handleClickOpenDownloadWindow = () => {
    setOpenDownloadWindow(true);
  };

  const handleCloseDownloadWindow = () => {
    console.log("close window clicked");
    setOpenDownloadWindow(false);
  };

  // Handle filter menu open/close
  const handleFilterMenuClick = (event) => {
    setFilterMenuAnchor(event.currentTarget);
  };

  const handleFilterMenuClose = () => {
    setFilterMenuAnchor(null);
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    fetchList(newPage);
  };
  // Separate function to handle DatePicker change
  const handleDateChange = (key, newValue) => {
    let dateWithTime = newValue;

    if (newValue && !newValue.hour() && !newValue.minute()) {
      // Set default time to 12:00 AM if only date is selected
      dateWithTime = newValue.set("hour", 0).set("minute", 0);
    }
    setFilters((prevFilters) => ({
      ...prevFilters,
      [key]: dateWithTime ? dayjs(dateWithTime).format("YYYY-MM-DDTHH:mm") : "",
    }));
  };

  // Function to handle filter changes for text inputs
  const handleFilterChange = (event) => {
    const { name, value } = event.target;
    setFilters((prevFilters) => ({ ...prevFilters, [name]: value }));
  };

  // Apply filters and call the fetchList function with page 1
  const applyFilters = () => {
    handleFilterMenuClose();
    if (
      filters.endDate &&
      filters.startDate &&
      dayjs(filters.endDate).isBefore(dayjs(filters.startDate))
    ) {
      // toast.error("End Date cannot be less than Start Date.");
      Swal.fire({
        title: "Something Went Wrong..!!",
        text: "End Date cannot be less than Start Date.",
        icon: "error",
      });
      return;
    } else {
      // setErrorMessage(""); // Clear error if validation passes
      fetchList(0); // Trigger fetch with the current filters
      setCurrentPage(0);
    }
    // console.log("Filters applied:", filters); // Debugging
  };

  const handleDownload = async () => {
    setLoading(true);
    setPageSize(100);
    setTriggerDownload(true);
  };

  const listDownload = async () => {
    // console.log("download clicked");
    // setPageSize(1000);
    // setPageSize(1000);
    await new Promise((resolve) => {
      setPageSize(100); // Update the page size to 1000
      resolve();
    });
    try {
      // Assuming fetchList is asynchronous and returns the data

      const response = await fetchList(0);
      console.log("thisis resp", response);
      const dataList = response;

      if (!dataList || !dataList.length) {
        console.error("No data available to download.");
        handleCloseDownloadWindow();
        Swal.fire({
          title: "Transactions Report",
          text: "There is no Transactions",
          icon: "info",
          timer: 2000,
        });
        setLoading(false);
        return;
      }

      // Format the data for Excel (select necessary fields)
      const formattedData = dataList.map((transaction) => ({
        TransactionID: transaction.id,
        Status: transaction.status,
        CreatedAt: convertToDate(transaction.created_at),
        PaymentMode: transaction.method,
        RRN: transaction.acquirer_data.rrn,
        Currency: transaction.currency,
        Amount: transaction.amount / 100,
        RecieverID: transaction.customer_id,
        RecieverContact: transaction.contact,
        Payer_UPI: transaction.vpa,
        Payer_Account_Type: transaction.upi.payer_account_type,
      }));

      // Create a worksheet from the data
      const worksheet = writeXLSX.utils.json_to_sheet(formattedData);

      // Create a new workbook and add the worksheet
      const workbook = writeXLSX.utils.book_new();
      writeXLSX.utils.book_append_sheet(workbook, worksheet, "Transactions");

      // Create and download the Excel file
      const currentDateTime = dayjs().format("YYYY-MM-DD_HH-mm-ss");
      writeXLSX.writeFile(
        workbook,
        `Razor_UPI_Transactions_Report-${currentDateTime}.xlsx`
      );
      setLoading(false);
      handleCloseDownloadWindow();
      // window.location.reload();
    } catch (error) {
      console.error("Error generating Excel file:", error);
    }
  };

  const fetchList = async (page) => {
    const jwtToken = sessionStorage.getItem("jwtToken");
    // console.log(filteredTransactions + " this is filter");

    console.log(filters.startDate, filters.endDate);
    // Prepare the params based on the filters state
    const params = {
      skip: page,
      from: filters.startDate,
      to: filters.endDate,
      pageSize: pageSize,
    };

    try {
      const response = await axios.get(
        "https://testapi.ipaisa.co.in/myapp/razorqr/mytransaction",
        {
          headers: { Authorization: `Bearer ${jwtToken}` },
          params: params, // Use the dynamic params here
        }
      );
      // console.log(response);
      console.log(response.data);
      const resultsArr = response.data;
      // console.log(resultsArr);
      if (resultsArr.length < 50) {
        setHasNext(true);
      } else {
        setHasNext(false);
      }
      setTranslist(resultsArr);
      // console.log(resultsArr);
      return resultsArr;
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const convertToDate = (timestamp) => {
    // Convert to milliseconds and create a Date object
    const date = new Date(timestamp * 1000);

    // Format the date as needed
    const formattedDate = date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    return formattedDate;
  };

  const onHRClick = () => {
    navigate("/razorhreports");
  };
  // Debounce the handler
  const debouncedHandler = debounce((value) => {
    setDebouncedValue(value);
  }, 300); // Debounce delay of 300ms

  useEffect(() => {
    const uType = sessionStorage.getItem("uType");
    if (uType === "ADMIN" || uType === "SUBADMIN") {
      navigate("/razorhreports");
    }
    if (triggerDownload) {
      listDownload();
    }

    setAccList([]); // Clear the account list on component mount/refresh
    fetchList(currentPage); // Fetch transaction list
    // fetchAccList(1); // Fetch accounts list
    debouncedHandler(inputValue);
    // Cleanup function to cancel the debounce on unmount or input change
    return () => {
      debouncedHandler.cancel();
    };
  }, [triggerDownload]);

  return (
    <>
      <Box style={{ padding: "2rem", marginTop: "calc(3% + 56px)" }}>
        <Typography
          sx={{ fontSize: "22px", fontWeight: "bold", marginBottom: "1%" }}
        >
          This is QR Transactions List
        </Typography>
        {/* Filter Button with Icon */}
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <IconButton onClick={handleFilterMenuClick}>
            <FilterAlt />
          </IconButton>
          <Box display="flex" alignItems="center">
            <IconButton onClick={handleClickOpenDownloadWindow}>
              <Typography>Download Report </Typography> <Download />
            </IconButton>
            <Typography
              onClick={onHRClick}
              style={{
                cursor: "pointer",
                textDecoration: "underline",
                marginLeft: 2,
              }}
            >
              Hierarchy-wise Reports
            </Typography>
          </Box>

          <Dialog
            onClick={handleClickOpenDownloadWindow}
            fullScreen={fullScreen}
            open={openDownloadWindow}
            onClose={handleCloseDownloadWindow}
          >
            <DialogTitle id="responsive-dialog-title">
              Download Report
            </DialogTitle>
            <DialogContent>
              <Stack direction="column" spacing={1.5}>
                <DialogContentText>
                  You Can Download Upto 100 Transactions
                </DialogContentText>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DateTimePicker
                    label="Start Date"
                    value={filters.startDate ? dayjs(filters.startDate) : null}
                    onKeyDown={(e) => e.stopPropagation()} // Prevent default focus behavior
                    onChange={(newValue) =>
                      handleDateChange("startDate", newValue)
                    }
                  />
                </LocalizationProvider>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DateTimePicker
                    label="End Date"
                    value={filters.endDate ? dayjs(filters.endDate) : null}
                    onChange={(newValue) => {
                      console.log(newValue);
                      handleDateChange("endDate", newValue);
                    }}
                    onKeyDown={(e) => e.stopPropagation()} // Prevent default focus behavior
                  />
                </LocalizationProvider>
              </Stack>
            </DialogContent>
            {/* <Button autoFocus onClick={handleCloseDownloadWindow}>
                Cancel
                </Button> */}

            <DialogActions>
              <LoadingButton
                autoFocus
                loading={loading}
                onClick={handleDownload}
              >
                <Download /> Download
              </LoadingButton>
            </DialogActions>
          </Dialog>

          {/* Filter Menu */}
          <Menu
            anchorEl={filterMenuAnchor}
            open={Boolean(filterMenuAnchor)}
            onClose={handleFilterMenuClose}
            disableAutoFocus
            disableEnforceFocus
          >
            <MenuItem>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <MobileDateTimePicker
                  label="Start Date"
                  value={filters.startDate ? dayjs(filters.startDate) : null}
                  onKeyDown={(e) => e.stopPropagation()} // Prevent default focus behavior
                  onChange={(newValue) =>
                    handleDateChange("startDate", newValue)
                  }
                />
                {/* <DateTimePicker
                  label="Start Date"
                  value={filters.startDate ? dayjs(filters.startDate) : null}
                  onKeyDown={(e) => e.stopPropagation()} // Prevent default focus behavior
                  onChange={(newValue) =>
                    handleDateChange("startDate", newValue)
                  }
                /> */}
              </LocalizationProvider>
            </MenuItem>

            <MenuItem>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <MobileDateTimePicker
                  label="End Date"
                  value={filters.endDate ? dayjs(filters.endDate) : null}
                  onChange={(newValue) => {
                    console.log(newValue);
                    handleDateChange("endDate", newValue);
                  }}
                  onKeyDown={(e) => e.stopPropagation()} // Prevent default focus behavior
                />
                {/* <MobileDateTimePicker />
                <DateTimePicker
                  label="End Date"
                  value={filters.endDate ? dayjs(filters.endDate) : null}
                  onChange={(newValue) => {
                    console.log(newValue);
                    handleDateChange("endDate", newValue);
                  }}
                  onKeyDown={(e) => e.stopPropagation()} // Prevent default focus behavior
                /> */}
              </LocalizationProvider>
            </MenuItem>

            <MenuItem>
              <Button variant="contained" onClick={applyFilters}>
                Apply Filters
              </Button>
            </MenuItem>
          </Menu>
        </Box>

        {/* Table Container Started...!!! */}
        <TableContainer
          component={Paper}
          style={{ boxShadow: "none", borderRadius: "12px 12px 0px 0px" }}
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
                  Sr. No.
                </TableCell>
                {/* <TableCell style={{ color: 'white' }} align="center">Type</TableCell> */}
                <TableCell
                  style={{
                    fontWeight: "bold",
                    color: "white",
                  }}
                  align="center"
                >
                  Remitter UPI ID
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
                <TableCell
                  style={{
                    fontWeight: "bold",
                    color: "white",
                  }}
                  align="center"
                >
                  Payment Mode
                </TableCell>
                <TableCell
                  style={{
                    fontWeight: "bold",
                    color: "white",
                  }}
                  align="center"
                >
                  Amount
                </TableCell>
                <TableCell
                  style={{
                    fontWeight: "bold",
                    color: "white",
                  }}
                  align="center"
                >
                  Bank Reference Number
                </TableCell>
                <TableCell
                  style={{
                    fontWeight: "bold",
                    color: "white",
                  }}
                  align="center"
                >
                  Transaction Date
                </TableCell>
                {/* <TableCell
                  style={{
                    fontWeight: "bold",
                    color: "white",
                  }}
                  align="center"
                >
                  Full Name
                </TableCell>
                <TableCell
                  style={{
                    fontWeight: "bold",
                    color: "white",
                  }}
                  align="center"
                >
                  Phone No.
                </TableCell> */}
                {/* <TableCell
                  style={{
                    fontWeight: "bold",
                    color: "white",
                  }}
                  align="center"
                >
                  UPI ID/Handle
                </TableCell>
                <TableCell
                  style={{
                    fontWeight: "bold",
                    color: "white",
                  }}
                  align="center"
                >
                  Remmitter Account No.
                </TableCell>
                <TableCell
                  style={{
                    fontWeight: "bold",
                    color: "white",
                  }}
                  align="center"
                >
                  Remmitter IFSC No.
                </TableCell> */}
                <TableCell
                  style={{
                    fontWeight: "bold",
                    color: "white",
                  }}
                  align="center"
                >
                  Reciever Mobile Number
                </TableCell>
                <TableCell
                  style={{
                    fontWeight: "bold",
                    color: "white",
                  }}
                  align="center"
                >
                  Amount Refunded?
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredTrnsList && filteredTrnsList.length > 0 ? (
                filteredTrnsList.map((txn, i) => {
                  if (txn.status === "failure") {
                  } else {
                    totalAmount = totalAmount + txn.amount / 100;
                  }
                  return (
                    <TableRow
                      key={txn.id} // Use unique key based on the transaction ID
                      className={`${classes.tableRow} ${
                        i % 2 === 0 ? classes.oddRow : classes.evenRow
                      }`}
                    >
                      <TableCell>{i + 1}</TableCell> {/* Serial Number */}
                      <TableCell>{txn.vpa}</TableCell> {/* Transaction ID */}
                      <TableCell>
                        <Box display="flex" alignItems="center">
                          {/* Colored dot */}
                          <Box
                            sx={{
                              height: 10,
                              width: 10,
                              borderRadius: "50%",
                              backgroundColor:
                                statusColors[txn.status] || "black", // Default color if status is not found
                              marginRight: 1, // Space between dot and status text
                            }}
                          />
                          {/* <Box
                          sx={{
                            height: 10,
                            width: 10,
                            borderRadius: "50%",
                            backgroundColor:
                              txn.status === "received" ? "green" : "red", // Set color based on status
                            marginRight: 1, // Space between dot and status text
                          }}
                        /> */}
                          {/* Status text */}
                          <Typography>{txn.status}</Typography>
                        </Box>
                      </TableCell>
                      {/* Transaction Status */}
                      <TableCell>{txn.method}</TableCell>
                      {/* Payment Mode */}
                      <TableCell align="center">{txn.amount / 100}</TableCell>
                      {/* {(totalAmount = totalAmount + txn.amount)} */}
                      {/* Transaction Amount */}
                      <TableCell align="center">
                        {txn.acquirer_data.rrn}
                      </TableCell>
                      {/* UTR */}
                      {/* Remitter Name */}
                      <TableCell align="center">
                        {convertToDate(txn.created_at)}
                      </TableCell>
                      {/* {"Transaction Date"} */}
                      {/* Remitter Phone */}
                      {/* <TableCell>{txn.remitter_full_name}</TableCell> */}
                      {/* {"Remitter Name "} */}
                      {/* UPI Handle */}
                      {/* <TableCell>{txn.remitter_phone_number}</TableCell> */}
                      {/* {"Remitter Phone Number "} */}
                      {/* Creation Date */}
                      {/* <TableCell align="center">
                        {txn.remitter_upi_handle}
                      </TableCell> */}
                      {/* {"Remitter UPI "} */}
                      {/* Settlement Date */}
                      {/* <TableCell>{txn.remitter_account_number}</TableCell> */}
                      {/* {"Account Number "} */}
                      {/* Bank Settlement Date */}
                      {/* <TableCell>{txn.vpa}</TableCell> */}
                      {/* {"IFSC "} */}
                      {/* Virtual Account */}
                      <TableCell>{txn.contact}</TableCell>
                      {/* {"Virtual Label "} */}
                      <TableCell>{txn.amount_refunded}</TableCell>
                      {/* {"Virtual UPI "} */}
                    </TableRow>
                  );
                })
              ) : (
                // filteredTrnsList.length === 0 && hasNext ? (
                //   setCurrentPage((prev) => prev + 1)
                // ) :
                <TableRow>
                  <TableCell colSpan={12} align="center">
                    No transactions available
                  </TableCell>
                </TableRow>
              )}

              <TableRow>
                <TableCell colSpan={9} align="center" sx={{ width: "100%" }}>
                  <Typography>Total Amount = Rs. {totalAmount}</Typography>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell colSpan={10} align="center">
                  <Button
                    variant="outlined"
                    onClick={() => handlePageChange(currentPage - pageSize)}
                    disabled={currentPage == 0}
                    size="small"
                    sx={{ marginRight: 1 }}
                  >
                    Back
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={() => handlePageChange(currentPage + pageSize)}
                    disabled={hasNext}
                    size="small"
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

export default RazorPayQrTrans;
