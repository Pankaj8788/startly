import { useState } from 'react';
import axios from 'axios';
const useAxiosWithRetry = (timeout = 300000) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);
    const axiosInstance = axios.create({
        timeout: timeout // Set timeout to 5 minutes (300000 ms)
    });
    const apiCall = async (url, data, token) => {
        setLoading(true);
        setError(null);
        setSuccessMessage(null);
        try {
            const response = await axiosInstance.post(url, data, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setSuccessMessage(response.data);
            return response.data;
        } catch (err) {
            setError(err.message);
            throw err; // Rethrow the error for further handling if needed
        } finally {
            setLoading(false);
        }
    };
    return { loading, error, successMessage, apiCall };
};
export default useAxiosWithRetry;