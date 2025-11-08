import React, { useState, useEffect } from "react";
import { Tabs, Tab, Box, Avatar, Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from "@mui/material";
import { checkAuthWithPopup } from "../../setupInterceptor";
import { useNavigate } from "react-router-dom";

const ServiceTabs = ({
  setSelectedService,
  setCategoryKey,
  selectedService,
  selectedCategory,
  categories,
  onCategoryChange, // New prop to notify parent about category change
  fetchBillersRef, // Add fetchBillersRef prop
}) => {
  const [activeTab, setActiveTab] = useState(0);
  const navigate = useNavigate();
  const [showSessionModal, setShowSessionModal] = useState(false);
  const [shouldRedirect, setShouldRedirect] = useState(false);

  // Check authentication on component mount
  useEffect(() => {
    const token = sessionStorage.getItem("jwtToken");
    if (!token) {
      console.log('🔐 No token found, showing session modal');
      setShowSessionModal(true);
      const timer = setTimeout(() => {
        setShouldRedirect(true);
      }, 3000); // 3 seconds like ProtectedRoute
      return () => clearTimeout(timer);
    }
  }, []);

  const handleSignIn = () => {
    setShouldRedirect(true);
  };

  // Function to make API call for a category
  const makeApiCall = (category) => {
    // Check authentication before making API call
    if (!checkAuthWithPopup(navigate)) {
      console.log('❌ Authentication failed, skipping API call');
      return;
    }

    if (fetchBillersRef && fetchBillersRef.current) {
      console.log('🎯 Tabs making API call for category:', category.categoryKey);
      fetchBillersRef.current(category.categoryKey, 0, "");
    } else {
      console.log('❌ Tabs cannot make API call - fetchBillersRef not available');
    }
  };

  // Update active tab when selectedService or categories change
  useEffect(() => {
    console.log('ServiceTabs useEffect triggered:', { selectedService, categoriesLength: categories?.length });
    if (categories && categories.length > 0) {
      const selectedIndex = categories.findIndex(
        (category) => category.categoryName === selectedService
      );
      if (selectedIndex !== -1) {
        setActiveTab(selectedIndex);
      } else {
        // If selectedService is not found in categories, reset to the first tab
        console.log('Resetting to first category:', categories[0]);
        setActiveTab(0);
        const firstCategory = categories[0];
        setSelectedService(firstCategory.categoryName);
        setCategoryKey(firstCategory.categoryKey);
        
        // Make API call for the first category
        makeApiCall(firstCategory);
        
        // Notify parent component about the category change
        if (onCategoryChange) {
          console.log('Calling onCategoryChange from useEffect:', firstCategory);
          onCategoryChange(firstCategory);
        }
      }
    }
  }, [selectedService, categories, setSelectedService, setCategoryKey, onCategoryChange, fetchBillersRef]);

  // Handle tab change
  const handleTabChange = (event, newValue) => {
    console.log('Tab change triggered:', newValue);
    setActiveTab(newValue);

    const selectedCategoryItem = categories[newValue];

    if (selectedCategoryItem) {
      console.log('Selected category from tab change:', selectedCategoryItem);
      // Update selected service and category key in the parent component
      setSelectedService(selectedCategoryItem.categoryName);
      setCategoryKey(selectedCategoryItem.categoryKey);

      // Make API call for the selected category
      makeApiCall(selectedCategoryItem);

      // Notify parent component about the category change
      if (onCategoryChange) {
        console.log('Calling onCategoryChange from handleTabChange:', selectedCategoryItem);
        onCategoryChange(selectedCategoryItem);
      }
    }
  };

  // Return null if should redirect (moved to end to avoid hooks violation)
  if (shouldRedirect) {
    return null; // Let the parent handle the redirect
  }

  return (
    <>
      {/* Session Expired Modal */}
      <Dialog open={showSessionModal} maxWidth="xs" fullWidth>
        <DialogTitle sx={{ textAlign: "center", fontWeight: 700 }}>Session Expired</DialogTitle>
        <DialogContent>
          <Typography sx={{ textAlign: "center", mb: 2 }}>
            Your session has expired. Please sign in again to continue.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
          <Button
            variant="contained"
            color="primary"
            onClick={handleSignIn}
            sx={{ textTransform: "none", fontWeight: 600 }}
          >
            Sign In
          </Button>
        </DialogActions>
      </Dialog>

      <Box
        sx={{
          borderRadius: "18px 18px 0px 0px",
          borderBottom: 1,
          borderColor: "divider",
          overflowX: "auto",
          backgroundColor: "#027BFE", // Blue background
          padding: "1rem",
        }}
      >
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          textColor="inherit"
          sx={{
            "& .MuiTabs-indicator": { backgroundColor: "white" }, // White indicator for selected tab
          }}
        >
          {categories.map((category, index) => (
            <Tab
              key={index}
              label={category.categoryName}
              icon={
                category.customIcon ? (
                  <Box sx={{ width: 32, height: 32, marginRight: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {React.cloneElement(category.customIcon, { sx: { ...category.customIcon.props.sx, color: 'black', fontSize: 24 } })}
                  </Box>
                ) : (
                  <Avatar
                    src={category.iconUrl}
                    alt={category.categoryName}
                    sx={{ width: 32, height: 32, marginRight: 1 }} // Icon size
                  />
                )
              }
              value={index}
              sx={{
                color: "white", // Default text color (white for contrast)
                "&.Mui-selected": {
                  color: "white", // Text color when selected (white for contrast)
                  fontWeight: "bold", // Bold text for selected tab
                },
                "& .MuiTab-iconWrapper": {
                  color: "white", // Icon color (white for contrast)
                },
                "&:hover": {
                  backgroundColor: "rgba(255, 255, 255, 0.1)", // Light white overlay on hover
                },
              }}
            />
          ))}
        </Tabs>
      </Box>
    </>
  );
};

export default ServiceTabs;