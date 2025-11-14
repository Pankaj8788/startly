import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
  Navigate,
} from "react-router-dom";
import { Provider } from "react-redux"; // Import Provider from react-redux
import store from "./redux/store"; // Import your Redux store
import Layout from "./Layout";
import Aboutus from "./components/WebSite/Aboutus";
import SdListTable from "./components/Partner/SdList";
import MdlistTable from "./components/Partner/MdList";
import DlistTable from "./components/Partner/DList";
import RetailerlistTable from "./components/Partner/RetailerList";
import TechSupport from "./components/Partner/TechSupport";
import FixCommission from "./components/Compensetion/FixCommission";
import VariableCommission from "./components/Compensetion/VariableCommission";
import TicketHandling from "./components/Support/TicketHandlingSupport";
import SendSms from "./components/Setting/SendSms";
import GeneralSettings from "./components/Setting/GeneralSetting";
import Sprintnxt from "./components/Sprintnxt";
import OngoingTicket from "./components/Support/OngoingTicket";
import CloseTicket from "./components/Support/CloseTicket";
import PendingTicket from "./components/Support/PendingTicket";
import RBusTicketsBook from "./components/Services/BusTicketBook/RBusTicketsBook";
import DetailedBusComponent from "./components/Services/BusTicketBook/DetailedBusComponent";
import SetMpin from "./components/Login/SetMpin";
import SeatSelection from "./components/Services/BusTicketBook/SeatSelection";
import RRecharge from "./components/Services/RRecharge";
import GasCylinderBooking from "./components/Services/GasCylinderBooking";
import BroadBand from "./components/Services/BroadBand";
import LandLine from "./components/Services/LandLine";
import PostPaidRecharge from "./components/Services/PostPaidRecharge";
import RetailerServices from "./components/Services/RetailerServices";
import DthRecharge from "./components/Services/DthRecharge";
import RetailerWater from "./components/Services/RetailerWater";
import RPipedGas from "./components/Services/RPipedGas";
import RMuncipalTax from "./components/Services/RMuncipalTax";
import REducationFees from "./components/Services/REducationFees";
import RElectricity from "./components/Services/RElectricity";
import RPayLoanHouse from "./components/Services/RHouseRent";
import PassengerDetail from "./components/Services/TrainTicketBooking/PassengerDetail";
import EditUserID from "./components/Services/TrainTicketBooking/EditUserID";
import TrainTicketBooking from "./components/Services/TrainTicketBooking/TrainTicketBooking";
import Home from "./components/WebSite/Home";
import Dashboard from "./components/Dashboard/Dashboard";
import SignIn from "./components/WebSite/SignIn";
import Blogs from "./components/WebSite/Blogs";
import ContactUs from "./components/WebSite/ContactUs";
import Career from "./components/WebSite/Career";
import Gallery from "./components/WebSite/Gallery";
import Services from "./components/WebSite/Services";
import BlogsUploader from "../src/components/Setting/BlogsUploader";
import RCableTv from "./components/Services/RCableTv";
import CplistTable from "./components/Partner/CpList";
import ProtectedRoute from "./ProtectedRoute"; // Import the ProtectedRoute component
import Privacypolicy from "./components/WebSite/Privacypolicy";
import TermsandConditions from "./components/WebSite/TermsandConditions";
import Faq from "./components/WebSite/Faq";
import RefundandCancel from "./components/WebSite/RefundandCancel";
import TransactionFailed from "./components/Balance/TransactionFailed";
import PayInndOut from "./components/Balance/PayInAndOut";
import OurTeam from "./components/WebSite/OurTeam";
import UserProfile from "./components/Dashboard/UserProfile";
import SuccessPop from "./components/Balance/SuccessPopup";
import FailedPop from "./components/Balance/FailedPopup";
import UserCreationSuccessPopup from "./components/Partner/UserCreationSuccessPopup";
import UserCreationFailedPopup from "./components/Partner/UserCreationFailedPopup";
import SignInK from "./components/WebSite/SignInK";
import BankChargesTable from "./components/Partner/BankChargesTable";
import RetailerLoanPay from "./components/Services/RetailerLoanPay";
import RetailerMetro from "./components/Services/RetailerMetro";
import RetailerToll from "./components/Services/RetailerToll";
import Testpayin from "./components/Balance/testpayin";
import CPL from "./components/Partner/CPL";
import SDL from "./components/Partner/SDL";

// import Navbar from './components/Dashboard/Navbar';
import DeepLinkPage from "./components/Balance/deeplinkpage";
import MDL from "./components/Partner/MDL";
import ADL from "./components/Partner/ADL";
import RList from "./components/Partner/RList";
import APITable from "./components/Balance/APITable";
import TechS from "./components/Partner/TechS";
import NewKycVerification from "./components/Partner/NewKycVerification";
import NewFundTransfer from "./components/Balance/NewFundTransfer";
import WalletBalanceComponent from "./components/Balance/WalletBalanceComponent";
import NewPayout from "./components/Balance/NewPayout";
import NewAddBeneficiary from "./components/Balance/NewAddBeneficiary";
import NewReverseMoney from "./components/Balance/NewReverseMoney";
import NewBankCharges from "./components/Balance/NewBankCharges";
import Dashboard2 from "./components/Dashboard/Dashboard2";
import NewFixandVariableCom from "./components/Compensetion/NewFixandVariableCom";
// import NewPayIn from "./components/Reports/NewPayIn";

