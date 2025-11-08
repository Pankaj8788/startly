import React, { useEffect, useRef, useState } from "react";
import { styled, useTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import CssBaseline from "@mui/material/CssBaseline";
import MuiAppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import List from "@mui/material/List";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import DashboardIcon from "@mui/icons-material/Dashboard";
import GroupIcon from "@mui/icons-material/Group";
import GroupsIcon from "@mui/icons-material/Groups";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import ReportIcon from "@mui/icons-material/Report";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone"; // optional icon
import { formatDistanceToNow } from "date-fns";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  TextField,
  Badge,
  Tooltip,
  Fab,
  Dialog,
  DialogContent,
  DialogActions,
  Button,
  Select,
} from "@mui/material";
import Avatar from "@mui/material/Avatar";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useNavigate } from "react-router-dom"; // Import useNavigate hook
import useMediaQuery from "@mui/material/useMediaQuery";
import DescriptionIcon from "@mui/icons-material/Description";
import PolylineIcon from "@mui/icons-material/Polyline";
import {
  ChangeCircleOutlined,
  CreateNewFolder,
  Delete,
  Download,
  HowToReg,
  NoteAddOutlined,
  QrCode,
  QrCode2,
  AirportShuttle,
  Assignment,
  NotificationsActive,
  Chat,
  AddComment,
  ChatBubbleOutline,
  CheckCircleOutline,
  ErrorOutline,
  Bookmark,
  Approval,
  ListAlt as ListAltIcon,
} from "@mui/icons-material";
import { CreateTicket_Icon, Logout_Icon } from "../../res/icons";
import NoteOutlinedIcon from "@mui/icons-material/NoteOutlined";
import { DialogTitle, Grid, OutlinedInput } from "@material-ui/core";
import iPaisaLogo from "../Assets/login/iPaisaLogo2.png";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import SettingsIcon from "@mui/icons-material/Settings";
import { ReactComponent as ChargeBackIcon } from "../Assets/Dashboard/ChargeBackIcon.svg";
import { ReactComponent as ChargeBackIconBlack } from "../Assets/Dashboard/ChargeBackIconBlack.svg";
import { BmnemonicIcon } from "../../res/NewWebIcons";
import {
  connectNotifyWebSocket,
  disconnectNotifyWebSocket,
  notifyRead,
} from "../../WebSocket/NotificationConfig";
import axios from "axios";
import NotificationSound from "../Assets/NotificationSound/NotificationS1.wav";
import QrCodeScannerIcon from '@mui/icons-material/QrCodeScanner';

const drawerWidth = 250;

const Main = styled("main", { shouldForwardProp: (prop) => prop !== "open" })(
  ({ theme, open }) => ({
    flexGrow: 1,
    padding: theme.spacing(3),
    transition: theme.transitions.create("margin", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    marginLeft: open ? 0 : `-${drawerWidth}px`,
  })
);

const AppBar = styled(MuiAppBar, {
  shouldForwardProp: (prop) => prop !== "open",
})(
  ({
    theme,
    open,
    styles = { backgroundColor: "white", textColor: "black" },
  }) => ({
    backgroundColor: styles.backgroundColor,
    color: styles.textColor,
    boxShadow: "none",
    transition: theme.transitions.create(["margin", "width"], {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    ...(open && {
      width: `calc(100% - ${drawerWidth}px)`,
      marginLeft: drawerWidth,
      transition: theme.transitions.create(["margin", "width"], {
        easing: theme.transitions.easing.easeOut,
        duration: theme.transitions.duration.enteringScreen,
      }),
    }),
  })
);

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(0, 1),
  ...theme.mixins.toolbar,
  justifyContent: "flex-end",
}));

