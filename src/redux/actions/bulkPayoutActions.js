import { BULK_PAYOUT_SUCCESS, BULK_PAYOUT_FAILURE } from "../actionTypes";
import { toast } from "react-toastify";
import Papa from "papaparse";

export const initiateBulkPayout = (file, walletBalance) => {
  return async (dispatch) => {
    const token = sessionStorage.getItem("jwtToken");

    try {
      const parsedData = await new Promise((resolve, reject) => {
        Papa.parse(file, {
          header: true,
          complete: (result) => {
            const rows = result.data.map((row) => {
              if (row.payeeaccountNumber) {
                row.payeeaccountNumber = Number(row.payeeaccountNumber).toFixed(
                  0
                );
              }
              return row;
            });
            resolve(rows);
          },
          error: (error) => {
            reject(error);
          },
        });
      });

      const csvString = Papa.unparse(parsedData);
      const newCsvFile = new Blob([csvString], { type: "text/csv" });
      const formData = new FormData();
      formData.append("file", newCsvFile, "processed_payout.csv");

      const response = await fetch(
        "https://testapi.ipaisa.co.in/myapp/auth/launchjob",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      if (parseFloat(parsedData.amount) > walletBalance) {
        throw new Error("Insufficient wallet balance");
      }

      if (!response.ok) {
        throw new Error("Failed to submit bulk payout");
      }

      dispatch({ type: BULK_PAYOUT_SUCCESS });
      toast.success("Bulk Payout successful");
    } catch (error) {
      console.error("Bulk Payout failed:", error);
      toast.error("Bulk Payout failed: " + error.message);
      dispatch({ type: BULK_PAYOUT_FAILURE, payload: error.message });
    }
  };
};
