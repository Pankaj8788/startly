import axios from "axios";
import { PAYOUT_SUCCESS, PAYOUT_FAILURE } from "../actionTypes";
import { toast } from "react-toastify";
import { getToastMessage } from "./statusMessages";
import Swal from "sweetalert2";

export const initiatePayout = (
  payload,
  setShowSuccessPayout,
  setInsufficientB,
  setShowFailedPayout
) => {
  return async (dispatch) => {
    const token = sessionStorage.getItem("jwtToken");
    const payoutService = sessionStorage.getItem("payoutService");
    
    if (!payoutService) {
      toast.error("No active payout provider found.");
      return;
    }

    try {
      let response;

      if (payoutService === "INSTANTPAY") {
        response = await axios.post(
          "https://testapi.ipaisa.co.in/myapp/auth/instantpay/payout",
          payload,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );
      } else if (payoutService === "RAZORPAY") {
        const razorpayPayload = { ...payload };
        response = await axios.post(
          "https://testapi.ipaisa.co.in/myapp/auth/razorpayout",
          razorpayPayload,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );
      } else if (payoutService === "CASHFREE") {
        // Cashfree integration with same payload structure
        response = await axios.post(
          "https://testapi.ipaisa.co.in/myapp/auth/cashfree/payout",
          payload,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );
      }

      const status = response.status;

      if (status === 200) {
        if (response.data.message === "Success") {
        dispatch({ type: PAYOUT_SUCCESS, payload: response.data });
        toast.success(getToastMessage(status));
        setShowSuccessPayout(true);
        } else if (response.data.message === "Pending") {
              Swal.fire({
                title: "Transaction Processing",
                text: "Your Transaction is under processing.. Please check your updated status in reports",
                icon: "info",
              });
            } else if (response.data.message === "Failed") {
              setShowFailedPayout(true);
            } else {
              Swal.fire({
                title: "Transaction onHold..!!",
                text: "Can't Process Your Request.. Please Try Again After Sometime..",
                icon: "question",
                timer: 2000,
              });
            }
      } else if (status === 402) {
        toast.success(getToastMessage(status));
        dispatch({ type: PAYOUT_FAILURE, payload: getToastMessage(status) });
        setInsufficientB(true);
      } else {
        toast.error(getToastMessage(status));
        dispatch({ type: PAYOUT_FAILURE, payload: getToastMessage(status) });
        setShowFailedPayout(true);
      }
    } catch (error) {
      console.error("Payout failed:", error);
      const status = error.response ? error.response.status : null;
      toast.error(getToastMessage(status, "Payout failed. Please try again."));
      setShowFailedPayout(true);
      dispatch({ type: PAYOUT_FAILURE, payload: error.message });
    }
  };
};