export default function PersistentDrawerLeft() {
  const theme = useTheme();
  const navigate = useNavigate(); // Initialize useNavigate hook
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Dashboard");
  const [expanded, setExpanded] = useState(null); // Tracks the expanded accordion
  const [anchorEl, setAnchorEl] = useState(null); // For avatar menu
  const [anchorEl2, setAnchorEl2] = useState(null); //
  const openMenu = Boolean(anchorEl); // To determine if menu is open
  const openSetting = Boolean(anchorEl2); // To determine if menu is open
  const isMobile = useMediaQuery(theme.breakpoints.down("sm")); // Detect mobile screen
  const userType = sessionStorage.getItem("uType");
  const userId = sessionStorage.getItem("userId");
  const userName = sessionStorage.getItem("username");
  const [selectedItem, setSelectedItem] = useState(null); // Track selected item
  const [uType, setUType] = useState(sessionStorage.getItem("uType") || null);
  const drawerRef = useRef(null);
  const [notificationDrawer, setNotificationDrawer] = useState(null);
  const [allNotifications, setAllNotifications] = useState([]);
  const [notificationCount, setNotificationCount] = useState(0);
  const [openModal, setOpenModal] = useState(false);
  const [withinTime, setWithinTime] = useState(false);
  const [selectedTicketId, setSelectedTicketId] = useState("");
  const [ticketList, setticketList] = useState([]);
  const hasPermission = (key) => sessionStorage.getItem(key) === "true";
  const [isPayoutAccordionOpen, setIsPayoutAccordionOpen] = useState(false); // State for the new accordion

  const checkChatAvailability = () => {
    const now = new Date();
    const start = new Date();
    const end = new Date();

    start.setHours(10, 30, 0); // 10:30 AM
    end.setHours(18, 30, 0); // 6:30 PM

    const isAvailable = now >= start && now <= end;
    setWithinTime(isAvailable);
    setOpenModal(true);
  };

  const handleGoToChat = () => {
    const userId = sessionStorage.getItem("userId");
    let ticketId = selectedTicketId;
    if (!ticketId) {
      const timestamp = new Date()
        .toISOString()
        .replace(/[-T:\.Z]/g, "")
        .slice(0, 14);
      ticketId = `CHATSESSION-${userId}-${timestamp}`;
    }

    navigate(`/ticketdetail/${ticketId}`);
  };

  const toggleDrawer = (state) => {
    const userId = sessionStorage.getItem("userId");
    notifyRead(userId);
    fetchNotifications();
    setNotificationDrawer(state.target);
  };

  const openNotification = Boolean(notificationDrawer);

  const handleNotificationClose = () => {
    setNotificationDrawer(null);
  };

  const fetchNotifications = async () => {
    try {
      const token = sessionStorage.getItem("jwtToken");
      const response = await axios.get(
        "https://testapi.ipaisa.co.in/myapp/notifications/my",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log(response.data?.data || []);
      setAllNotifications(response.data?.data || []);
    } catch (e) {
      console.log(e);
    }
  };
  const handleDeleteNotification = async (notificationId) => {
    const token = sessionStorage.getItem("jwtToken");
    try {
      await axios.put(
        `https://testapi.ipaisa.co.in/myapp/notifications/delete`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          params: {
            id: notificationId,
          },
        }
      );
      fetchNotifications();
    } catch (error) {
      console.error("Error deleting notification:", error);
    }
  };
  const fetchTickets = async () => {
    try {
      const userId = sessionStorage.getItem("userId");

      if (!userId) {
        throw new Error("User ID not found in sessionStorage");
      }

      const response = await axios.get(
        "https://testapisupport.ipaisa.co.in/supportapp/auth/ticket/getbyuser",
        {
          headers: {
            userid: userId,
          },
        }
      );

      setticketList(response.data);
      console.log("Fetched tickets:", response.data);
    } catch (error) {
      console.error("Error fetching tickets:", error.message);
    }
  };
  const cmsReg = sessionStorage.getItem("cmsMerchantApplyStatus");

  // notification Count
  useEffect(() => {
    const unreadCount = allNotifications.filter((notif) => !notif.read).length;
    setNotificationCount(unreadCount);
    console.log(unreadCount);
  }, [allNotifications]);
  // Fetch userType on initial render
  useEffect(() => {
    const storedUType = sessionStorage.getItem("uType");
    setUType(storedUType);
    fetchTickets();
  }, []);

  useEffect(() => {
    // Preload the notification sound
    const notificationSound = new Audio(NotificationSound);

    const notificationReceivedMethod = (newNotification) => {
      // Play sound when new notification arrives
      notificationSound
        .play()
        .catch((e) => console.error("Audio play failed:", e));

      setAllNotifications((prevNotifications) => {
        const alreadyExists = prevNotifications.some(
          (notif) => notif.id === newNotification.id
        );

        if (!alreadyExists) {
          return [newNotification, ...prevNotifications];
        }
        return prevNotifications;
      });
    };

    const userId = sessionStorage.getItem("userId");
    connectNotifyWebSocket(userId, notificationReceivedMethod);

    return () => {
      disconnectNotifyWebSocket();
      // Clean up the audio object
      notificationSound.pause();
      notificationSound.currentTime = 0;
    };
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, []);

  // Handle outside click to close the drawer
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (drawerRef.current && !drawerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  const handleClearNotification = (id) => {
    // Add logic to clear notification with given id
    console.log("Clear notification:", id);
  };

  const handleClearAllNotifications = async () => {
    const token = sessionStorage.getItem("jwtToken");
    try {
      const apiResponse = await axios.get(
        "https://testapi.ipaisa.co.in/myapp/notifications/clearall",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      fetchNotifications();
    } catch (e) {
      console.log("error", e);
    }
  };

  const getStylesForUserType = (userType) => {
    switch (userType) {
      case "ADMIN":
        return { backgroundColor: "#027BFE", textColor: "#FFFFFF" };
      case "CHANNELPARTNER":
        return { backgroundColor: "#092E1F", textColor: "#FFFFFF" };
      case "SUPERDISTRIBUTOR":
        return { backgroundColor: "#8F00FF", textColor: "#FFFFFF" };
      case "MASTERDISTRIBUTOR":
        return { backgroundColor: "#B25AEF", textColor: "#FFFFFF" };
      case "AREADISTRIBUTOR":
        return { backgroundColor: "#FF7B31", textColor: "#FFFFFF" };
      case "RETAILER":
        return { backgroundColor: "#00DDE5", textColor: "#000000" };
      default:
        return { backgroundColor: "#f0f0f0", textColor: "#000000" };
    }
  };

  const { backgroundColor, textColor } = getStylesForUserType(uType);

  const handleItemClick = (itemName) => {
    setSelectedItem(itemName);
    navigate("/dashboard");
    handleDrawerClose(); // Close the drawer

    // Your additional click logic here
  };
  const pdfFiles = {
    CHANNELPARTNER: "AgreementCP.pdf",
    SUPERDISTRIBUTOR: "AgreementSD.pdf",
    MASTERDISTRIBUTOR: "AgreementMD.pdf",
    AREADISTRIBUTOR: "AgreementAD.pdf",
    RETAILER: "AgreementRetailer.pdf",
  };

  const handleDownloadAgreement = () => {
    const pdfUrl = pdfFiles[userType];

    if (pdfUrl) {
      // Create an anchor element and trigger the download
      const link = document.createElement("a");
      link.href = pdfUrl;
      link.download = `${userType}_Agreement.pdf`; // Optional: set a custom filename
      link.click();
    } else {
      console.error("No PDF available for this user type");
    }
  };

  const handleDrawerOpen = () => setOpen(true);
  const handleDrawerClose = () => setOpen(false);

  const handleAccordionChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : null);
    // Close other accordions if you want only one open at a time
    // For the new Payout accordion, we manage its state separately if it's not part of the 'expanded' logic
    if (panel === "payoutAccordion") {
      setIsPayoutAccordionOpen(isExpanded);
    } else {
      // if you want the new accordion to close when others open, add:
      // setIsPayoutAccordionOpen(false);
    }
  };

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget); // Set the menu anchor
  };

  const handleMenuClose = () => {
    setAnchorEl(null); // Close the menu
  };

  const handleSettingsOpen = (event) => {
    setAnchorEl2(event.currentTarget); // Set the menu anchor
  };

  const handleSettingsClose = () => {
    setAnchorEl2(null); // Close the menu
  };

  const handleDashboardClick = () => {
    navigate("/dashboardfinal"); // Navigate to '/dashboard' on click
    handleDrawerClose(); // Close the drawer
  };

  const handleDeletedUsersClick = () => {
    navigate("/deletedusertable"); // Navigate to '/dashboard' on click
    handleDrawerClose(); // Close the drawer
  };

  const handleCreateTicketClick = () => {
    navigate("/createticket"); // Navigate to '/dashboard' on click
    handleDrawerClose(); // Close the drawer
  };

  const handlePayoutApproval = () => {
    navigate("/approvalpayout");
    handleDrawerClose(); // Close the drawer
  };

  const handleManuallyApprovedListClick = () => {
    navigate("/ManuallyApprovedTxnReport"); // Navigate to Manually Approved List Report page
    handleDrawerClose();
  };
  const handleManuallyPayoutTransaction = () => {
    navigate("/ManuallyPayoutTxn"); // Navigate to Manually Approved List Report page
    handleDrawerClose();
  };

  const handleChatSessionClick = () => {
    navigate("/chatsession"); // Navigate to '/dashboard' on click
    handleDrawerClose(); // Close the drawer
  };

  const handleTCClick = () => {
    navigate("/tc"); // Navigate to '/dashboard' on click
    handleDrawerClose(); // Close the drawer
  };

  const handleRemarkClick = () => {
    navigate("/remarks"); // Navigate to '/dashboard' on click
    handleDrawerClose(); // Close the drawer
  };

  const handleCMSClick = () => {
    navigate("/cmslanding"); // Navigate to '/dashboard' on click
    handleDrawerClose(); // Close the drawer
  };
  const handleCMSRegClick = () => {
    navigate("/MerchantReg"); // Navigate to '/dashboard' on click
    handleDrawerClose(); // Close the drawer
  };

  const handlePaymentReqClick = () => {
    navigate("/requestpaymentissue"); // Navigate to '/dashboard' on click
    handleDrawerClose(); // Close the drawer
  };

  const handleChangeParentClick = () => {
    navigate("/changeparent"); // Navigate to '/dashboard' on click
    handleDrawerClose(); // Close the drawer
  };

  const handleKycVerifyClick = () => {
    navigate("/kycverification"); // Navigate to '/dashboard' on click
    handleDrawerClose(); // Close the drawer
  };

  const handleQueenQRClick = () => {
    navigate("/applyqr"); // Navigate to '/dashboard' on click
    handleDrawerClose(); // Close the drawer
  };
  const handleOpenAgreement = () => {
    navigate("/Agreement"); // Navigate to '/dashboard' on click
    handleDrawerClose(); // Close the drawer
  };

  const handleKingQRClick = () => {
    navigate("/razorpayrequestlist"); // Navigate to '/dashboard' on click
    handleDrawerClose(); // Close the drawer
  };
  const handleAllQueenListClick = () => {
    navigate("/vlist"); // Navigate to '/dashboard' on click
    handleDrawerClose(); // Close the drawer
  };
  const handleAllKingListClick = () => {
    navigate("/allrazorqrlist"); // Navigate to '/dashboard' on click
    handleDrawerClose(); // Close the drawer
  };

  const handleLogout = () => {
    navigate("/SignIn"); // Navigate to '/dashboard' on click
    handleDrawerClose(); // Close the drawer
    sessionStorage.clear();
  };

  const handleCMSPartnerOpen = (CMSPartnerType) => {
    switch (CMSPartnerType) {
      case "CMS Partners":
        navigate("/CMSPartners", {});
      default:
        break;
    }
    handleDrawerClose(); // Close the drawer after navigation
  };

  const handlePartnerClick = (partnerType) => {
    switch (partnerType) {
      case "Channel Partner":
        navigate("/cplist", {
          state: { partnerName: "Channel Partners", roleId: 2 },
        });
        break;
      case "Super Distributor":
        navigate("/sdlist", {
          state: { partnerName: "Super Distributors", roleId: 3 },
        });
        break;
      case "Master Distributor":
        navigate("/mdlist", {
          state: { partnerName: "Master Distributors", roleId: 4 },
        });
        break;
      case "Area Distributor":
        navigate("/adlist", {
          state: { partnerName: "Area Distributors", roleId: 5 },
        });
        break;
      case "Retailer":
        navigate("/retailer", {
          state: { partnerName: "Retailers", roleId: 6 },
        });
      default:
        break;
    }
    handleDrawerClose(); // Close the drawer after navigation
  };

  const handleBalanceClick = (balanceType) => {
    switch (balanceType) {
      case "Fund Transfer":
        navigate("/fundtransfer");
        break;
      case "Reverse Money":
        navigate("/reversemoney");
        break;
      case "CMS Commissions":
        navigate("/getallcmscommission");
        break;
      case "Set Payout Limit":
        navigate("/SetPayoutLimit");
        break;
      case "Payout Charges Status":
        navigate("/SetPayoutCharges");
        break;
      case "Direct FTR":
        navigate("/directftr");
        break;
      case "Payout Checker":
        navigate("/payoutchecker");
        break;
      case "Deeplink Client Reg":
        navigate("/DeepLinkClientReg");
        break;
      case "PayIn Services":
        navigate("/payinservices");
        break;
      case "Bank Charges":
        navigate("/bankcharges");
        break;
      case "Beneficiary Charges":
        navigate("/benecharges");
        break;
      case "Card Charges":
        navigate("/cardcharges");
        break;
      case "User Services Management":
        navigate("/userservicemanagement");
        break;
      case "Add Money":
        navigate("/addmoney");
        break;
      case "Payout":
        navigate("/payout");
        break;
      case "Add Beneficiary":
        navigate("/addBeneficiary");
        break;

      default:
        break;
    }
    handleDrawerClose(); // Close the drawer after navigation
  };

  const handleServicesClick = (servicesType) => {
    switch (servicesType) {
      case "Pay Bills":
        navigate("/PayBills");
        break;
      case "Book and Buy":
        navigate("/bookandbuy");
        break;
      case "Bill Payments History":
        navigate("/TransactionsHistory");
        break;
      case "Complaint Registration":
        navigate("/ComplaintRegistration");
        break;
    }
    handleDrawerClose(); // Close the drawer after navigation
  };

  const handleReportClick = (reportType) => {
    switch (reportType) {
      case "PayIn":
        navigate("/payinreport");
        break;
      case "PayOut":
        navigate("/payoutreport");
        break;
      case "StaticQRTransactions":
        navigate("/staticQRTxn");
        break;
      case "CompletedTrans":
        navigate("/CompletedTransactions");
        break;
      case "Queen QR Trans":
        navigate("/virtualtrans");
        break;
      case "King QR Trans":
        navigate("/kingqrtrans");
        break;
      case "CC Bill Payments":
        navigate("/ccbilllist");
        break;
      case "User Reverse Money Report":
        navigate("/UserReverseMoneyReport");
        break;
      case "CMS Txn Report":
        navigate("/CMSTxnReports");
        break;
      case "CC Hierarchy Reports":
        navigate("/hwiseccbilllist");
        break;
      case "Hotel Booking Report":
        navigate("/hotelbookingreport");
        break;
      case "Fund Transfer Reports":
        navigate("/FundTransferReports");
        break;
      case "Reverse Money":
        navigate("/ReverseMoneyReports");
        break;
      case "Master Transactions Report":
        navigate("/mastertransactions");
        break;
      case "Manually Approved List":
        navigate("/ManuallyApprovedTxnReport");
        break;
      case "Commission":
        navigate("/commissionreport");
        break;
      case "UserCommission":
        navigate("/PartnerCommissionReports");
        break;
      case "Hierarchy Wise":
        navigate("/userdropdown");
        break;
      case "Pending":
        navigate("/pendingreports");
        break;
      case "Total Payouts":
        navigate("/TotalPayout");
        break;
      case "Total Payin":
        navigate("/TotalPayin");
        break;
      case "Total Static QR Txn":
        navigate("/TotalStaticQRReport");
        break;
      case "Bill Payment Report":
        navigate("/Utility");
        break;
      case "Bus Booking Report":
        navigate("/BusBookingTxnReport");
        break;
      case "Bus Cancellation Report":
        navigate("/BusBookingCancellationReport");
        break;
      case "Admin Bill Payment Report":
        navigate("/Utility");
        break;
      default:
        break;
    }
    handleDrawerClose(); // Close the drawer after navigation
  };

  const handleChargeBack = (chargeBack) => {
    switch (chargeBack) {
      case "Charge Back Report":
        navigate("/ChargeBackReports");
        break;
      case "Charge Back Allotement":
        navigate("/ChargeBackAllotement");
        break;
      default:
        break;
    }
    handleDrawerClose(); // Close the drawer after navigation
  };

  const handleSubAdmin = (subAdmin) => {
    switch (subAdmin) {
      case "Add Sub Admin":
        navigate("/AddSubAdmin");
        break;
      case "Sub Admin List":
        navigate("/SubAdminList");
        break;
      case "Update Sub Admin":
        navigate("/UpdateSubAdmin");
        break;
      default:
        break;
    }
    handleDrawerClose(); // Close the drawer after navigation
  };
  const handleCMSNavigation = (cmsSection) => {
    switch (cmsSection) {
      case "CMS Applications":
        navigate("/cmsapprovelrequest");
        break;
      default:
        break;
    }
    handleDrawerClose(); // Close the drawer after navigation
  };
  const handleQRCodeGenerator = (qrCodeSection) => {
    switch (qrCodeSection) {
      case "Static/Dynamic QR":
        navigate("/generateqr");
        break;
      case "Static QR Lists":
        navigate("/allstaticqrlist");
        break;
      case "QR Applied List":
        navigate("/applyForPinnacleQR");
        break;
      case "All Static Txn":
        navigate("/allstaticqrtrans");
        break;
      default:
        break;
    }
    handleDrawerClose(); // Close the drawer after navigation
  };
  const handleRetailerChargeBack = (retailerChargeBack) => {
    switch (retailerChargeBack) {
      case "Retailer Charge Back Report":
        navigate("/ChargeBackReports");
        break;
      default:
        break;
    }
    handleDrawerClose(); // Close the drawer after navigation
  };

  const handleSettingClick = (settingtype) => {
    switch (settingtype) {
      case "IPin Setting":
        navigate("/mpinlanding");
        break;
      default:
        break;
    }
    handleDrawerClose(); // Close the drawer after navigation
  };
  const handleQRCodeOpen = () => {
    handleMenuClose();
    navigate("/qrcode");
  };
  const handleRazorQRCodeOpen = () => {
    handleMenuClose();
    navigate("/razorpayqrcode");
  };
  const handleUserProfileView = () => {
    handleMenuClose();
    navigate("/userprofile");
  };
  const handleOpenApplySetuQR = () => {
    handleMenuClose();
    navigate("/applyForPinnacleQR");
  };

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        style={{ boxShadow: "none", backgroundColor, color: textColor }}
        position="fixed"
        open={open}
      >
        <Toolbar
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          {/* Left Section */}
          <Grid style={{ display: "flex", alignItems: "center" }}>
            <IconButton
              aria-label="open drawer"
              onClick={handleDrawerOpen}
              edge="start"
              style={{
                mr: 2,
                ...(open && { display: "none" }),
                color: textColor,
              }}
            >
              <MenuIcon />
            </IconButton>
            {/* iPaisa Logo */}
            {iPaisaLogo && (
              <Avatar
                alt="Profile"
                src={iPaisaLogo} // Dynamic image source
                style={{
                  cursor: "pointer",
                  width: "50px",
                  height: "50px",
                  marginRight: "8px",
                  border:
                    userType === "RETAILER" ? "2px solid #FFFFFF" : "none", // Ensures no border is applied
                  borderRadius: "50%", // Ensures proper circular shape
                }}
              />
            )}

            {/* iPaisa Text */}
            <Typography
              noWrap
              component="div"
              style={{
                flexGrow: 1,
                color: textColor,
                fontSize: "18px",
                fontWeight: "bold",
                marginRight: "16px",
              }}
            >
              iPaisa
            </Typography>
          </Grid>

          <Menu
            open={openNotification}
            anchorEl={notificationDrawer}
            onClose={handleNotificationClose}
            slotProps={{
              paper: {
                sx: {
                  width: 420,
                  borderRadius: 2,
                  boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
                  padding: 0, // Remove padding to align header & list cleanly
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  maxHeight: 500, // Adjust height as needed
                },
              },
            }}
          >
            {/* Header - Fixed */}
            <Box
              sx={{
                px: 2,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid #e0e0e0",
                backgroundColor: "#fff",
                zIndex: 1,
              }}
            >
              <Typography style={{ fontSize: "14px" }}>
                Notifications
              </Typography>
              <Button
                onClick={handleClearAllNotifications}
                style={{ textTransform: "none", fontSize: "14px" }}
              >
                Clear All
              </Button>
            </Box>

            {/* Notification List - Scrollable */}
            <Box
              sx={{
                overflowY: "auto",
                maxHeight: 400,
                px: 1,
                py: 1,
                "&::-webkit-scrollbar": {
                  width: "6px",
                },
                "&::-webkit-scrollbar-track": {
                  background: "#f0f0f0",
                  borderRadius: "10px",
                },
                "&::-webkit-scrollbar-thumb": {
                  backgroundColor: "#90caf9", // soft blue
                  borderRadius: "10px",
                  border: "1px solid #e0e0e0",
                },
                "&::-webkit-scrollbar-thumb:hover": {
                  backgroundColor: "#42a5f5",
                },
                scrollbarWidth: "thin", // Firefox
                scrollbarColor: "#90caf9 #f0f0f0", // Firefox
              }}
            >
              {allNotifications.length > 0 ? (
                allNotifications.map((notification, index) => (
                  <MenuItem
                    key={notification.id}
                    onClick={handleNotificationClose}
                    sx={{
                      display: "flex",
                      alignItems: "flex-start",
                      whiteSpace: "normal",
                      gap: 1,
                      bgcolor: index % 2 === 0 ? "grey.50" : "grey.100",
                      borderRadius: 2,
                      mb: 1,
                      py: 1,
                      px: 2,
                      position: "relative",
                      "&:hover": {
                        bgcolor: "grey.200",
                        ".delete-button": {
                          visibility: "visible",
                        },
                      },
                    }}
                  >
                    <NotificationsNoneIcon
                      sx={{ color: "primary.main", mt: 0.5 }}
                    />

                    <Box sx={{ width: "100%" }}>
                      <Typography
                        variant="subtitle2"
                        fontWeight="bold"
                        color="text.primary"
                      >
                        {notification.subject}
                      </Typography>

                      <Typography
                        variant="body2"
                        color="text.secondary"
                        fontSize="0.85rem"
                      >
                        {notification.content}
                      </Typography>

                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          mt: 0.1,
                        }}
                      >
                        <Typography
                          variant="caption"
                          color="text.disabled"
                          fontSize="0.75rem"
                        >
                          {`From: ${notification.sender}`}
                        </Typography>

                        <Typography
                          variant="caption"
                          color="text.disabled"
                          fontSize="0.75rem"
                          sx={{ ml: "auto" }}
                        >
                          {formatDistanceToNow(
                            new Date(notification.createdAt),
                            {
                              addSuffix: true,
                            }
                          )}
                        </Typography>
                      </Box>
                    </Box>

                    {/* Delete IconButton - visible only on hover */}
                    <IconButton
                      size="small"
                      className="delete-button"
                      sx={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        visibility: "hidden", // initially hidden
                      }}
                      onClick={(e) => {
                        e.stopPropagation(); // prevent closing the menu
                        handleDeleteNotification(notification.id); // API call
                      }}
                    >
                      <Delete fontSize="small" color="error" />
                    </IconButton>
                  </MenuItem>
                ))
              ) : (
                <MenuItem disabled sx={{ justifyContent: "center" }}>
                  <Typography variant="body2" color="text.secondary">
                    No notifications
                  </Typography>
                </MenuItem>
              )}
            </Box>
          </Menu>

          {/* Right Section */}
          <Grid style={{ display: "flex", alignItems: "center" }}>
            <Grid>
              <Box sx={{ marginRight: "12px" }}>
                <IconButton onClick={toggleDrawer}>
                  <Badge
                    badgeContent={notificationCount}
                    color="error"
                    overlap="circular"
                  >
                    <NotificationsActive fontSize="medium" />
                  </Badge>
                </IconButton>
              </Box>
            </Grid>
            {/* User Details */}
            <Grid style={{ textAlign: "right", marginRight: "16px" }}>
              <Typography
                style={{
                  fontWeight: "bold",
                  fontSize: "16px",
                  color: textColor,
                }}
              >
                {userName}
              </Typography>
              <Typography style={{ fontSize: "12px" }}> {userType} </Typography>
            </Grid>
            {/* User Avatar */}
            <Avatar
              alt={userName ? userName.charAt(0).toUpperCase() : "P"} // Use the first letter of userName or 'U' as fallback
              src="/static/images/avatar/1.jpg" // Dynamic image source
              onClick={handleMenuOpen}
              style={{ cursor: "pointer" }}
            />
          </Grid>
        </Toolbar>

        <Menu
          anchorEl={anchorEl}
          open={openMenu}
          onClose={handleMenuClose}
          MenuListProps={{
            "aria-labelledby": "basic-button",
          }}
        >
          {userType !== "SUBADMIN" && (
            <>
              <MenuItem onClick={handleUserProfileView}>My Profile</MenuItem>
              {(userType === "AREADISTRIBUTOR" || userType === "RETAILER") && userType !== "ADMIN" && (
                <>
                <MenuItem onClick={handleOpenApplySetuQR}>Apply for PinnacleQR</MenuItem>
                </>
              )}
              {/* {userId !== "RE3456" && (
                <>
                  <MenuItem
                    onClick={handleQRCodeOpen}
                    style={{ color: "black" }}
                  >
                    Queen QR Code
                  </MenuItem>
                  <MenuItem
                    onClick={handleRazorQRCodeOpen}
                    style={{ color: "black" }}
                  >
                    King QR Code
                  </MenuItem>
                </>
              )} */}
            </>
          )}
          <MenuItem onClick={handleLogout} style={{ color: "red" }}>
            Logout
          </MenuItem>

          <Divider />
          <Grid
            style={{
              display: "flex",
              justifyContent: "center",
              padding: "8px 0",
            }}
          >
            <Avatar
              alt="iPaisa Logo"
              src={iPaisaLogo} // Dynamic image source
              style={{ cursor: "pointer", width: "50px", height: "50px" }}
            />
          </Grid>
        </Menu>
      </AppBar>

      <Drawer
        ref={drawerRef}
        sx={{
          width: isMobile ? 250 : 0,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: isMobile ? 250 : drawerWidth,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            boxShadow: "none",
            backgroundColor,
            color: textColor,
            // Scrollbar customization
            "&::-webkit-scrollbar": {
              width: "8px",
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: userType === "SUBADMIN" ? "#000000" : "#FFFFFF", // Conditional color
              borderRadius: "12px",
            },
            "&::-webkit-scrollbar-thumb:hover": {
              backgroundColor: userType === "SUBADMIN" ? "#000000" : "#FFFFFF", // Conditional hover color
            },
            "&::-webkit-scrollbar-track": {
              backgroundColor: "none", // Scrollbar track color
            },
          },
        }}
        variant={isMobile ? "temporary" : "persistent"}
        anchor="left"
        open={open}
        onClose={handleDrawerClose}
      >
        <DrawerHeader>
          <IconButton sx={{ color: textColor }} onClick={handleDrawerClose}>
            {theme.direction === "ltr" ? (
              <ChevronLeftIcon />
            ) : (
              <ChevronRightIcon />
            )}
          </IconButton>
        </DrawerHeader>
        <Divider />
        <List style={{ backgroundColor, color: textColor }}>
          <ListItemButton
            onClick={() => handleItemClick("Dashboard")}
            style={{
              backgroundColor,
              color: textColor,
              // bgcolor: selectedItem === 'Dashboard' ? 'primary.light' : 'transparent', // Selected color
              // ':hover': {
              //     bgcolor: 'primary.main', // Hover color
              //     color: 'white',
              // },
              // color: selectedItem === 'Dashboard' ? 'white' : 'inherit', // Text color on select
            }}
          >
            <ListItemIcon>
              <DashboardIcon style={{ backgroundColor, color: textColor }} />
            </ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItemButton>

          {/* Partner Section Accordion */}

          {uType !== "RETAILER" && (
            <Accordion
              expanded={expanded === "panel1"}
              onChange={handleAccordionChange("panel1")}
              style={{ backgroundColor, color: textColor, boxShadow: "none" }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon style={{ color: textColor }} />}
              >
                <Grid style={{ alignItems: "center", display: "flex" }}>
                  <ListItemIcon>
                    <GroupsIcon style={{ backgroundColor, color: textColor }} />
                  </ListItemIcon>
                  <ListItemText primary="Partners" />
                </Grid>
              </AccordionSummary>
              <AccordionDetails>
                {(userType === "ADMIN" ||
                  (userType === "SUBADMIN" &&
                    hasPermission("Partners List"))) && (
                  <>
                    <ListItemButton
                      onClick={() => handlePartnerClick("Channel Partner")}
                    >
                      <ListItemText primary="Channel Partners" />
                    </ListItemButton>
                    <ListItemButton
                      onClick={() => handlePartnerClick("Super Distributor")}
                    >
                      <ListItemText primary="Super Distributors" />
                    </ListItemButton>
                    <ListItemButton
                      onClick={() => handlePartnerClick("Master Distributor")}
                    >
                      <ListItemText primary="Master Distributors" />
                    </ListItemButton>
                    <ListItemButton
                      onClick={() => handlePartnerClick("Area Distributor")}
                    >
                      <ListItemText primary="Area Distributors" />
                    </ListItemButton>
                    <ListItemButton
                      onClick={() => handlePartnerClick("Retailer")}
                    >
                      <ListItemText primary="Retailers" />
                    </ListItemButton>
                    <ListItemButton
                      onClick={() => handleCMSPartnerOpen("CMS Partners")}
                    >
                      <ListItemText primary="CMS Partners" />
                    </ListItemButton>
                    {/* <ListItemButton onClick={() => handlePartnerClick('Tech Support')}>
                                            <ListItemText primary="Tech Support" />
                                        </ListItemButton> */}
                  </>
                )}
                {/* Channel Partner: Show Super Distributor, Master Distributor, Area Distributor, Retailer */}
                {uType === "CHANNELPARTNER" && (
                  <>
                    <ListItemButton
                      onClick={() => handlePartnerClick("Super Distributor")}
                    >
                      <ListItemText primary="Super Distributors" />
                    </ListItemButton>
                    <ListItemButton
                      onClick={() => handlePartnerClick("Master Distributor")}
                    >
                      <ListItemText primary="Master Distributors" />
                    </ListItemButton>
                    <ListItemButton
                      onClick={() => handlePartnerClick("Area Distributor")}
                    >
                      <ListItemText primary="Area Distributors" />
                    </ListItemButton>
                    <ListItemButton
                      onClick={() => handlePartnerClick("Retailer")}
                    >
                      <ListItemText primary="Retailers" />
                    </ListItemButton>
                  </>
                )}

                {/* Super Distributor: Show Master Distributor, Area Distributor, Retailer */}
                {uType === "SUPERDISTRIBUTOR" && (
                  <>
                    <ListItemButton
                      onClick={() => handlePartnerClick("Master Distributor")}
                    >
                      <ListItemText primary="Master Distributors" />
                    </ListItemButton>
                    <ListItemButton
                      onClick={() => handlePartnerClick("Area Distributor")}
                    >
                      <ListItemText primary="Area Distributors" />
                    </ListItemButton>
                    <ListItemButton
                      onClick={() => handlePartnerClick("Retailer")}
                    >
                      <ListItemText primary="Retailers" />
                    </ListItemButton>
                  </>
                )}

                {/* Master Distributor: Show Area Distributor, Retailer */}
                {uType === "MASTERDISTRIBUTOR" && (
                  <>
                    <ListItemButton
                      onClick={() => handlePartnerClick("Area Distributor")}
                    >
                      <ListItemText primary="Area Distributors" />
                    </ListItemButton>
                    <ListItemButton
                      onClick={() => handlePartnerClick("Retailer")}
                    >
                      <ListItemText primary="Retailers" />
                    </ListItemButton>
                  </>
                )}

                {/* Area Distributor: Show Retailer */}
                {uType === "AREADISTRIBUTOR" && (
                  <ListItemButton
                    onClick={() => handlePartnerClick("Retailer")}
                  >
                    <ListItemText primary="Retailers" />
                  </ListItemButton>
                )}
              </AccordionDetails>
            </Accordion>
          )}

          {/* PayBills Section Accordion */}
          {uType === "RETAILER" && (
            <Accordion
              expanded={expanded === "panel2"}
              onChange={handleAccordionChange("panel2")}
              style={{ backgroundColor, color: textColor, boxShadow: "none" }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon style={{ color: textColor }} />}
              >
                <Grid style={{ alignItems: "center", display: "flex" }}>
                  <ListItemIcon>
                    <BmnemonicIcon
                      style={{ backgroundColor, color: textColor }}
                    />
                  </ListItemIcon>
                  <ListItemText primary="Pay Bills" />
                </Grid>
              </AccordionSummary>
              <AccordionDetails>
                <ListItemButton
                  onClick={() => handleServicesClick("Pay Bills")}
                >
                  <ListItemText primary="Pay Bills" />
                </ListItemButton>
                <ListItemButton
                  onClick={() => handleServicesClick("Book and Buy")}
                >
                  <ListItemText primary="Book and Buy" />
                </ListItemButton>
                <ListItemButton
                  onClick={() => handleServicesClick("Bill Payments History")}
                >
                  <ListItemText primary="Bill Payments History" />
                </ListItemButton>
                <ListItemButton
                  onClick={() => handleServicesClick("Complaint Registration")}
                >
                  <ListItemText primary="Complaint Registration" />
                </ListItemButton>
              </AccordionDetails>
            </Accordion>
          )}

          {/* Balance Section Accordion */}

          <Accordion
            expanded={expanded === "panel3"}
            onChange={handleAccordionChange("panel3")}
            style={{ backgroundColor, color: textColor, boxShadow: "none" }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon style={{ color: textColor }} />}
            >
              <Grid style={{ alignItems: "center", display: "flex" }}>
                <ListItemIcon>
                  <AccountBalanceIcon
                    style={{ backgroundColor, color: textColor }}
                  />
                </ListItemIcon>
                <ListItemText primary="Balance" />
              </Grid>
            </AccordionSummary>
            <AccordionDetails>
              {/** Render reports only if userType is SUBADMIN */}
              {userType === "SUBADMIN" &&
                [
                  { key: "Fund Transfer", label: "Fund Transfer" },
                  { key: "Reverse Money", label: "Reverse Money" },
                ]
                  .filter(
                    (balance) => sessionStorage.getItem(balance.key) === "true"
                  )
                  .map((balance) => (
                    <ListItemButton
                      key={balance.key}
                      onClick={() => handleBalanceClick(balance.label)}
                    >
                      <ListItemText primary={balance.key} />
                    </ListItemButton>
                  ))}

              {userType !== "SUBADMIN" && (
                <>
                  {userType !== "RETAILER" && (
                    <ListItemButton
                      onClick={() => handleBalanceClick("Fund Transfer")}
                    >
                      <ListItemText primary="Fund Transfer" />
                    </ListItemButton>
                  )}
                  {/* Conditionally render based on userType */}
                  {userType === "ADMIN" && (
                    <>
                      <ListItemButton
                        onClick={() => handleBalanceClick("Reverse Money")}
                      >
                        <ListItemText primary="Reverse Money" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() => handleBalanceClick("CMS Commissions")}
                      >
                        <ListItemText primary="CMS Commissions" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() => handleBalanceClick("Set Payout Limit")}
                      >
                        <ListItemText primary="Set Payout Limit" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() =>
                          handleBalanceClick("Payout Charges Status")
                        }
                      >
                        <ListItemText primary="Set Payout Charges" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() => handleBalanceClick("Direct FTR")}
                      >
                        <ListItemText primary="Direct FTR" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() => handleBalanceClick("Payout Checker")}
                      >
                        <ListItemText primary="Payout Checker" />
                      </ListItemButton>
                      {/* <ListItemButton onClick={() => handleBalanceClick('Deeplink Client Reg')}>
                                        <ListItemText primary="Deeplink Client Reg" />
                                    </ListItemButton> */}
                      <ListItemButton
                        onClick={() => handleBalanceClick("PayIn Services")}
                      >
                        <ListItemText primary="PayIn & PayOut Services" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() => handleBalanceClick("Bank Charges")}
                      >
                        <ListItemText primary="Bank Charges" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() =>
                          handleBalanceClick("Beneficiary Charges")
                        }
                      >
                        <ListItemText primary="Beneficiary Charges" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() => handleBalanceClick("Card Charges")}
                      >
                        <ListItemText primary="Card Charges" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() =>
                          handleBalanceClick("User Services Management")
                        }
                      >
                        <ListItemText primary="User Services Management" />
                      </ListItemButton>
                    </>
                  )}

                  {(userType === "AREADISTRIBUTOR" ||
                    userType === "RETAILER") && (
                    <>
                      <ListItemButton
                        onClick={() => handleBalanceClick("Add Money")}
                      >
                        <ListItemText primary="Add Money" />
                      </ListItemButton>

                      {/* Conditionally render "Payout" button */}
                      {userId !== "RE3456" && (
                        <ListItemButton
                          onClick={() => handleBalanceClick("Payout")}
                        >
                          <ListItemText primary="Payout" />
                        </ListItemButton>
                      )}

                      <ListItemButton
                        onClick={() => handleBalanceClick("Add Beneficiary")}
                      >
                        <ListItemText primary="Add Beneficiary" />
                      </ListItemButton>
                    </>
                  )}
                </>
              )}

              {userType === "SUBADMIN" && hasPermission("Payment Services") && (
                <ListItemButton
                  onClick={() => handleBalanceClick("PayIn Services")}
                >
                  <ListItemText primary="PayIn & PayOut Services" />
                </ListItemButton>
              )}
              {userType === "SUBADMIN" && hasPermission("User Services") && (
                <ListItemButton
                  onClick={() => handleBalanceClick("User Services Management")}
                >
                  <ListItemText primary="User Services Management" />
                </ListItemButton>
              )}
            </AccordionDetails>
          </Accordion>

          {/* Report Section Accordion */}
          <Accordion
            expanded={expanded === "panel4"}
            onChange={handleAccordionChange("panel4")}
            style={{ backgroundColor, color: textColor, boxShadow: "none" }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon style={{ color: textColor }} />}
            >
              <Grid style={{ alignItems: "center", display: "flex" }}>
                <ListItemIcon>
                  <DescriptionIcon
                    style={{ backgroundColor, color: textColor }}
                  />
                </ListItemIcon>
                <ListItemText primary="Reports" />
              </Grid>
            </AccordionSummary>
            <AccordionDetails>
              {/** Render reports only if userType is SUBADMIN */}
              {userType === "SUBADMIN" &&
                [
                  {
                    key: "Fund Transfer Report",
                    label: "Fund Transfer Reports",
                  },
                  { key: "Credit Card Report", label: "CC Hierarchy Reports" },
                  {
                    key: "Hotel Booking Report",
                    label: "Hotel Booking Report",
                  },
                  {
                    key: "Completed Transaction Report",
                    label: "CompletedTrans",
                  },
                  { key: "Reverse Money Report", label: "Reverse Money" },
                  { key: "Commission Report", label: "Commission" },
                  { key: "Hierarchy Wise Report", label: "Hierarchy Wise" },
                  { key: "Pending Report", label: "Pending" },
                  { key: "Total Payout Report", label: "Total Payouts" },
                  { key: "Total Static QR Txn", label: "Total Static QR Txn" },
                  { key: "Queen QR Trans Report", label: "Queen QR Trans" },
                  { key: "King QR Trans Report", label: "King QR Trans" },
                  { key: "PayIn Report", label: "PayIn" },
                  { key: "PayOut Report", label: "Payouts" },
                ]
                  .filter(
                    (report) => sessionStorage.getItem(report.key) === "true"
                  )
                  .map((report) => (
                    <ListItemButton
                      key={report.key}
                      onClick={() => handleReportClick(report.label)}
                    >
                      <ListItemText primary={report.key} />
                    </ListItemButton>
                  ))}

              {/** Render other user-specific reports */}
              {userType !== "SUBADMIN" && (
                <>
                  {userType === "RETAILER" ? (
                    <>
                      <ListItemButton
                        onClick={() => handleReportClick("CC Bill Payments")}
                      >
                        <ListItemText primary="CC Bill Payments" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() => handleReportClick("Bill Payment Report")}
                      >
                        <ListItemText primary="Bill Payment Report" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() => handleReportClick("CMS Txn Report")}
                      >
                        <ListItemText primary="CMS Txn Report" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() =>
                          handleReportClick("Hotel Booking Report")
                        }
                      >
                        <ListItemText primary="Hotel Booking Report" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() =>
                          handleReportClick("Hotel Booking Report")
                        }
                      >
                        <ListItemText primary="Bus Booking Reports" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() =>
                          handleReportClick("Bus Cancellation Report")
                        }
                      >
                        <ListItemText primary="Bus Cancellation Reports" />
                      </ListItemButton>
                    </>
                  ) : (
                    <ListItemButton
                      onClick={() => handleReportClick("CC Hierarchy Reports")}
                    >
                      <ListItemText primary="CC Hierarchy Reports" />
                    </ListItemButton>
                  )}
                  {userType !== "ADMIN" && (
                    <>
                    <ListItemButton
                      onClick={() =>
                        handleReportClick("User Reverse Money Report")
                      }
                    >
                      <ListItemText primary="Reverse Money Report" />
                    </ListItemButton>
                    <ListItemButton
                      onClick={() =>
                        handleReportClick("Master Transactions Report")
                      }
                    >
                      <ListItemText primary="Master Transactions Report" />
                    </ListItemButton>
                    </>
                  )}
                  <ListItemButton
                    onClick={() => handleReportClick("Queen QR Trans")}
                  >
                    <ListItemText primary="Queen QR Trans Report" />
                  </ListItemButton>
                  <ListItemButton
                    onClick={() => handleReportClick("King QR Trans")}
                  >
                    <ListItemText primary="King QR Trans Report" />
                  </ListItemButton>

                  <ListItemButton
                    onClick={() => handleReportClick("Fund Transfer Reports")}
                  >
                    <ListItemText primary="Fund Transfer Reports" />
                  </ListItemButton>
                  {(userType === "CHANNELPARTNER" ||
                    userType === "SUPERDISTRIBUTOR" ||
                    userType === "MASTERDISTRIBUTOR" ||
                    userType === "AREADISTRIBUTOR") && (
                    <ListItemButton
                      onClick={() => handleReportClick("UserCommission")}
                    >
                      <ListItemText primary="Commission Reports" />
                    </ListItemButton>
                  )}

                  {userType !== "RETAILER" ||
                    (userType !== "ADMIN" && (
                      <ListItemButton
                        onClick={() => handleReportClick("UserCommission")}
                      >
                        <ListItemText primary="Commission Reports" />
                      </ListItemButton>
                    ))}
                  {userType === "ADMIN" && (
                    <>
                      <ListItemButton
                        onClick={() => handleReportClick("CompletedTrans")}
                      >
                        <ListItemText primary="Completed Trans Report" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() => handleReportClick("Reverse Money")}
                      >
                        <ListItemText primary="Reverse Money Report" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() =>
                          handleReportClick("Manually Approved List")
                        }
                      >
                        <ListItemText primary="Manually Approved List" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() => handleReportClick("Commission")}
                      >
                        <ListItemText primary="Commission Report" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() => handleReportClick("Hierarchy Wise")}
                      >
                        <ListItemText primary="Hierarchy Wise Report" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() => handleReportClick("Pending")}
                      >
                        <ListItemText primary="Pending Report" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() => handleReportClick("Total Payouts")}
                      >
                        <ListItemText primary="Total Payouts" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() => handleReportClick("Total Payin")}
                      >
                        <ListItemText primary="Total Payin" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() => handleReportClick("Total Static QR Txn")}
                      >
                        <ListItemText primary="Total Static QR Txn" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() =>
                          handleReportClick("Admin Bill Payment Report")
                        }
                      >
                        <ListItemText primary="Bill Payment Report" />
                      </ListItemButton>
                    </>
                  )}

                  {["AREADISTRIBUTOR", "RETAILER"].includes(userType) && (
                    <>
                      <ListItemButton
                        onClick={() => handleReportClick("PayIn")}
                      >
                        <ListItemText primary="PayIn Report" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() => handleReportClick("PayOut")}
                      >
                        <ListItemText primary="Payout Report" />
                      </ListItemButton>

                      <ListItemButton
                        onClick={() => handleReportClick("StaticQRTransactions")}
                      >
                        <ListItemText primary="Static QR Transactions" />
                      </ListItemButton>
                    </>
                  )}


                </>
              )}
            </AccordionDetails>
          </Accordion>

          {userType === "ADMIN" && (
            <>
              <Accordion
                expanded={expanded === "panel5"}
                onChange={handleAccordionChange("panel5")}
                style={{ backgroundColor, color: textColor, boxShadow: "none" }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon style={{ color: textColor }} />}
                >
                  <Grid style={{ alignItems: "center", display: "flex" }}>
                    <ListItemIcon>
                      <GroupIcon
                        style={{ backgroundColor, color: textColor }}
                      />
                    </ListItemIcon>
                    <ListItemText primary="Sub Admin" />
                  </Grid>
                </AccordionSummary>
                <AccordionDetails>
                  <ListItemButton
                    onClick={() => handleSubAdmin("Add Sub Admin")}
                  >
                    <ListItemText primary="Add Sub Admin" />
                  </ListItemButton>
                  <ListItemButton
                    onClick={() => handleSubAdmin("Sub Admin List")}
                  >
                    <ListItemText primary="Sub Admin List" />
                  </ListItemButton>
                  <ListItemButton
                    onClick={() => handleSubAdmin("Update Sub Admin")}
                  >
                    <ListItemText primary="Update Sub Admin" />
                  </ListItemButton>
                </AccordionDetails>
              </Accordion>
              <Divider />
            </>
          )}

          {/* Charge Back Section Accordion */}
          {userType !== "ADMIN" && userType !== "SUBADMIN" && (
            <>
              <Accordion
                expanded={expanded === "panel6"}
                onChange={handleAccordionChange("panel6")}
                style={{ backgroundColor, color: textColor, boxShadow: "none" }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon style={{ color: textColor }} />}
                >
                  <Grid style={{ alignItems: "center", display: "flex" }}>
                    <ListItemIcon>
                      {userType === "RETAILER" ? (
                        <ChargeBackIconBlack />
                      ) : (
                        <ChargeBackIcon />
                      )}
                    </ListItemIcon>
                    <ListItemText primary="Charge Back" />
                  </Grid>
                </AccordionSummary>
                <AccordionDetails>
                  {userType !== "ADMIN" && (
                    <>
                      <ListItemButton
                        onClick={() => handleChargeBack("Charge Back Report")}
                      >
                        <ListItemText primary="Charge Back Report" />
                      </ListItemButton>
                      <ListItemButton
                        onClick={() =>
                          handleChargeBack("Charge Back Allotement")
                        }
                      >
                        <ListItemText primary="Charge Back Allotement" />
                      </ListItemButton>
                    </>
                  )}
                </AccordionDetails>
              </Accordion>
              <Divider />
            </>
          )}
          {userType === "RETAILER" && (
            <>
              {cmsReg === "True" ? (
                <ListItemButton onClick={handleCMSClick}>
                  <ListItemIcon>
                    <AirportShuttle
                      style={{ backgroundColor, color: textColor }}
                    />
                  </ListItemIcon>
                  <ListItemText primary="CMS" />
                </ListItemButton>
              ) : (
                <ListItemButton onClick={handleCMSRegClick}>
                  <ListItemIcon>
                    <AirportShuttle
                      style={{ backgroundColor, color: textColor }}
                    />
                  </ListItemIcon>
                  <ListItemText primary="CMS Registration" />
                </ListItemButton>
              )}
            </>
          )}

          {userType === "ADMIN" && (
            <>
              <Accordion
                expanded={expanded === "panelCMS"}
                onChange={handleAccordionChange("panelCMS")}
                style={{ backgroundColor, color: textColor, boxShadow: "none" }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon style={{ color: textColor }} />}
                >
                  <Grid style={{ alignItems: "center", display: "flex" }}>
                    <ListItemIcon>
                      <AirportShuttle
                        style={{ backgroundColor, color: textColor }}
                      />
                    </ListItemIcon>
                    <ListItemText primary="CMS" />
                  </Grid>
                </AccordionSummary>
                <AccordionDetails>
                  <ListItemButton
                    onClick={() => handleCMSNavigation("CMS Applications")}
                  >
                    <ListItemText primary="CMS Applications" />
                  </ListItemButton>
                </AccordionDetails>
              </Accordion>
              <Divider />
            </>
          )}
          {(userType === "ADMIN" ||
            (userType === "SUBADMIN" && hasPermission("Static QR Transaction Report"))) && (
            <>
              <Accordion
                expanded={expanded === "panel8"}
                onChange={handleAccordionChange("panel8")}
                style={{ backgroundColor, color: textColor, boxShadow: "none" }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon style={{ color: textColor }} />}
                >
                  <Grid style={{ alignItems: "center", display: "flex" }}>
                    <ListItemIcon>
                      <QrCodeScannerIcon
                        style={{ backgroundColor, color: textColor }}
                      />
                    </ListItemIcon>
                    <ListItemText primary="QR Code Generate" />
                  </Grid>
                </AccordionSummary>
                <AccordionDetails>
                  {userType !== "SUBADMIN" && (
                    <>  
                  <ListItemButton
                    onClick={() => handleQRCodeGenerator("Static/Dynamic QR")}
                  >
                    <ListItemText primary="Static/Dynamic QR" />
                  </ListItemButton>
                  <ListItemButton
                    onClick={() => handleQRCodeGenerator("Static QR Lists")}
                  >
                    <ListItemText primary="Static QR Lists" />
                  </ListItemButton>
                  <ListItemButton
                    onClick={() => handleQRCodeGenerator("QR Applied List")}
                  >
                    <ListItemText primary="QR Applied List" />
                  </ListItemButton>
                  </>
                  )}
                  <ListItemButton
                    onClick={() => handleQRCodeGenerator("All Static Txn")}
                  >
                    <ListItemText primary="All Static QR Txn Report" />
                  </ListItemButton>
                </AccordionDetails>
              </Accordion>
              <Divider />
            </>
          )}
          {(userType === "ADMIN" ||
            (userType === "SUBADMIN" && hasPermission("Manual Payout"))) && (
            <Accordion
              expanded={isPayoutAccordionOpen}
              onChange={() => setIsPayoutAccordionOpen(!isPayoutAccordionOpen)}
              style={{ backgroundColor, color: textColor, boxShadow: "none" }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon style={{ color: textColor }} />}
                aria-controls="payout-accordion-content"
                id="payout-accordion-header"
              >
                <Grid style={{ alignItems: "center", display: "flex" }}>
                  <ListItemIcon>
                    <Approval style={{ backgroundColor, color: textColor }} />
                  </ListItemIcon>
                  <ListItemText primary="Payout Management" />
                </Grid>
              </AccordionSummary>
              <AccordionDetails style={{ padding: 0 }}>
                <List component="div" disablePadding>
                  <ListItemButton onClick={handlePayoutApproval} sx={{ pl: 4 }}>
                    <ListItemText primary="Payout Approvals" />
                  </ListItemButton>
                  {(userType === "ADMIN" ||
                    (userType === "SUBADMIN" &&
                      hasPermission("Manual Approved"))) && (
                    <ListItemButton
                      onClick={handleManuallyApprovedListClick}
                      sx={{ pl: 4 }}
                    >
                      <ListItemText primary="Manually Approved List" />
                    </ListItemButton>
                  )}
                  <ListItemButton
                    onClick={handleManuallyPayoutTransaction}
                    sx={{ pl: 4 }}
                  >
                    <ListItemText primary="Manually Payout Txn" />
                  </ListItemButton>
                </List>
              </AccordionDetails>
            </Accordion>
          )}
          {userType !== "ADMIN" && userType !== "SUBADMIN" && (
            <>
              <ListItemButton onClick={handleDownloadAgreement}>
                <ListItemIcon>
                  <Download style={{ backgroundColor, color: textColor }} />
                </ListItemIcon>
                <ListItemText primary="Download Agreement" />
              </ListItemButton>
              <ListItemButton onClick={handleOpenAgreement}>
                <ListItemIcon>
                  <Download style={{ backgroundColor, color: textColor }} />
                </ListItemIcon>
                <ListItemText primary="Agreement" />
              </ListItemButton>
              <ListItemButton onClick={handlePaymentReqClick}>
                <ListItemIcon>
                  <CurrencyRupeeIcon
                    style={{ backgroundColor, color: textColor }}
                  />
                </ListItemIcon>
                <ListItemText primary="Payment Request" />
              </ListItemButton>
            </>
          )}

          {userType !== "SUBADMIN" && (
            <ListItemButton onClick={handleKycVerifyClick}>
              <ListItemIcon>
                <HowToReg style={{ backgroundColor, color: textColor }} />
              </ListItemIcon>
              <ListItemText primary="KYC Verification" />
            </ListItemButton>
          )}

          {userType === "ADMIN" && (
            <>
              <ListItemButton onClick={handleChangeParentClick}>
                <ListItemIcon>
                  <ChangeCircleOutlined
                    style={{ backgroundColor, color: textColor }}
                  />
                </ListItemIcon>
                <ListItemText primary="Change Parent" />
              </ListItemButton>

              <ListItemButton onClick={handleQueenQRClick}>
                <ListItemIcon>
                  <QrCode2 style={{ backgroundColor, color: textColor }} />
                </ListItemIcon>
                <ListItemText primary="Queen QR Requests" />
              </ListItemButton>

              <ListItemButton onClick={handleKingQRClick}>
                <ListItemIcon>
                  <QrCode style={{ backgroundColor, color: textColor }} />
                </ListItemIcon>
                <ListItemText primary="King QR Requests" />
              </ListItemButton>

              <ListItemButton onClick={handleAllQueenListClick}>
                <ListItemIcon>
                  <QrCode2 style={{ backgroundColor, color: textColor }} />
                </ListItemIcon>
                <ListItemText primary="All Queen QR List" />
              </ListItemButton>

              <ListItemButton onClick={handleAllKingListClick}>
                <ListItemIcon>
                  <QrCode style={{ backgroundColor, color: textColor }} />
                </ListItemIcon>
                <ListItemText primary="All King QR List" />
              </ListItemButton>

              <ListItemButton onClick={handleDeletedUsersClick}>
                <ListItemIcon>
                  <Delete style={{ backgroundColor, color: textColor }} />
                </ListItemIcon>
                <ListItemText primary="Deleted Users" />
              </ListItemButton>
            </>
          )}
          {userType === "ADMIN" && (
            <ListItemButton onClick={handleRemarkClick}>
              <ListItemIcon>
                <Bookmark style={{ backgroundColor, color: textColor }} />
              </ListItemIcon>
              <ListItemText primary="Remarks" />
            </ListItemButton>
          )}

          {/* {userType !== "SUBADMIN" && (
            <>
              <ListItemButton onClick={handleCreateTicketClick}>
                <ListItemIcon>
                  <CreateNewFolder
                    style={{ backgroundColor, color: textColor }}
                  />
                </ListItemIcon>
                <ListItemText primary="Create Ticket" />
              </ListItemButton>

              <ListItemButton onClick={handleChatSessionClick}>
                <ListItemIcon>
                  <Chat style={{ backgroundColor, color: textColor }} />
                </ListItemIcon>
                <ListItemText primary="Support Chat" />
              </ListItemButton>
            </>
          )} */}

          {userType === "ADMIN" && (
            <ListItemButton onClick={handleTCClick}>
              <ListItemIcon>
                <Assignment style={{ backgroundColor, color: textColor }} />
              </ListItemIcon>
              <ListItemText primary="Terms And Condtions" />
            </ListItemButton>
          )}

          {userType !== "SUBADMIN" && (
            <>
              <Accordion
                expanded={expanded === "panel7"}
                onChange={handleAccordionChange("panel7")}
                style={{ backgroundColor, color: textColor, boxShadow: "none" }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon style={{ color: textColor }} />}
                >
                  <Grid style={{ alignItems: "center", display: "flex" }}>
                    <ListItemIcon>
                      <SettingsIcon
                        style={{ backgroundColor, color: textColor }}
                      />
                    </ListItemIcon>
                    <ListItemText primary="Settings" />
                  </Grid>
                </AccordionSummary>
                <AccordionDetails>
                  <ListItemButton
                    onClick={() => handleSettingClick("IPin Setting")}
                  >
                    <ListItemText primary="IPin Setting" />
                  </ListItemButton>
                  {/* <ListItemButton onClick={() => handleReportClick('General Setting')}>
                                    <ListItemText primary="General Setting" />
                                </ListItemButton>
                                <ListItemButton onClick={() => handleReportClick('Blogs Updater')}>
                                    <ListItemText primary="Blogs Updater" />
                                </ListItemButton>
                                <ListItemButton onClick={() => handleReportClick('Send SMS')}>
                                    <ListItemText primary="Send SMS" />
                                </ListItemButton> */}
                </AccordionDetails>
              </Accordion>
              <Divider />
            </>
          )}

          <ListItemButton
            onClick={handleLogout} // Define handleLogout to log out the user
            sx={{
              mt: 2, // Top margin for separation
              mb: 2, // Optional bottom margin for extra spacing
              bgcolor: "error.main", // Optional: background color to highlight the logout button
              color: "white", // White text for contrast
              ":hover": {
                bgcolor: "error.dark", // Darker color on hover
              },
            }}
          >
            <ListItemIcon>
              <Logout_Icon style={{ color: "white" }} />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </List>
        <Box sx={{ flexGrow: 1 }} />

        {/* Logout button styled separately at the bottom */}
      </Drawer>
      {/* Floating Action Button for New Chat */}
      {/* <Box position="fixed" bottom={80} right={5} zIndex={1000}>
        <Tooltip title="Chat with Support">
          <Fab
            color="primary"
            onClick={checkChatAvailability}
            sx={{
              boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
              transition: "all 0.3s",
              ":hover": {
                transform: "scale(1.1)",
              },
            }}
          >
            <AddComment />
          </Fab>
        </Tooltip>
        Modal for Create Support Chat
        <Dialog
          open={openModal}
          onClose={() => setOpenModal(false)}
          PaperProps={{
            sx: {
              borderRadius: 4,
              p: 2,
              background: "linear-gradient(135deg, #ffffff, #e3f2fd)",
              boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
            },
          }}
        >
          <DialogTitle sx={{ fontWeight: "bold", color: "#1976d2" }}>
            <Box display="flex" alignItems="center" gap={1}>
              <ChatBubbleOutline color="primary" />
              Chat Service Availability
            </Box>
          </DialogTitle>

          <DialogContent>
            <Typography sx={{ mb: 1 }}>
              Our support chat is available from{" "}
              <strong>10:30 AM to 6:30 PM</strong>.
            </Typography>
            <Box display="flex" alignItems="center" gap={1}>
              {withinTime ? (
                <>
                  <Avatar sx={{ bgcolor: "#4caf50", width: 28, height: 28 }}>
                    <CheckCircleOutline fontSize="small" />
                  </Avatar>
                  <Typography color="success.main">
                    You're within the allowed time. Would you like to start a
                    chat?
                  </Typography>
                </>
              ) : (
                <>
                  <Avatar sx={{ bgcolor: "#f44336", width: 28, height: 28 }}>
                    <ErrorOutline fontSize="small" />
                  </Avatar>
                  <Typography color="error">
                    You're outside the service hours. Please try again later.
                  </Typography>
                </>
              )}
            </Box>
            {withinTime && (
              <Box mt={2}>
                <Typography variant="body2" mb={1}>
                  Select an existing ticket or start a new chat:
                </Typography>
                <Select
                  value={selectedTicketId}
                  onChange={(e) => setSelectedTicketId(e.target.value)}
                  displayEmpty
                  fullWidth
                  size="small"
                  sx={{ backgroundColor: "#fff", borderRadius: 2 }}
                >
                  <MenuItem value="">Start New Chat</MenuItem>
                  {ticketList.map((ticket) => (
                    <MenuItem key={ticket.id} value={ticket.id}>
                      {`${ticket.id} ${ticket.subject}`}
                    </MenuItem>
                  ))}
                </Select>
                ⚠️ Important Note to User
                <Typography
                  variant="caption"
                  color="warning.main"
                  mt={1}
                  display="block"
                  fontStyle="italic"
                >
                  * If you select a Ticket ID, you'll enter the chat for that
                  ticket, which may already be closed. To start a fresh chat
                  session, leave this blank.
                </Typography>
              </Box>
            )}
          </DialogContent>

          <DialogActions sx={{ justifyContent: "space-between", px: 3, pb: 2 }}>
            <Button
              onClick={() => setOpenModal(false)}
              variant="outlined"
              color="secondary"
              sx={{ borderRadius: 2, textTransform: "none" }}
            >
              Cancel
            </Button>

            <Tooltip
              title={
                !withinTime ? "Available only between 10:30 AM - 6:30 PM" : ""
              }
            >
              <span>
                <Button
                  onClick={() => {
                    setOpenModal(false);
                    handleGoToChat();
                  }}
                  variant="contained"
                  color="primary"
                  disabled={!withinTime}
                  sx={{
                    textTransform: "none",
                    borderRadius: 2,
                    fontWeight: "bold",
                    px: 3,
                  }}
                >
                  Start Chat
                </Button>
              </span>
            </Tooltip>
          </DialogActions>
        </Dialog>
      </Box> */}
    </Box>
  );
}