import NewPayOutReport from "./components/Reports/NewPayOutReport";
import PayBills from "./components/Services/PayBills";
import BookandBuy from "./components/Services/BookandBuy";
// import NewFundTReport from "./components/Reports/NewFTR";
import NewFTRTable from "./components/Reports/NewFTRTable";
import DeepPayout from "./components/Balance/DeepPayout";
import NewTransactionalReport from "./components/Reports/NewTransactionalReport";
import NewTransactionalTable from "./components/Reports/NewTransactionalTable";
import NewUserCashback from "./components/Reports/NewUserCashback";
import NewTransactionalHistoryR from "./components/Reports/NewTransactionalHistoryR";
import NewBalanceReqHis from "./components/Reports/NewBalanceReqHis";
import NewSurchargeReport from "./components/Reports/NewSurchargeReport";
import NewCommissionReport from "./components/Reports/NewCommissionReport";
import NewPaymentRequest from "./components/NewPaymentRequest";
import NewCreateTicket from "./components/NewCreateTicket";
import NewFundTransferTicket from "./components/Support/NewFundTransferTicket";
import NewUserCreation from "./components/Support/NewUserCreation";
import NewChangePSupport from "./components/Support/NewChangePSupport";
import MovieTicket from "./components/Services/MovieTicket";
import NewBlogUpdater from "./components/Setting/NewBlogUpdater";
import ChangeParentNew from "./components/Partner/ChangeParentNew";
import QRCodeComp from "./components/Balance/QRCodeComp";
import TransactionSuccess from "./components/Balance/TransactionSuccess";
import InsufficiantB from "./components/Balance/InsufficiantB";
import AddBeneSuccessPop from "./components/Balance/AddBeneSuccessPop";
import Successtoverify from "./components/Balance/Successtoverify";
import Failedtoverify from "./components/Balance/Failedtoverify";
import Failedtoaddbene from "./components/Balance/Failedtoaddbene";
import MoneyAddedSucc from "./components/Balance/MoneyAddedSucc";
import MoneyFailedtoAdd from "./components/Balance/MoneyFailedtoAdd";
import PayoutPopup from "./components/Balance/PayoutPopup";
import PayoutFailedPopup from "./components/Balance/PayoutFailedPopup";
import AccPresentPopup from "./components/Balance/AccPresentPopup";
import RetailerPieCharts from "./components/Dashboard/RetailerPieCharts";
import Dashboard3 from "./components/DashboardNew/DashboardLayoutAccount";
import UserNotExist from "./components/Balance/UserNotExist";
// import DashboardLayoutAccount from "./components/Reports/DashboardLayoutAccount";
import NewLandline from "./components/Services/NewLandline";
import CreditCard from "./components/Services/CreditCard";
// import NewElectricity from "./components/Services/NewElectricity";
import RegisterComplaint from "./components/Services/RegisterComplaint";
import ComplaintInvoice from "./components/Services/ComplaintInvoice";
import AllVirtualAcc from "./components/VirtualAccount/AllVirtualAcc";
import VirtualAccReqList from "./components/VirtualAccount/VirtualAccReqList";
import VirtualTrans from "./components/VirtualAccount/VirtaulTrans";
import HierarchyTrans from "./components/VirtualAccount/HierarchyTrans";
import QRCode from "./components/VirtualAccount/QRCode";
import BillInvoicePopup from "./components/Services/BillInvoicePopup";
import NewElectricity from "./components/Services/NewElectricity";
import CompalaintRegistration from "./components/Services/CompalaintRegistration";
import AddMoneyNew from "./components/Balance/AddMoneyNew";
import DeleteBeneficiarySucc from "./components/Balance/DeleteBeneficiarySucc";
import DeleteBeneficiaryFail from "./components/Balance/DeleteBeneficiaryFail";
import IpinModal from "./components/IpaisaMpin/IpinModal";
import LandingPage2 from "./components/IpaisaMpin/LandingPage2";
import ResetPassword2 from "./components/IpaisaMpin/ResetMpin2";
import ForgotPin2 from "./components/IpaisaMpin/ForgotPin2";
import SetPassword2 from "./components/IpaisaMpin/SetIPMpin2";
import ChangeIPin from "./components/IpaisaMpin/ChangeIPin";
import Payout from "./components/Balance/Payout";
import { CCBillPayList } from "./components/Services/CCBillPayList";
import PayoutReportInvoice from "./components/Reports/PayoutReportInvoice";
import SvgImageComponent from "./components/SvgImageComponent";
import BeneChargesTable from "./components/Partner/BeneCharges";
import ComplaintRegisFail from "./components/Services/ComplaintRegisFail";
import PayinReportInvoice from "./components/Reports/PayinReportInvoice";
import DebitTransactionInvoice from "./components/Reports/DebitTransactionInvoice";
import BeneficiaryReport from "./components/Reports/BeneficiaryReport";
import PendingRefundReport from "./components/Reports/PendingRefundReport";
import ReverseMoneyReports from "./components/Balance/ReverseMoneyReports";
import ReverseMoneySucc from "./components/Balance/ReverseMoneySucc";
import ReverseMoneyFail from "./components/Balance/ReverseMoneyFail";
import DateSelectorandSearch from "./components/Reports/DateSelectorandSearch";
import DeletedUserTable from "./components/Reports/DeletedUserTable";
import PaySuccess from "./components/Balance/PaySuccess";
import DirectFTR from "./components/Balance/DirectFTR";
import DeepLinkClientReg from "./components/Balance/DeepLinkClientReg";
import PayoutChecker from "./components/Balance/PayoutChecker";
import PayinHierarchywise from "./components/Reports/PayinHierarchywise";
import PayoutHierarchywise from "./components/Reports/PayoutHierarchywise";
import HierarchyReport from "./components/Reports/HierarchyReport/HierarchyReport";
import CardandBarChart from "./components/Reports/CardandBarChart";
import HiePayInInvoice from "./components/Reports/HierarchyReport/HiePayInInvoice";
import HiePayoutInvoice from "./components/Reports/HierarchyReport/HiePayoutInvoice";
import CompeletedTrans from "./components/Reports/CompeletedTrans";
import CompletedTransInvoice from "./components/Reports/CompletedTransInvoice";
import MainPayout from "./components/Balance/MainPayout/MainPayout";
import PaymentMethodChangeEvent from "./components/Balance/PaymentMethodChangeEvent";
import CardChargesTable from "./components/Partner/CardChargesTable";
import PayinServices from "./components/SerivceHandler/Payin/PayinServices";
import Greeting from "./components/FinalDashboard/Greeting";
import Cards from "./components/FinalDashboard/Cards";
import Records from "./components/FinalDashboard/Records";
import TotalBalanceChart from "./components/FinalDashboard/TotalBalanceChart";
import PerformanceGraph from "./components/FinalDashboard/PerformanceGraph";
import MyCards from "./components/FinalDashboard/MyCards";
import DashboardFinal from "./components/FinalDashboard/DashboardFinal";
import AllRazorPayQRList from "./components/RazorPayQrCode/AllRazorPayQRList";
import RazorPayQRCode from "./components/RazorPayQrCode/RazorPayQRCode";
import RetailerServicesNew from "./components/NewServices/RetailerServicesNew";
import PartnerCommissionReports from "./components/Reports/PartnerCommissionReports";
import RazorPayQrTrans from "./components/RazorPayQrCode/RazorPayQrTrans";
import RazorHierarchyTrans from "./components/RazorPayQrCode/RazorHierarchyTrans";
import RazorPayQRReqList from "./components/RazorPayQrCode/RazorPayQRReqList";

