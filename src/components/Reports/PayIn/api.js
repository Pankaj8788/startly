import axios from "axios";

export const getPayInData = async ({
  fromDate,
  toDate,
  searchQuery,
  page,
  size,
}) => {
  console.log(page, size);
  try {
    const params = {
      page: page,
      size: size,
    };

    if (fromDate && toDate) {
      params.fromDate = fromDate;
      params.toDate = toDate;
    }

    if (searchQuery) {
      params.searchBy = searchQuery;
    }

    // Get token from sessionStorage
    const token = sessionStorage.getItem("jwtToken");

    // Make the API request with Authorization header
    const response = await axios.get(
      "https://testapi.ipaisa.co.in/myapp/auth/easTxnDetails",
      {
        params,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    return response;
  } catch (error) {
    console.error("API Error:", error);
    return { body: { message: "Error fetching data" }, statusCodeValue: 500 };
  }
};
