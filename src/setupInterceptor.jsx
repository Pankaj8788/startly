import axios from "axios";
import { toast } from "react-toastify";  // Import toast for notifications
import 'react-toastify/dist/ReactToastify.css'; // Import styles for toast

// Utility function to check authentication with popup and delayed redirect
export const checkAuthWithPopup = (navigate) => {
  // Check if we're on a public route that doesn't require authentication
  const currentPath = window.location.pathname;
  if (currentPath.includes('/payment-status') || 
      currentPath.includes('/signin') || 
      currentPath.includes('/login') ||
      currentPath.includes('/auth/')) {
    console.log('🔐 Public route detected, skipping authentication check');
    return true;
  }

  const token = sessionStorage.getItem("jwtToken");
  if (!token) {
    console.log('🔐 No token found, showing popup and redirecting to signin');
    
    // Show toast notification first
    toast.error("Your session has expired. Please log in again.", {
      position: "top-right",
      autoClose: 3000,
    });
    
    // Redirect after showing the toast
    setTimeout(() => {
      navigate("/signin");
    }, 2000); // 2 second delay to show the toast
    
    return false;
  }
  return true;
};

// Simple authentication check without redirect (for use in useEffect)
export const checkAuthAndRedirect = (navigate) => {
  // Check if we're on a public route that doesn't require authentication
  const currentPath = window.location.pathname;
  if (currentPath.includes('/payment-status') || 
      currentPath.includes('/signin') || 
      currentPath.includes('/login') ||
      currentPath.includes('/auth/')) {
    console.log('🔐 Public route detected, skipping authentication check');
    return true;
  }

  const token = sessionStorage.getItem("jwtToken");
  if (!token) {
    console.log('🔐 No token found, redirecting to signin');
    navigate("/signin");
    return false;
  }
  return true;
};

// Utility function to handle authentication errors
export const handleAuthError = (error, navigate) => {
  if (error.response) {
    const status = error.response.status;
    if (status === 300 || status === 401 || status === 403) {
      console.log(`🔐 Authentication error (${status}), showing popup and redirecting to signin`);
      
      let errorMessage = "Your session has expired. Please log in again.";
      if (status === 401) {
        errorMessage = "Please SignIn again";
      } else if (status === 403) {
        errorMessage = "Access denied. Please log in again.";
      }
      
      toast.error(errorMessage, {
        position: "top-right",
        autoClose: 3000,
      });

      sessionStorage.removeItem("jwtToken");
      console.log('🗑️ JWT token removed from sessionStorage');
      
      setTimeout(() => {
        console.log('🔄 Redirecting to /signin');
        navigate("/signin");
      }, 2000); // 2 second delay to show the toast
      
      return true; // Error was handled
    }
  }
  return false; // Error was not handled
};



const setupInterceptor = (navigate) => {
  let timer = null;
  const timeoutDuration = 15 * 60 * 1000; // 2 minutes in milliseconds

  const resetTimer = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      // Remove JWT token after inactivity
      sessionStorage.removeItem("jwtToken");
    }, timeoutDuration);
  };

  // Reset timer on every API request
  axios.interceptors.request.use(
    (config) => {
      // Skip interceptor for payment-related routes and public routes
      if (config.url.includes('/pgpage') || 
          config.url.includes('/transaction-api-v2') ||
          config.url.includes('/get-pg-transaction-status') ||
          config.url.includes('/payment-status') ||
          config.url.includes('/auth/') ||
          config.url.includes('/signin') ||
          config.url.includes('/login') ||
          config.url.includes('/validate') ||
          config.url.includes('/mobile')) {
        console.log('💰 Skipping auth for public route:', config.url);
        return config;
      }
      
      const token = sessionStorage.getItem("jwtToken");
      console.log('🔍 Request interceptor - Token exists:', !!token, 'URL:', config.url);

      // If no token found, and we're not navigating to /signin already, show popup and redirect
      if (!token) {
        if (!config.url.includes('/signin')) {
          console.log('🚫 No token found, showing popup and redirecting to signin');
          
          // Show toast notification first
          toast.error("Your session has expired. Please log in again.", {
            position: "top-right",
            autoClose: 3000,
          });
          
          // Redirect after showing the toast
          setTimeout(() => {
            navigate("/signin");
          }, 2000); // 2 second delay to show the toast
        }
      } else {
        config.headers.Authorization = `Bearer ${token}`;
        console.log('✅ Token added to request headers');
      }

      resetTimer();
      return config;
    },
    (error) => {
      console.log('❌ Request interceptor error:', error);
      return Promise.reject(error);
    }
  );

  // Handle API response errors
  axios.interceptors.response.use(
    (response) => {
      console.log('✅ API Response successful:', response.status);
      return response;
    },
    (error) => {
      console.log('❌ API Response error:', error.response?.status, error.response?.data);
      
      if (error.response) {
        const status = error.response.status;
        
        // Handle authentication-related status codes
        if (status === 300 || status === 401 || status === 403) {
          console.log(`🔐 Authentication error (${status}), showing popup and redirecting to signin`);
          
          // Show appropriate error message
          let errorMessage = "Your session has expired. Please log in again.";
          if (status === 401) {
            errorMessage = "Please SignIn again";
          } else if (status === 403) {
            errorMessage = "Access denied. Please log in again.";
          }
          
          // Show toast notification
          toast.error(errorMessage, {
            position: "top-right",
            autoClose: 3000,
          });

          // Remove JWT token immediately
          sessionStorage.removeItem("jwtToken");
          console.log('🗑️ JWT token removed from sessionStorage');
          
          // Redirect to SignIn after showing the toast
          setTimeout(() => {
            console.log('🔄 Redirecting to /signin');
            navigate("/signin");
          }, 2000); // 2 second delay to show the toast
        }
        
        // Handle other server errors
        else if (status >= 500) {
          console.log('🚨 Server error:', status);
          toast.error("Server error. Please try again later.", {
            position: "top-right",
            autoClose: 5000,
          });
        }
      } else if (error.request) {
        // Network error
        console.log('🌐 Network error:', error.message);
        toast.error("Network error. Please check your connection.", {
          position: "top-right",
          autoClose: 5000,
        });
      }

      return Promise.reject(error);
    }
  );
};

export default setupInterceptor;
