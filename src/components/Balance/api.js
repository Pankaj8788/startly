import axios from "axios";
import { toast } from "react-toastify";
import Swal from "sweetalert2";

// API call to fetch bank details
const getBankDetails = async (
  setBankDetails,
  setStatusMessage,
  setAddbenesuccess,
  setFailedtoaddbene
) => {
  try {
    const token = sessionStorage.getItem("jwtToken");
    const response = await axios.get(
      "https://testapi.ipaisa.co.in/myapp/auth/getBankDetail",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.data.statusCodeValue === 200) {
      const bankData = response.data.body || [];
      setBankDetails(bankData);
    } else if (response.data.statusCodeValue === 204) {
      setStatusMessage(response.data.body.status);
    }
  } catch (error) {
    console.log("Error fetching bank details:", error);
  }
};

// API call to add a beneficiary
const addBeneficiary = async (
  values,
  setSubmitting,
  onSuccess,
  setAddbenesuccess,
  setFailedtoaddbene,
  setAccPresentPopup,
  setErrorMessage
) => {
  try {
    const token = sessionStorage.getItem("jwtToken");
    const response = await axios.post(
      "https://testapi.ipaisa.co.in/myapp/auth/addBeneficiary",
      values,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const { statusCodeValue, statusCode, body } = response.data;

    // Handle different response scenarios based on your API responses
    if (statusCodeValue === 200 && statusCode === "OK") {
      // Success case
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: body.message || "Beneficiary added successfully",
        confirmButtonColor: "#027BFE",
      });
      if (onSuccess) onSuccess(); // Call success callback
    } else if (statusCodeValue === 409 && statusCode === "CONFLICT") {
      // Account already registered
      Swal.fire({
        icon: "error",
        title: "Account Already Exists",
        text: body.message || "Account already registered",
        confirmButtonColor: "#027BFE",
      });
    } else if (statusCodeValue === 400 && statusCode === "BAD_REQUEST") {
      // Handle different bad request scenarios
      if (body.message?.includes("Invalid IFS Code")) {
        Swal.fire({
          icon: "error",
          title: "Invalid IFSC Code",
          text: body.message || "IMPSERROR: Invalid IFS Code",
          confirmButtonColor: "#027BFE",
        });
      } else if (body.message?.includes("INVALID ACCOUNT")) {
        Swal.fire({
          icon: "error",
          title: "Invalid Account",
          text: body.message || "NPCIERROR: INVALID ACCOUNT",
          confirmButtonColor: "#027BFE",
        });
      } else {
        Swal.fire({
          icon: "error",
          title: "Invalid Request",
          text: body.message || "Bad request - please check your input",
          confirmButtonColor: "#027BFE",
        });
      }
    } else if (statusCode === "FAILED") {
      // Generic failed status
      Swal.fire({
        icon: "error",
        title: "Operation Failed",
        text: body.message || "Operation failed. Please try again.",
        confirmButtonColor: "#027BFE",
      });
    } else {
      // Unexpected response
      Swal.fire({
        icon: "warning",
        title: "Unexpected Response",
        text: body.message || "Unexpected response from server",
        confirmButtonColor: "#027BFE",
      });
    }

    console.log("Beneficiary response:", response.data);
  } catch (error) {
    console.error("Error adding beneficiary:", error);
    
    // Handle network or other errors
    if (error.response) {
      // Server responded with error status
      const { statusCodeValue, body } = error.response.data;
      Swal.fire({
        icon: "error",
        title: "Server Error",
        text: body?.message || `Server error: ${statusCodeValue}`,
        confirmButtonColor: "#027BFE",
      });
    } else if (error.request) {
      // Network error
      Swal.fire({
        icon: "error",
        title: "Network Error",
        text: "Unable to connect to server. Please check your internet connection.",
        confirmButtonColor: "#027BFE",
      });
    } else {
      // Other error
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "An unexpected error occurred. Please try again.",
        confirmButtonColor: "#027BFE",
      });
    }
  } finally {
    setSubmitting(false);
  }
};

// API call to verify bank details
const verifyBankDetails = async (accountNumber, ifsc) => {
  try {
    const token = sessionStorage.getItem("jwtToken");
    console.log("Verifying");
    const response = await axios.post(
      "https://testapi.ipaisa.co.in/myapp/auth/instantpay/bankverify",
      {
        accountNumber: accountNumber,
        bankIfsc: ifsc,
        longitude: "78.9628",
        latitude: "20.5936",
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("API Response:", response.data);
    const responseBody = response.data.body.body;

    // **Handle Invalid IFSC Case**
    if (responseBody.statusCode === "ERR" && responseBody.status === "Invalid IFSC") {
      console.log("Invalid IFSC: ", responseBody.status);
      return response.data; // Handle the invalid IFSC case
    }

    // **Wallet Balance Low Case**
    if (response.data.body.statusCode === "NOT_ACCEPTABLE") {
      Swal.fire({
        icon: "warning",
        title: "Insufficient Wallet Balance",
        html: `
          <p>${responseBody.message}</p>
          <p><strong>Status:</strong> ${responseBody.status}</p>
        `,
        confirmButtonText: "OK",
      });
      return;
    }
    // **Invalid Account Number Case**
    if (responseBody.statusCode === "IAN") {
      Swal.fire({
        icon: "error",
        title: "Invalid Account Number",
        html: `
          <p><strong>Account No: </strong>${responseBody.account}</p>
          <p><strong>Status:</strong> ${responseBody.status}</p>
        `,
        confirmButtonText: "OK",
      });
      return;
    }

    // **Successful Bank Verification**
    if (responseBody.statusCode === "TXN") {
      Swal.fire({
        icon: "success",
        title: "Bank Verification Successful",
        html: `
          <p><strong>Name:</strong> ${responseBody.UserName}</p>
          <p><strong>Account Number:</strong> ${responseBody.account}</p>
        `,
        confirmButtonText: "OK",
      });
      return response.data;
    }
  } catch (error) {
    console.error("Error verifying bank details:", error);
    Swal.fire({
      icon: "error",
      title: "Verification Failed",
      text: "Something went wrong. Please try again.",
      confirmButtonText: "OK",
    });
  }
};



export { getBankDetails, addBeneficiary, verifyBankDetails };