import RetailerTotalServices from "./components/FinalDashboard/RetailerTotalServices";
import RetailersPerformanceGraph from "./components/FinalDashboard/RetailersPerformanceGraph";
import TicketTable from "./components/TicketTable";
import CreditHierarchyPays from "./components/Services/CreditHierarchyPays";
import CMSLogin from "./components/Login/CMSLogin";
import CMSSignUp from "./components/Login/CMSSignUp";
import AdminChargeBackReports from "./components/ChargeBack/AdminChargeBackReports";
import RetailerCards from "./components/FinalDashboard/RetailerCards";
import RetailerChargeBackReports from "./components/ChargeBack/RetailerChargeBackReports";
import Redirectmp from "./components/Reports/redirectmp";
import Cashdrop from "./components/CMS/CashDrops/Cashdrop";
import Form1 from "./components/CMS/CashDrops/Form1";
import Form2 from "./components/CMS/CashDrops/Form2";
import Form3 from "./components/CMS/CashDrops/Form3";
import StepperComponent from "./components/CMS/CashDrops/StepperComponent";
import Report from "./components/CMS/Reports/Report";
import Agreement from "./components/Agreements/Agreement";
import UserServiceManagement from "./components/SerivceHandler/UserServiceManagement";
import setupInterceptor from "./setupInterceptor";
import AddSubAdmin from "./components/Partner/SubADMIN/AddSubAdmin";
import SubAdminList from "./components/Partner/SubADMIN/SubAdminList";
import UpdateSubAdmin from "./components/Partner/SubADMIN/UpdateSubAdmin";
import HieFTRInvoice from "./components/Reports/HierarchyReport/HieFTRInvoice";
import ToggleActivation from "./components/FinalDashboard/ToggleActivation";
import NewPayBills from "./components/Services/NewPayBills";
import TransactionsHistory from "./components/Services/TransactionsHistory";
import NewWindowPG from "./components/Balance/NewWindowPG";
import PaymentStatusPage from "./components/PaymentStatus/PaymentStatusPage";
import AddMoneyNewCopy from "./components/Balance/AddMoneyNewCopy";
import NewFundTReport from "./components/Reports/FundTransfer/NewFundTReport";
import TotalPayinReport from "./components/Reports/HierarchyReport/TotalPayinReport";
import SuperDistributors from "./components/Partner/commmonPartner/CommonPartner";
import MobileNumberInput from "./components/Partner/MobileNumberInput";
import CommonPartner from "./components/Partner/commmonPartner/CommonPartner";
import NewPayIn from "./components/Reports/PayIn/NewPayIn";
import DeviceInfo from "./DeviceInfo";
import MerchantReg from "./components/CMS/MerchantReg";
import MerchantStepper from "./components/CMS/MerchantStepper";
import UserReverseMoneyReport from "./components/Balance/UserReverseMoneyReport";
import HotelBooking from "./components/retailerservicespages/HotelBooking/HotelBooking";
import PayoutCheckCharges from "./components/Balance/PayoutCheckCharges";
import CmsCapture from "./components/CMS/CmsCapture";
import HotelLanding from "./components/retailerservicespages/HotelBooking/HotelLanding";
import HeirarchyUsers from "./HeirarchyUsers";
import UserHieTable from "./components/Partner/commmonPartner/UserHieTable";
import SetPayoutLimit from "./components/Balance/SetPayoutLimit";
import UserHierarchyPage from "./components/Partner/commmonPartner/UserHierarchyPage";
import HierarchyTable from "./components/Partner/commmonPartner/HierarchyTable";
import DeskCard from "./components/DeskCard";
import ChatComponent from "./components/SupportChat/ChatComponent";
import LandingPage from "./components/CMS/LandingPage.jsx/LandingPage";
import BookingHotel from "./components/retailerservicespages/HotelBooking/BookingHotel";
import BusTicketBooking from "./components/Services/BusServices/BusTicketBooking";
import BusBookingLanding from "./components/Services/BusServices/BusBookingLanding";
import BusBookingForm1 from "./components/Services/BusServices/BusBookingform1";
import { BookingProvider } from "./components/retailerservicespages/HotelBooking/BookingContext";
import CollectCash from "./components/CMS/LandingPage.jsx/CollectCash";
import Utility from "./components/Reports/Utility";
import HotelBookingReport from "./components/Reports/Bookings/HotelBookingReport";
import CashWithdrawl from "./components/CMS/LandingPage.jsx/CashWithdrawl";
import BusResults from "./components/Services/BusServices/BusResults";
import CashDeposit from "./components/CMS/CashDeposit";
import AdminTermsAndConditions from "./components/Assets/AdminTermsAndConditions";
import UserDetailsForm from "./components/Services/BusServices/UserDetailsForm";
import CmsApprovelLists from "./components/CMS/CmsApprovelLists";
import FareSummary from "./components/Services/BusServices/FareSummary";
import CMSTxnReports from "./components/CMS/Reports/CMSTxnReports";
import BusTransactionReport from "./components/Services/BusServices/BusTransactionReport";
import BookingConfirmedDetails from "./components/Services/BusServices/BookingConfirmedDetails";
import BusCancellationReports from "./components/Services/BusServices/BusCancellationReports";
import CMSPartners from "./components/Partner/CMSPartners";
import CreateNewChatSession from "./components/SupportChat/CreateNewChatSession";
import FileUploadComponent from "./components/CMS/FileUploadComponent";
import AadhaarPay from "./components/CMS/LandingPage.jsx/AadhaarPay";
import Flights1 from "./components/retailerservicespages/FlightBooking/Flights1";
import OneWay from "./components/retailerservicespages/FlightBooking/OneWay";
import BookingDetails from "./components/retailerservicespages/FlightBooking/BookingDetails";
import RoundTrip from "./components/retailerservicespages/FlightBooking/RoundTrip";
import BookingComponent from "./components/retailerservicespages/FlightBooking/BookingComponent";
import RoundBookingDetails from "./components/retailerservicespages/FlightBooking/RoundTrip/RoundBookingDetails";
// import MultiCity from "./components/retailerservicespages/FlightBooking/MultiCity/MultiCity";
import GetAllCMSCommission from "./components/CMS/GetAllCMSCommission";
import Unauthorized from "./components/Unauthorized";
import MultiFlightResults from "./components/retailerservicespages/FlightBooking/MultiFlightResults";
import FtrRemarks from "./components/Assets/FtrRemarks";
import FlightBookingDetails from "./components/retailerservicespages/FlightBooking/FlightBookingDetails";
import RoundBooking from "./components/retailerservicespages/FlightBooking/RoundBooking";
import ApprovalPayout from "./components/Balance/ApprovalPayout";
import ManuallyApprovedTxnReport from "./components/Reports/ManuallyApprovedTxnReport";
import ManuallyPayoutTxn from "./components/Reports/ManuallyPayoutTxn";
import MultiCity from "./components/retailerservicespages/FlightBooking/MultiCity/MultiCity";
import BookingForm from './components/retailerservicespages/HotelBooking/BookingForm';
import HotelList from './components/retailerservicespages/HotelBooking/HotelList';
import PrivacyPolicy from "./components/MobilePrivacyPolicy/PrivacyPolicy";
import Policies from "./components/MobilePrivacyPolicy/Policies";
import TermsAndConditions from "./components/MobilePrivacyPolicy/TermsAndConditions";
import GenerateStaticDynamicQR from "./components/GenerateQRCode/GenerateStaticDynamicQR";
import AllStaticQRList from "./components/GenerateQRCode/AllStaticQRList";
import ApplySetuQR from "./components/Dashboard/ApplySetuQR";
import StaticQRTransactions from "./components/Reports/StaticQRTransactions";
import UserMasterTransaction from "./components/Reports/UserMasterTransaction";
import AllStaticQRTransaction from "./components/Reports/AllStaticQRTransaction";
import TotalStaticQRReport from "./components/Reports/HierarchyReport/TotalStaticQRReport";
import { AddBeneficiaryAll } from "./components/Balance/AddBeneficiaryAll";
//STARTLY WEBSITE
import SHeader from "./components/Startlyweb/SHeader";
import SFooter from "./components/Startlyweb/SFooter";
import LandingPagestartly from './components/Startlyweb/Website/LandingPagestartly';
import Privacypolicystartly from "./components/Startlyweb/Policies/Privacypolicystartly";
import Tearmsandconditionstartly from './components/Startlyweb/Policies/Tearmsandconditionstartly';
import Refundpolicystartly from './components/Startlyweb/Policies/Refundpolicystartly';
function App() {
  const navigate = useNavigate();
  const userType = sessionStorage.getItem("uType");

  // Set up the interceptor when the app initializes
  useEffect(() => {
    setupInterceptor(navigate); // Pass navigate to the interceptor setup
  }, [navigate]);
  return (
    <BookingProvider>
      <Provider store={store}>
        {/* <Router> */}
        <Layout>
          <Routes>
            <Route path="/" element={<LandingPagestartly />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/deskcard" element={<DeskCard />} />
            <Route path="/unauthorized" element={<Unauthorized />} />
            {/* <Route path="/signin" element={<CMSLogin />} /> */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <DashboardFinal />
                </ProtectedRoute>
              }
            />
            {/* policy */}
            <Route path="/privacypolicystartly" element={<Privacypolicystartly />} />
            <Route path="/tearmsandconditionstartly" element={<Tearmsandconditionstartly />} />
            <Route path="/refundpolicystartly" element={<Refundpolicystartly />} />
            <Route path="/mobilecheck" element={<MobileNumberInput />} />
            <Route path="/aboutus" element={<Aboutus />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/contactus" element={<ContactUs />} />
            <Route path="/career" element={<Career />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/ourteam" element={<OurTeam />} />
            <Route path="/services" element={<Services />} />
            <Route path="/deeplinkpage/*" element={<DeepLinkPage />} />
            <Route path="/deeplinkpayout/*" element={<DeepPayout />} />
            <Route path="/deviceinfo" element={<DeviceInfo />} />
            <Route
              path="/getallcmscommission"
              element={
                userType === "ADMIN" ? (
                  <GetAllCMSCommission />
                ) : (
                  <Navigate to="/unauthorized" replace />
                )
              }
            />
            <Route
              path="/merchantreg"
              element={
                <ProtectedRoute>
                  <MerchantReg />
                </ProtectedRoute>
              }
            />
            <Route
              path="/merchantfileup"
              element={
                <ProtectedRoute>
                  <FileUploadComponent />
                </ProtectedRoute>
              }
            />
            <Route
              path="/cmsapprovelrequest"
              element={
                <ProtectedRoute>
                  <CmsApprovelLists />
                </ProtectedRoute>
              }
            />
            <Route
              path="/CMSTxnReports"
              element={
                <ProtectedRoute>
                  <CMSTxnReports />
                </ProtectedRoute>
              }
            />
            <Route
              path="/merchantstep"
              element={
                <ProtectedRoute>
                  <MerchantStepper />
                </ProtectedRoute>
              }
            />
            <Route
              path="/collectcash"
              element={
                <ProtectedRoute>
                  <CollectCash />
                </ProtectedRoute>
              }
            />
            <Route
              path="/hotelbookingreport"
              element={
                <ProtectedRoute>
                  <HotelBookingReport />
                </ProtectedRoute>
              }
            />

            {/* Footer */}
            <Route path="/privacypolicy" element={<Privacypolicy />} />
            <Route path="/faq" element={<Faq />} />
            <Route
              path="/CancellationandRefund"
              element={<RefundandCancel />}
            />
            <Route
              path="/termsandconditions"
              element={<TermsandConditions />}
            />
            <Route
              path="/iPaisaQRCode"
              element={
                <ProtectedRoute>
                  <QRCodeComp />
                </ProtectedRoute>
              }
            />
            <Route
              path="/DateSelectorandSearchComp"
              element={<DateSelectorandSearch />}
            />
            <Route path="/loader" element={<SvgImageComponent />} />
            <Route
              path="/userprofile"
              element={
                <ProtectedRoute>
                  <UserProfile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/applyForPinnacleQR"
              element={
                <ProtectedRoute>
                  <ApplySetuQR />
                </ProtectedRoute>
              }
            />

            <Route
              path="/staticQRTxn"
              element={
                <ProtectedRoute>
                  <StaticQRTransactions />
                </ProtectedRoute>
              }
            />
            {/* <Route path="/navbar" element={<Navbar/>} /> */}

            {/* CMS Projects */}

            <Route
              path="/Cashdrop"
              element={
                <ProtectedRoute>
                  <Cashdrop />
                </ProtectedRoute>
              }
            />
            <Route
              path="/cmslanding"
              element={
                <ProtectedRoute>
                  <LandingPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/cashwithdrawal"
              element={
                <ProtectedRoute>
                  <CashWithdrawl />
                </ProtectedRoute>
              }
            />
            <Route
              path="/AadhaarPay"
              element={
                <ProtectedRoute>
                  <AadhaarPay />
                </ProtectedRoute>
              }
            />
            <Route path="/Form1" element={<Form1 />} />
            <Route path="/Form2" element={<Form2 />} />
            <Route path="/Form3" element={<Form3 />} />
            <Route path="/StepperComponent" element={<StepperComponent />} />
            <Route path="/Report" element={<Report />} />
            <Route
              path="/cmscapture"
              element={
                <ProtectedRoute>
                  <CmsCapture />
                </ProtectedRoute>
              }
            />
            <Route
              path="/hotellanding"
              element={
                <ProtectedRoute>
                  <HotelLanding />
                </ProtectedRoute>
              }
            />
            <Route
              path="/hierarchyusers"
              element={
                <ProtectedRoute>
                  <HeirarchyUsers />
                </ProtectedRoute>
              }
            />
            <Route
              path="/UserHieTable"
              element={
                <ProtectedRoute>
                  <UserHieTable />
                </ProtectedRoute>
              }
            />
            <Route path="/bookinghotel" element={<BookingHotel />} />
            {/* <Route path="/UserHieTable" element={<UserHierarchyPage />} />
          <Route path="/HierarchyTable" element={<HierarchyTable />} /> */}
            <Route
              path="/SetPayoutLimit"
              element={
                <ProtectedRoute>
                  <SetPayoutLimit />
                </ProtectedRoute>
              }
            />
            {/* All Payments Invoice Reports */}
            <Route
              path="/PayinReportInvoice"
              element={<PayinReportInvoice />}
            />
            <Route
              path="/PayOutReportsInvoice"
              element={<PayoutReportInvoice />}
            />
            <Route
              path="/DebitTransactionInvoice"
              element={<DebitTransactionInvoice />}
            />
            <Route
              path="/HierarchyPayinInvoice"
              element={<HiePayInInvoice />}
            />
            <Route path="/HieFTRInvoice" element={<HieFTRInvoice />} />
            <Route
              path="/HierarchyPayoutInvoice"
              element={<HiePayoutInvoice />}
            />
            <Route
              path="/CompletedTransInvoice"
              element={<CompletedTransInvoice />}
            />
            <Route
              path="/rflightbook"
              element={
                <ProtectedRoute>
                  <Flights1 />
                </ProtectedRoute>
              }
            />
            <Route
              path="/one-way-flights-details"
              element={
                <ProtectedRoute>
                  <OneWay />
                </ProtectedRoute>
              }
            />
            {/* <Route
              path="/round-trip-flights-details"
              element={
                <ProtectedRoute>
                  <RoundTrip />
                </ProtectedRoute>
              }
            /> */}
            <Route
              path="/booking-details"
              element={
                <ProtectedRoute>
                  <BookingDetails />
                </ProtectedRoute>
              }
            />

            <Route
              path="/round-booking-details"
              element={
                <ProtectedRoute>
                  <RoundBookingDetails />
                </ProtectedRoute>
              }
            />
            {/* <Route
              path="/multi-city-flights-details"
              element={
                <ProtectedRoute>
                  <MultiCity />
                </ProtectedRoute>
              }
            /> */}
            {/* All Success and Failed Popups */}

            <Route path="/successpop" element={<SuccessPop />} />
            <Route path="/failedpop" element={<FailedPop />} />
            <Route path="/transationSuccess" element={<TransactionSuccess />} />
            <Route path="/transactionfailed" element={<TransactionFailed />} />
            <Route path="/insufficientbalance" element={<InsufficiantB />} />
            <Route path="/AddBenePop" element={<AddBeneSuccessPop />} />
            <Route path="/successtoverify" element={<Successtoverify />} />
            <Route path="/failedtoverify" element={<Failedtoverify />} />
            <Route path="/failedtoaddbene" element={<Failedtoaddbene />} />
            <Route path="/MoneyAddedSuccess" element={<MoneyAddedSucc />} />
            <Route path="/MoneyAddedFailed" element={<MoneyFailedtoAdd />} />
            <Route path="/PayoutSuccess" element={<PayoutPopup />} />
            <Route path="/PayoutFailed" element={<PayoutFailedPopup />} />
            <Route
              path="/AccountisPresentPopup"
              element={<AccPresentPopup />}
            />
            <Route path="/PaySuccess" element={<PaySuccess />} />
            <Route path="/ReverseMoneySuccess" element={<ReverseMoneySucc />} />
            <Route path="/ReverseMoneyFailure" element={<ReverseMoneyFail />} />
            <Route path="/successpop" element={<SuccessPop />} />
            <Route path="/failedpop" element={<FailedPop />} />
            <Route
              path="/usercreationsuccess"
              element={<UserCreationSuccessPopup />}
            />
            <Route
              path="/usercreationfailed"
              element={<UserCreationFailedPopup />}
            />
            <Route path="/UserNotExist" element={<UserNotExist />} />
            <Route path="/ComplaintFailure" element={<ComplaintRegisFail />} />
            <Route path="/benecharges" element={<BeneChargesTable />} />
            <Route path="/cardcharges" element={<CardChargesTable />} />
            <Route path="/generateqr" element={<GenerateStaticDynamicQR />} />
            <Route path="/allstaticqrlist" element={<AllStaticQRList />} />
            {/* <Route path="/transactionsuccess" element={<TransactionSuccessFull/>} /> */}

            {/* Final Dashboard */}
            <Route path="/Greeting" element={<Greeting />} />
            <Route path="/ToggleActivation" element={<ToggleActivation />} />
            <Route path="/Cards" element={<Cards />} />
            <Route path="/Records" element={<Records />} />
            <Route
              path="/TotalBalanceChart"
              element={
                <ProtectedRoute>
                  <TotalBalanceChart />
                </ProtectedRoute>
              }
            />
            <Route path="/PerformanceGraph" element={<PerformanceGraph />} />
            <Route
              path="/RetailersTotalServices"
              element={<RetailerTotalServices />}
            />
            <Route
              path="/RetailersPerformanceGraph"
              element={<RetailersPerformanceGraph />}
            />
            <Route path="/RetailerCards" element={<RetailerCards />} />
            {/* <Route path="/MyCards" element={<MyCards />} /> */}

            {/* Partners */}

            <Route
              path="/cplist"
              element={
                <ProtectedRoute>
                  <CommonPartner />
                </ProtectedRoute>
              }
            />
            <Route
              path="/sdlist"
              element={
                <ProtectedRoute>
                  <CommonPartner />
                </ProtectedRoute>
              }
            />
            <Route
              path="/sdlistnew"
              element={
                <ProtectedRoute>
                  <SuperDistributors />
                </ProtectedRoute>
              }
            />
            <Route
              path="/mdlist"
              element={
                <ProtectedRoute>
                  <CommonPartner />
                </ProtectedRoute>
              }
            />
            <Route
              path="/adlist"
              element={
                <ProtectedRoute>
                  <CommonPartner />
                </ProtectedRoute>
              }
            />
            <Route
              path="/retailer"
              element={
                <ProtectedRoute>
                  <CommonPartner />
                </ProtectedRoute>
              }
            />
            <Route
              path="/techsupport"
              element={
                <ProtectedRoute>
                  <TechSupport />
                </ProtectedRoute>
              }
            />
            <Route
              path="/requestpaymentissue"
              element={
                <ProtectedRoute>
                  <NewPaymentRequest />
                </ProtectedRoute>
              }
            />
            <Route
              path="/kycverification"
              element={
                <ProtectedRoute>
                  <NewKycVerification />
                </ProtectedRoute>
              }
            />
            <Route
              path="/changeparent"
              element={
                <ProtectedRoute>
                  <ChangeParentNew />
                </ProtectedRoute>
              }
            />

            {/* New Partners Table but Note:  it is not Live */}
            <Route path="/ChannelPartners" element={<CPL />} />
            <Route path="/SuperDistributors" element={<SDL />} />
            <Route path="/MasterDistributors" element={<MDL />} />
            <Route path="/AreaDistributors" element={<ADL />} />
            <Route path="/Retailers" element={<RList />} />
            <Route
              path="/CMSPartners"
              element={
                <ProtectedRoute>
                  <CMSPartners />
                </ProtectedRoute>
              }
            />
            <Route
              path="/TechSupportNew"
              element={
                <ProtectedRoute>
                  <TechS />
                </ProtectedRoute>
              }
            />

            {/* Reports */}

            <Route
              path="/FundTransferReports"
              element={
                <ProtectedRoute>
                  <NewFundTReport />
                </ProtectedRoute>
              }
            />
            <Route
              path="/TransactionalReport"
              element={
                <ProtectedRoute>
                  <NewTransactionalReport />
                </ProtectedRoute>
              }
            />
            <Route
              path="/TransactionalHistory"
              element={
                <ProtectedRoute>
                  <NewTransactionalHistoryR />
                </ProtectedRoute>
              }
            />
            <Route
              path="/commissionreport"
              element={
                <ProtectedRoute>
                  <NewCommissionReport />
                </ProtectedRoute>
              }
            />
            <Route
              path="/surchargereport"
              element={
                <ProtectedRoute>
                  <NewSurchargeReport />
                </ProtectedRoute>
              }
            />
            <Route
              path="/balReqHisReport"
              element={
                <ProtectedRoute>
                  <NewBalanceReqHis />
                </ProtectedRoute>
              }
            />
            <Route
              path="/userCashbackReport"
              element={
                <ProtectedRoute>
                  <NewUserCashback />
                </ProtectedRoute>
              }
            />
            <Route
              path="/fixCommission"
              element={
                <ProtectedRoute>
                  <FixCommission />
                </ProtectedRoute>
              }
            />
            <Route
              path="/variablecommission"
              element={
                <ProtectedRoute>
                  <VariableCommission />
                </ProtectedRoute>
              }
            />
            <Route
              path="/pendingreports"
              element={
                <ProtectedRoute>
                  <PendingRefundReport />
                </ProtectedRoute>
              }
            />
            <Route
              path="/userdropdown"
              element={
                <ProtectedRoute>
                  <HierarchyReport />
                </ProtectedRoute>
              }
            />
            <Route
              path="/benereport"
              element={
                <ProtectedRoute>
                  <BeneficiaryReport />
                </ProtectedRoute>
              }
            />
            <Route path="/redirectmp" element={<Redirectmp />} />

            <Route
              path="/PayinHierarchywise"
              element={<PayinHierarchywise />}
            />
            <Route
              path="/PayoutHierarchywise"
              element={<PayoutHierarchywise />}
            />
            <Route path="/TotalPayout" element={<CardandBarChart />} />
            <Route
              path="/TotalPayin"
              element={
                <ProtectedRoute>
                  <TotalPayinReport />
                </ProtectedRoute>
              }
            />
            <Route
              path="/TotalStaticQRReport"
              element={
                <ProtectedRoute>
                  <TotalStaticQRReport />
                </ProtectedRoute>
              }
            />

            <Route
              path="/payinndout"
              element={
                <ProtectedRoute>
                  <PayInndOut />
                </ProtectedRoute>
              }
            />
            <Route
              path="/testpayin"
              element={
                <ProtectedRoute>
                  <Testpayin />
                </ProtectedRoute>
              }
            />
            <Route
              path="/payinreport"
              element={
                <ProtectedRoute>
                  <NewPayIn />
                </ProtectedRoute>
              }
            />
            <Route
              path="/payoutreport"
              element={
                <ProtectedRoute>
                  <NewPayOutReport />
                </ProtectedRoute>
              }
            />
            <Route
              path="/mastertransactions"
              element={
                <ProtectedRoute>
                  <UserMasterTransaction />
                </ProtectedRoute>
              }
            />
            <Route
              path="/allstaticqrtrans"
              element={
                <ProtectedRoute>
                  <AllStaticQRTransaction />
                </ProtectedRoute>
              }
            />
            <Route
              path="/ManuallyApprovedTxnReport"
              element={
                <ProtectedRoute>
                  <ManuallyApprovedTxnReport />
                </ProtectedRoute>
              }
            />
            <Route
              path="/ManuallyPayoutTxn"
              element={
                <ProtectedRoute>
                  <ManuallyPayoutTxn />
                </ProtectedRoute>
              }
            />
            <Route
              path="/deletedusertable"
              element={
                <ProtectedRoute>
                  <DeletedUserTable />
                </ProtectedRoute>
              }
            />
            <Route
              path="/NewFTRTable"
              element={
                <ProtectedRoute>
                  <NewFTRTable />
                </ProtectedRoute>
              }
            />
            <Route
              path="/NewTransactionalTable"
              element={
                <ProtectedRoute>
                  <NewTransactionalTable />
                </ProtectedRoute>
              }
            />
            <Route
              path="/ReverseMoneyReports"
              element={
                <ProtectedRoute>
                  <ReverseMoneyReports />
                </ProtectedRoute>
              }
            />
            <Route
              path="/UserReverseMoneyReport"
              element={
                <ProtectedRoute>
                  <UserReverseMoneyReport />
                </ProtectedRoute>
              }
            />
            <Route path="/DeepLinkClientReg" element={<DeepLinkClientReg />} />
            <Route path="/PayoutChecker" element={<PayoutChecker />} />
            <Route path="/payinservices" element={<PayinServices />} />
            <Route
              path="/userservicemanagement"
              element={
                <ProtectedRoute>
                  <UserServiceManagement />
                </ProtectedRoute>
              }
            />
            <Route
              path="/CompletedTransactions"
              element={
                <ProtectedRoute>
                  <CompeletedTrans />
                </ProtectedRoute>
              }
            />
            <Route
              path="/PartnerCommissionReports"
              element={<PartnerCommissionReports />}
            />

            {/* Balance */}
            <Route
              path="/directftr"
              element={
                <ProtectedRoute>
                  <DirectFTR />
                </ProtectedRoute>
              }
            />
            <Route
              path="/fundtransfer"
              element={
                <ProtectedRoute>
                  <NewFundTransfer />
                </ProtectedRoute>
              }
            />
            <Route
              path="/SetPayoutCharges"
              element={
                <ProtectedRoute>
                  <PayoutCheckCharges />
                </ProtectedRoute>
              }
            />
            <Route
              path="/APITable"
              element={
                <ProtectedRoute>
                  <APITable />
                </ProtectedRoute>
              }
            />
            <Route
              path="/reversemoney"
              element={
                <ProtectedRoute>
                  <NewReverseMoney />
                </ProtectedRoute>
              }
            />
            <Route
              path="/addmoney"
              element={
                <ProtectedRoute>
                  <AddMoneyNewCopy />
                </ProtectedRoute>
              }
            />
            <Route
              path="/addmoneyr"
              element={
                <ProtectedRoute>
                  <PaymentMethodChangeEvent />
                </ProtectedRoute>
              }
            />
            <Route
              path="/payout"
              element={
                <ProtectedRoute>
                  <NewPayout />
                </ProtectedRoute>
              }
            />
            <Route
              path="/payoutn"
              element={
                <ProtectedRoute>
                  <MainPayout />
                </ProtectedRoute>
              }
            />
            <Route
              path="/addBeneficiary"
              element={
                <ProtectedRoute>
                  <AddBeneficiaryAll />
                </ProtectedRoute>
              }
            />
            <Route
              path="/bankcharges"
              element={
                <ProtectedRoute>
                  <BankChargesTable />
                </ProtectedRoute>
              }
            />
            <Route
              path="/WalletBalance"
              element={
                <ProtectedRoute>
                  <WalletBalanceComponent />
                </ProtectedRoute>
              }
            />
            <Route path="/NewBankCharges" element={<NewBankCharges />} />
            <Route
              path="/NewFixandVariable"
              element={<NewFixandVariableCom />}
            />

            {/* Agreements */}

            <Route path="/Agreement" element={<Agreement />} />

            {/* Sub ADMIN */}
            <Route path="/AddSubAdmin" element={<AddSubAdmin />} />
            <Route path="/SubAdminList" element={<SubAdminList />} />
            <Route path="/UpdateSubAdmin" element={<UpdateSubAdmin />} />

            {/* Charge Back */}

            <Route
              path="/ChargeBackAllotement"
              element={
                <ProtectedRoute>
                  <AdminChargeBackReports />
                </ProtectedRoute>
              }
            />
            <Route
              path="/ChargeBackReports"
              element={
                <ProtectedRoute>
                  <RetailerChargeBackReports />
                </ProtectedRoute>
              }
            />

            {/* Supports */}

            <Route
              path="/createticket"
              element={
                <ProtectedRoute>
                  <NewCreateTicket />
                </ProtectedRoute>
              }
            />
            <Route
              path="/fundtransferticket"
              element={
                <ProtectedRoute>
                  <NewFundTransferTicket />
                </ProtectedRoute>
              }
            />
            <Route
              path="/usercreationticket"
              element={
                <ProtectedRoute>
                  <NewUserCreation />
                </ProtectedRoute>
              }
            />
            <Route
              path="/tickethandling"
              element={
                <ProtectedRoute>
                  <TicketHandling />
                </ProtectedRoute>
              }
            />
            <Route
              path="/ongoingticket"
              element={
                <ProtectedRoute>
                  <OngoingTicket />
                </ProtectedRoute>
              }
            />
            <Route
              path="/closeticket"
              element={
                <ProtectedRoute>
                  <CloseTicket />
                </ProtectedRoute>
              }
            />
            <Route
              path="/pendingticket"
              element={
                <ProtectedRoute>
                  <PendingTicket />
                </ProtectedRoute>
              }
            />
            <Route
              path="/TicketHistory"
              element={
                <ProtectedRoute>
                  <TicketTable />
                </ProtectedRoute>
              }
            />

            {/* Setting */}

            <Route
              path="/sendsms"
              element={
                <ProtectedRoute>
                  <SendSms />
                </ProtectedRoute>
              }
            />
            <Route
              path="/generalsetting"
              element={
                <ProtectedRoute>
                  <GeneralSettings />
                </ProtectedRoute>
              }
            />
            <Route path="/mpinlanding" element={<LandingPage2 />} />
            <Route path="/setipaisampin" element={<SetPassword2 />} />
            <Route path="/resetipaisampin" element={<ResetPassword2 />} />
            <Route path="/forgotipaisampin" element={<ForgotPin2 />} />
            <Route path="/ipinmodal" element={<IpinModal />} />
            <Route path="/changeipin" element={<ChangeIPin />} />
            <Route
              path="/SetMpin"
              element={
                <ProtectedRoute>
                  <SetMpin />
                </ProtectedRoute>
              }
            />

            {/* Retailer Services */}

            <Route
              path="/RetailerServicesNew"
              element={
                <ProtectedRoute>
                  <RetailerServicesNew />
                </ProtectedRoute>
              }
            />
            {/* <Route path="/NewElectricity" element={<NewElectricity2 />} />
          <Route path="/NewTV" element={<NewTVRecharge />} />
          <Route path="/NewWaterBill" element={<NewWaterBill />} />
          <Route path="/NewGasBilling" element={<NewGasBilling />} />
          <Route path="/NewBookCylinder" element={<NewBookCylinder />} />
          <Route path="/GasBillingScreen" element={<GasBillingScreen />} />
          <Route path="/NewPayLoan" element={<NewPayLoan />} /> */}
            {/* <Route
            path="/NewBroadbandlandline"
            element={<NewBroadbandlandline />}
          />
          <Route path="/NewInsurance" element={<NewInsurance />} />
          <Route path="/Reantal" element={<RentalPayment />} />
          <Route path="/Donation" element={<Donation />} />
          <Route path="/FASTag" element={<FASTag />} />
          <Route path="/HospitalPathology" element={<HospitalPathology />} />
          <Route path="/MunicipalTaxes" element={<MunicipalTaxes />} />
          <Route path="/RecurringDeposit" element={<RecurringDeposit />} />
          <Route path="/Subscription" element={<Subscription />} />
          <Route path="/NCMC" element={<NCMCRecharge />} />
          <Route path="/NPS" element={<NPS />} />
          <Route path="/ElectricityPrepaid" element={<ElectricityPrepaid />} />
          <Route path="/ClubsAssociations" element={<ClubsAndAssociations />} />
          <Route path="/LoanEMI" element={<Loanemi />} />
          //  /> */}

            {/* <Route path="/Tabs" element={<Tabs/>} /> */}
            {/* <Route path="/MobileRecharge" element={<MobileRecharge />} /> */}

            <Route
              path="/BookandBuy"
              element={
                <ProtectedRoute>
                  <BookandBuy />
                </ProtectedRoute>
              }
            />
            {/* <Route path="/PayBills" element={<ProtectedRoute><PayBills /></ProtectedRoute>} /> */}
            <Route
              path="/PayBills"
              element={
                <ProtectedRoute>
                  <NewPayBills />
                </ProtectedRoute>
              }
            />
            <Route
              path="/TransactionsHistory"
              element={
                <ProtectedRoute>
                  <TransactionsHistory />
                </ProtectedRoute>
              }
            />
            <Route path="/RetailersPieChart" element={<RetailerPieCharts />} />
            <Route
              path="/rmovieticket"
              element={
                <ProtectedRoute>
                  <MovieTicket />
                </ProtectedRoute>
              }
            />
            <Route
              path="/booking"
              element={
                <ProtectedRoute>
                  <BookingComponent />
                </ProtectedRoute>
              }
            />
            <Route
              path="/retailerservices"
              element={
                <ProtectedRoute>
                  <RetailerServices />
                </ProtectedRoute>
              }
            />
            <Route
              path="/rapartments"
              element={
                <ProtectedRoute>
                  <RPayLoanHouse />
                </ProtectedRoute>
              }
            />
            <Route
              path="/dthrecharge"
              element={
                <ProtectedRoute>
                  <DthRecharge />
                </ProtectedRoute>
              }
            />
            <Route
              path="/CreditCard"
              element={
                <ProtectedRoute>
                  <CreditCard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/rectricityrecharge"
              element={
                <ProtectedRoute>
                  <RElectricity />
                </ProtectedRoute>
              }
            />
            <Route
              path="/retailerwater"
              element={
                <ProtectedRoute>
                  <RetailerWater />
                </ProtectedRoute>
              }
            />
            <Route
              path="/rpipegas"
              element={
                <ProtectedRoute>
                  <RPipedGas />
                </ProtectedRoute>
              }
            />
            <Route
              path="/rmuncipaltax"
              element={
                <ProtectedRoute>
                  <RMuncipalTax />
                </ProtectedRoute>
              }
            />
            <Route
              path="/reducationfees"
              element={
                <ProtectedRoute>
                  <REducationFees />
                </ProtectedRoute>
              }
            />
            <Route
              path="/rflightbook"
              element={
                <ProtectedRoute>
                  <Flights1 />
                </ProtectedRoute>
              }
            />
            <Route
              path="/multiflightresult"
              element={
                <ProtectedRoute>
                  <MultiFlightResults />
                </ProtectedRoute>
              }
            />
            {/* <Route
              path="/booking/:flightNumber"
              element={<MultiCity />}
            />
              element={<MultiCityBooking />}
            /> */}

            <Route path="/hotelbooking" element={<HotelBooking />} />
            <Route
              path="/rrecharge"
              element={
                <ProtectedRoute>
                  <RRecharge />
                </ProtectedRoute>
              }
            />
            <Route
              path="/gascylinderbooking"
              element={
                <ProtectedRoute>
                  <GasCylinderBooking />
                </ProtectedRoute>
              }
            />
            <Route
              path="/rbroadband"
              element={
                <ProtectedRoute>
                  <BroadBand />
                </ProtectedRoute>
              }
            />
            <Route
              path="/landline"
              element={
                <ProtectedRoute>
                  <LandLine />
                </ProtectedRoute>
              }
            />
            <Route
              path="/retailerLoanPay"
              element={
                <ProtectedRoute>
                  <RetailerLoanPay />
                </ProtectedRoute>
              }
            />
            <Route
              path="/retailerCableTv"
              element={
                <ProtectedRoute>
                  <RCableTv />
                </ProtectedRoute>
              }
            />
            <Route
              path="/metro"
              element={
                <ProtectedRoute>
                  <RetailerMetro />
                </ProtectedRoute>
              }
            />
            <Route
              path="/toll"
              element={
                <ProtectedRoute>
                  <RetailerToll />
                </ProtectedRoute>
              }
            />
            <Route
              path="/postpaidrecharge"
              element={
                <ProtectedRoute>
                  <PostPaidRecharge />
                </ProtectedRoute>
              }
            />
            {/* <Route
            path="/fasttagrecharge"
            element={
              <ProtectedRoute>
                <FASTag />
              </ProtectedRoute>
            }
          /> */}
            <Route
              path="/DetailedBusComponent"
              element={
                <ProtectedRoute>
                  <DetailedBusComponent />
                </ProtectedRoute>
              }
            />
            {/* <Route
            path="/rbustickets"
            element={
              <ProtectedRoute>
                <RBusTicketsBook />
              </ProtectedRoute>
            }
          /> */}
            <Route path="/bus-ticket-booking" element={<BusTicketBooking />} />
            <Route path="/busbookinglanding" element={<BusBookingLanding />} />
            <Route path="/fareSummery" element={<FareSummary />} />
            <Route path="/busbooking" element={<BusBookingForm1 />} />
            <Route path="/bus-results" element={<BusResults />} />
            <Route
              path="/BusBookingTxnReport"
              element={
                <ProtectedRoute>
                  <BusTransactionReport />
                </ProtectedRoute>
              }
            />
            <Route
              path="/BusBookingCancellationReport"
              element={
                <ProtectedRoute>
                  <BusCancellationReports />
                </ProtectedRoute>
              }
            />
            <Route
              path="/BookingConfirmedDetails"
              element={
                <ProtectedRoute>
                  <BookingConfirmedDetails />
                </ProtectedRoute>
              }
            />
            <Route path="/UserBookingForm" element={<UserDetailsForm />} />

            <Route
              path="/SeatSelection"
              element={
                <ProtectedRoute>
                  <SeatSelection />
                </ProtectedRoute>
              }
            />
            <Route
              path="/sprintnxt"
              element={
                <ProtectedRoute>
                  <Sprintnxt />
                </ProtectedRoute>
              }
            />
            <Route
              path="/trainticket"
              element={
                <ProtectedRoute>
                  <TrainTicketBooking />
                </ProtectedRoute>
              }
            />
            <Route
              path="/passengerdetails"
              element={
                <ProtectedRoute>
                  <PassengerDetail />
                </ProtectedRoute>
              }
            />
            <Route
              path="/edituserid"
              element={
                <ProtectedRoute>
                  <EditUserID />
                </ProtectedRoute>
              }
            />
            <Route
              path="/blogsupdater"
              element={
                <ProtectedRoute>
                  <NewBlogUpdater />
                </ProtectedRoute>
              }
            />
            <Route
              path="/blogsuploader"
              element={
                <ProtectedRoute>
                  <BlogsUploader />
                </ProtectedRoute>
              }
            />
            <Route
              path="/changeparentsupport"
              element={
                <ProtectedRoute>
                  <NewChangePSupport />
                </ProtectedRoute>
              }
            />
            <Route path="/PayoutFailed" element={<PayoutFailedPopup />} />
            <Route
              path="DeleteBeneficiarySucc"
              element={<DeleteBeneficiarySucc />}
            />
            <Route
              path="/DeleteBeneficiaryFail"
              element={<DeleteBeneficiaryFail />}
            />
            <Route path="/payout2" element={<Payout />} />
            <Route path="/RetailersPieChart" element={<RetailerPieCharts />} />
            <Route path="/NewLandline" element={<NewLandline />} />
            <Route path="/NewElectricity" element={<NewElectricity />} />
            <Route
              path="/ComplaintRegistration"
              element={<CompalaintRegistration />}
            />
            <Route path="/ComplaintInvoice" element={<ComplaintInvoice />} />
            <Route path="/BillInvoicePopup" element={<BillInvoicePopup />} />
            <Route path="/RegisterComplaints" element={<RegisterComplaint />} />

            {/* prajawal */}
            <Route
              path="/applyqr"
              element={
                <ProtectedRoute>
                  {" "}
                  <VirtualAccReqList />{" "}
                </ProtectedRoute>
              }
            />
            <Route
              path="/virtualtrans"
              element={
                <ProtectedRoute>
                  {" "}
                  <VirtualTrans />{" "}
                </ProtectedRoute>
              }
            />
            <Route
              path="/kingqrtrans"
              element={
                <ProtectedRoute>
                  {" "}
                  <RazorPayQrTrans />{" "}
                </ProtectedRoute>
              }
            />
            <Route path="/flight-booking" element={<FlightBookingDetails />} />
            <Route
              path="/razorhreports"
              element={
                <ProtectedRoute>
                  {" "}
                  <RazorHierarchyTrans />{" "}
                </ProtectedRoute>
              }
            />
            <Route
              path="/razorpayrequestlist"
              element={
                <ProtectedRoute>
                  {" "}
                  <RazorPayQRReqList />{" "}
                </ProtectedRoute>
              }
            />
            <Route
              path="/htrans"
              element={
                <ProtectedRoute>
                  {" "}
                  <HierarchyTrans />{" "}
                </ProtectedRoute>
              }
            />
            <Route
              path="/vlist"
              element={
                <ProtectedRoute>
                  {" "}
                  <AllVirtualAcc />{" "}
                </ProtectedRoute>
              }
            />
            <Route
              path="/ccbilllist"
              element={
                <ProtectedRoute>
                  {" "}
                  <CCBillPayList />{" "}
                </ProtectedRoute>
              }
            />
            <Route
              path="/hwiseccbilllist"
              element={
                <ProtectedRoute>
                  {" "}
                  <CreditHierarchyPays />{" "}
                </ProtectedRoute>
              }
            />
            <Route
              path="/qrcode"
              element={
                <ProtectedRoute>
                  {" "}
                  <QRCode />{" "}
                </ProtectedRoute>
              }
            />
            <Route
              path="/razorpayqrcode"
              element={
                <ProtectedRoute>
                  {" "}
                  <RazorPayQRCode />{" "}
                </ProtectedRoute>
              }
            />
            <Route
              path="/allrazorqrlist"
              element={
                <ProtectedRoute>
                  <AllRazorPayQRList />
                </ProtectedRoute>
              }
            />

            <Route
              path="/pgpage"
              element={
           
                  <NewWindowPG />
            
              }
            />

            <Route
              path="/ticketdetail/:ticketId"
              element={
                <ProtectedRoute>
                  <ChatComponent />
                </ProtectedRoute>
              }
            />

            <Route
              path="/cashdeposit"
              element={
                <ProtectedRoute>
                  <CashDeposit />
                </ProtectedRoute>
              }
            />

            <Route
              path="/tc"
              element={
                <ProtectedRoute>
                  <AdminTermsAndConditions />
                </ProtectedRoute>
              }
            />
            <Route
              path="/remarks"
              element={
                <ProtectedRoute>
                  <FtrRemarks />
                </ProtectedRoute>
              }
            />

            <Route
              path="/chatsession"
              element={
                <ProtectedRoute>
                  <CreateNewChatSession />
                </ProtectedRoute>
              }
            />

            <Route
              path="/approvalpayout"
              element={
                <ProtectedRoute>
                  <ApprovalPayout />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<SignIn />} />

            {/* Ankit Flight Booking */}
            <Route
              path="/one-way-flights-details"
              element={
                <ProtectedRoute>
                  <OneWay />
                </ProtectedRoute>
              }
            />
            <Route
              path="/round-trip-flights-details"
              element={
                <ProtectedRoute>
                  <RoundTrip />
                </ProtectedRoute>
              }
            />
            <Route
              path="/round-booking"
              element={
                <ProtectedRoute>
                  <RoundBooking />
                </ProtectedRoute>
              }
            />
            <Route
              path="/booking-details"
              element={
                <ProtectedRoute>
                  <BookingDetails />
                </ProtectedRoute>
              }
            />

            <Route
              path="/utility"
              element={
                <ProtectedRoute>
                  <Utility />
                </ProtectedRoute>
              }
            />

            <Route
              path="/hotellist"
              element={
                <ProtectedRoute>
                  <HotelList />
                </ProtectedRoute>
              }
            />
            <Route path="/mobile-privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/mobile-policies" element={<Policies />} />
            <Route path="/mobile-terms-and-conditions" element={<TermsAndConditions />} />
            <Route path="/payment-status" element={<PaymentStatusPage />} />
          </Routes>
        </Layout>
        {/* </Router> */}
      </Provider>
    </BookingProvider>
  );
}

export default function AppWithRouter() {
  return (
    <Router>
      <App /> {/* The entire app is wrapped by Router */}
    </Router>
  );
}
