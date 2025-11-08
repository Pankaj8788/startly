import React, { useState, useEffect, useCallback, useRef } from "react";
import { Grid, Paper, Box, Typography, CircularProgress } from "@mui/material";
import ServiceTabs from "../NewServices/Tabs";
import GenericUtilityService from "./GenericUtilityService";
import MobilePrepaidRecharge from "./MobilePrepaidRecharge";
import { useLocation } from "react-router-dom";
import { checkAuthAndRedirect } from "../../setupInterceptor";
import { useNavigate } from "react-router-dom";
import ReceiptIcon from '@mui/icons-material/Receipt';
import LocalHospitalIcon from '@mui/icons-material/LocalHospital';
import MedicalInformationIcon from '@mui/icons-material/MedicalInformation';
import MonitorHeartIcon from '@mui/icons-material/MonitorHeart';
import CleaningServicesIcon from '@mui/icons-material/CleaningServices';
import LocationCityIcon from '@mui/icons-material/LocationCity';
import ElectricMeterIcon from '@mui/icons-material/ElectricMeter';


export default function RetailerServices() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Check authentication on component mount
  useEffect(() => {
    checkAuthAndRedirect(navigate);
  }, [navigate]);
  
  const { label, categoryKey: initialCategoryKey } = location.state || {};
  
  console.log('=== RetailerServices Component Mounted ===');
  console.log('Location state:', location.state);
  console.log('Initial props:', { label, initialCategoryKey });
  
  const [selectedService, setSelectedService] = useState(label || "");
  const [billers, setBillers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [categoryKey, setCategoryKey] = useState(initialCategoryKey || "");
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [hasMoreBillers, setHasMoreBillers] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [searchTimeout, setSearchTimeout] = useState(null);

  // Use ref to store the fetch function to avoid dependency issues
  const fetchBillersRef = useRef();
  const isMountedRef = useRef(true);
  const isFetchingRef = useRef(false);

  // Fetch categories on component mount
  useEffect(() => {
    console.log('🔄 Component mount effect - setting isMounted to true');
    isMountedRef.current = true;
    
    fetchCategories();
    
    // Cleanup function to prevent API calls after unmount
    return () => {
      console.log('🔄 Component unmount effect - setting isMounted to false');
      isMountedRef.current = false;
      if (searchTimeout) {
        clearTimeout(searchTimeout);
      }
    };
  }, []);

  // Handle initial category when categories are loaded
  useEffect(() => {
    if (categories.length > 0 && categoryKey && fetchBillersRef.current && isMountedRef.current) {
      console.log('Initial category load from categories effect:', categoryKey);
      fetchBillersRef.current(categoryKey, 0, "");
    }
  }, [categories, categoryKey]);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError("");

      const jwtToken = sessionStorage.getItem("jwtToken");
      if (!jwtToken) {
        throw new Error("JWT token not found in sessionStorage");
      }

      const response = await fetch(
        "https://testapi.ipaisa.co.in/myapp/billPayments/getAllCategory",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to fetch categories: ${response.statusText}`);
      }

      const responseData = await response.json();
      
      // Validate response structure
      if (!responseData.body || !responseData.body.data || !Array.isArray(responseData.body.data)) {
        throw new Error("Invalid response structure from API");
      }

      const sortedCategories = responseData.body.data.sort((a, b) => {
        const numA = parseInt(a.categoryKey?.substring(1) || "0"); // Safe parsing with fallback
        const numB = parseInt(b.categoryKey?.substring(1) || "0"); // Safe parsing with fallback
        return numA - numB;
      });

      // Add hardcoded categories
      const hardcodedCategories = [
        { 
          categoryKey: "HC01", 
          categoryName: "E-Challan", 
          iconUrl: null, // Will use ReceiptIcon instead
          customIcon: <ReceiptIcon sx={{color:"black"}}  />
        },
        { 
          categoryKey: "HC02", 
          categoryName: "Hospital", 
          iconUrl: null, // Will use LocalHospitalIcon instead
          customIcon: <LocalHospitalIcon sx={{color:"black"}}  /> 
        },
        { 
          categoryKey: "HC03", 
          categoryName: "Life Insurance", 
          iconUrl: null, // Will use LocalHospitalIcon instead
          customIcon: <MonitorHeartIcon sx={{color:"black"}} /> 
        },
        { 
          categoryKey: "HC04", 
          categoryName: "Health Insurance", 
          iconUrl: null, // Will use LocalHospitalIcon instead
          customIcon: <MedicalInformationIcon sx={{color:"black"}}  /> 
        },
        { 
          categoryKey: "HC05", 
          categoryName: "Municipal Services", 
          iconUrl: null, 
          customIcon: <CleaningServicesIcon sx={{color:"black"}}  /> 
        },
        { 
          categoryKey: "HC06", 
          categoryName: "Municipal Taxes", 
          iconUrl: null, 
          customIcon: <LocationCityIcon sx={{color:"black"}}  /> 
        },
        { 
          categoryKey: "HC07", 
          categoryName: "Prepaid Meter", 
          iconUrl: null, 
          customIcon: <ElectricMeterIcon sx={{color:"black"}} /> 
        }
      ];

      // Combine API categories with hardcoded categories
      const allCategories = [...sortedCategories, ...hardcodedCategories];
  
      setCategories(allCategories);

      if (initialCategoryKey || label) {
        const initialCategory = allCategories.find(
          (category) =>
            category.categoryKey === initialCategoryKey ||
            category.categoryName === label
        );
        if (initialCategory) {
          console.log('🎯 Setting initial category from props:', initialCategory);
          setSelectedCategory(initialCategory);
          setSelectedService(initialCategory.categoryName);
          setCategoryKey(initialCategory.categoryKey);
          // API call will be handled by Tabs component
        } else {
          console.log('⚠️ Initial category not found in categories');
        }
      } else {
        // If no initial category provided, select the first category
        const firstCategory = sortedCategories[0];
        if (firstCategory) {
          console.log('🎯 Setting first category as default:', firstCategory);
          setSelectedCategory(firstCategory);
          setSelectedService(firstCategory.categoryName);
          setCategoryKey(firstCategory.categoryKey);
          // API call will be handled by Tabs component
        } else {
          console.log('❌ No categories available');
        }
      }
    } catch (err) {
      setError(err.message || "Failed to fetch categories");
      setCategories([]); // Reset categories on error
    } finally {
      setLoading(false);
    }
  };

  const fetchBillersByCategory = useCallback(async (key, page = 0, searchBy = "", isLoadMore = false) => {
    console.log('=== fetchBillersByCategory called ===');
    console.log('Parameters:', { key, page, searchBy, isLoadMore });
    console.log('State checks:', { 
      isFetching: isFetchingRef.current,
      hasMoreBillers,
      categoryKey
    });
    
    // Check if this is a hardcoded category
    if (key && key.startsWith('HC')) {
      console.log('🚫 Hardcoded category detected, skipping API call');
      setBillers([]);
      setLoading(false);
      setIsLoadingMore(false);
      setHasMoreBillers(false);
      setTotalPages(0);
      return;
    }
    
    // Prevent API calls if already fetching
    if (isFetchingRef.current) {
      console.log('❌ API call prevented - already fetching');
      return;
    }
    
    console.log('✅ Proceeding with API call');
    console.log('Fetching billers:', { key, page, searchBy, isLoadMore });
    
    try {
      if (!isLoadMore && !hasMoreBillers && page !== 0 && !searchBy) {
        console.log('❌ Early return condition met');
        return;
      }
      
      isFetchingRef.current = true;
      console.log('🔒 Set isFetching to true');
      
      if (isLoadMore) {
        setIsLoadingMore(true);
      } else {
        setLoading(true);
      }
      setError("");

      const jwtToken = sessionStorage.getItem("jwtToken");
      if (!jwtToken) {
        throw new Error("JWT token not found in sessionStorage");
      }

      let apiUrl = `https://testapi.ipaisa.co.in/myapp/billPayments/getBillersBycategory?categoryKey=${key}&page=${page}&size=50`;
      if (searchBy) {
        apiUrl += `&searchBy=${encodeURIComponent(searchBy)}`;
      }

      console.log('🌐 Making API request to:', apiUrl);

      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${jwtToken}`,
        },
      });

      console.log('📡 API Response status:', response.status);

      if (!response.ok) {
        throw new Error(`Failed to fetch billers: ${response.statusText}`);
      }

      const responseData = await response.json();
      console.log('📦 API Response data:', responseData);
      
      // Validate response structure
      if (!responseData.body || !Array.isArray(responseData.body.data)) {
        throw new Error("Invalid billers data structure from API");
      }

      const newBillers = responseData.body.data || [];
      const totalPagesCount = responseData.body.totalPages || 0;
      
      console.log('📊 Setting state with:', { 
        newBillersCount: newBillers.length, 
        totalPages: totalPagesCount,
        currentPage: page
      });
      
      setTotalPages(totalPagesCount);
      setHasMoreBillers(page < totalPagesCount - 1);

      if (page === 0 || searchBy) {
        // Reset or search results - replace existing billers
        console.log('🔄 Replacing billers with new data');
        setBillers(newBillers);
      } else if (isLoadMore) {
        // Load more results - append to existing billers
        console.log('➕ Appending billers to existing data');
        setBillers((prevBillers) => {
          // Avoid duplicates by checking billerId
          const existingIds = new Set(prevBillers.map(biller => biller.billerId));
          const uniqueNewBillers = newBillers.filter(biller => !existingIds.has(biller.billerId));
          return [...prevBillers, ...uniqueNewBillers];
        });
      }
      
      console.log('✅ API call completed successfully');
    } catch (err) {
      console.error('❌ API Error:', err);
      setError(err.message || "Failed to fetch billers");
      if (page === 0 || searchBy) {
        setBillers([]); // Reset billers on error for initial load or search
      }
    } finally {
      if (isLoadMore) {
        setIsLoadingMore(false);
      } else {
        setLoading(false);
      }
      isFetchingRef.current = false;
      console.log('🔓 Set isFetching to false');
    }
  }, []); // Remove hasMoreBillers from dependencies to prevent circular dependency

  // Store the fetch function in ref
  useEffect(() => {
    console.log('🔄 Setting fetchBillersRef.current');
    fetchBillersRef.current = fetchBillersByCategory;
    console.log('✅ fetchBillersRef.current set:', !!fetchBillersRef.current);
  }, [fetchBillersByCategory]);

  // Debug useEffect to track categoryKey changes
  useEffect(() => {
    console.log('categoryKey state changed:', categoryKey);
  }, [categoryKey]);

  // Debug useEffect to track billers state changes
  useEffect(() => {
    console.log('📊 Billers state changed:', { 
      billersCount: billers.length, 
      billers: billers.slice(0, 3) // Show first 3 billers for debugging
    });
  }, [billers]);

  // Debug useEffect to track search term changes
  useEffect(() => {
    console.log('🔍 Search term changed:', searchTerm);
  }, [searchTerm]);

  const handleCategoryChange = (category) => {
    console.log('=== handleCategoryChange called ===');
    console.log('Category:', category);
    
    setSelectedCategory(category);
    setSelectedService(category.categoryName);
    setCategoryKey(category.categoryKey);
    setCurrentPage(0);
    setSearchTerm("");
    setHasMoreBillers(true);
    setBillers([]);
    
    console.log('✅ State updated, API call will be handled by Tabs component');
  };

  const loadMoreBillers = useCallback(() => {
    if (!isLoadingMore && hasMoreBillers && !searchTerm && categoryKey && fetchBillersRef.current) {
      const nextPage = currentPage + 1;
      setCurrentPage(nextPage);
      fetchBillersRef.current(categoryKey, nextPage, "", true);
    }
  }, [isLoadingMore, hasMoreBillers, searchTerm, categoryKey, currentPage]);

  const handleSearchChange = (term) => {
    console.log('🔍 handleSearchChange called with term:', term);
    setSearchTerm(term);
    setCurrentPage(0);
  };

  // Handle search with debouncing
  useEffect(() => {
    if (searchTimeout) {
      clearTimeout(searchTimeout);
    }

    if (categoryKey && fetchBillersRef.current && searchTerm !== undefined) {
      const timer = setTimeout(() => {
        setCurrentPage(0);
        setHasMoreBillers(true);
        setBillers([]);
        console.log('🔍 Making search API call for:', searchTerm);
        fetchBillersRef.current(categoryKey, 0, searchTerm);
      }, 800);

      setSearchTimeout(timer);
    }

    return () => {
      if (searchTimeout) {
        clearTimeout(searchTimeout);
      }
    };
  }, [searchTerm, categoryKey]);

  return (
    <Box style={{ padding: "2rem", marginTop: "calc(2% + 58px)" }}>
      <Grid
        style={{
          marginTop: "1%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Typography
          style={{
            fontWeight: 700,
            fontFamily: "'Poppins', sans-serif",
            fontSize: "19px",
            color: "#343C6A",
          }}
        >
          Utility BillPayments
        </Typography>
        
      </Grid>

      <Paper
        style={{
          boxShadow: "none",
          borderRadius: "18px 18px 18px 18px",
          marginTop: "2%",
        }}
      >
        <Grid>
          <ServiceTabs
            setSelectedService={setSelectedService}
            setCategoryKey={setCategoryKey}
            selectedService={selectedService}
            selectedCategory={categoryKey}
            categories={categories}
            onCategoryChange={handleCategoryChange}
            fetchBillersRef={fetchBillersRef}
          />
          {loading && currentPage === 0 ? (
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              minHeight="200px"
            >
              <CircularProgress />
            </Box>
          ) : error ? (
            <Typography color="error" align="center">
              {error}
            </Typography>
          ) : selectedCategory?.categoryKey === "C00" ? (
            <MobilePrepaidRecharge />
          ) : selectedCategory?.categoryKey?.startsWith("HC") ? (
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              minHeight="200px"
              flexDirection="column"
            >
              <Typography variant="h6" color="textSecondary" align="center" sx={{ mb: 2 }}>
                {selectedService}
              </Typography>
              <Typography color="textSecondary" align="center">
                This service is coming soon. Please check back later.
              </Typography>
            </Box>
          ) : (
            <GenericUtilityService
              billers={billers}
              serviceName={selectedService}
              loadMoreBillers={loadMoreBillers}
              hasMoreBillers={hasMoreBillers}
              isLoading={isLoadingMore}
              searchTerm={searchTerm}
              onSearchChange={handleSearchChange}
            />
          )}
        </Grid>
      </Paper>
      
      {/* Debug info */}
      <div style={{ 
        position: 'fixed', 
        bottom: '10px', 
        right: '10px', 
        background: 'rgba(0,0,0,0.8)', 
        color: 'white', 
        padding: '10px', 
        borderRadius: '5px',
        fontSize: '12px',
        zIndex: 9999
      }}>
        <div>Billers: {billers.length}</div>
        <div>Category: {categoryKey}</div>
        <div>Service: {selectedService}</div>
        <div>Loading: {loading ? 'Yes' : 'No'}</div>
      </div>
    </Box>
  );
}