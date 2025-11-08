import { Box, Button, Grid2, Typography } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import HierarchyTable from "./HierarchyTable";
import { useEffect, useState } from "react";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import axios from "axios";

const UserHierarchyPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { hierarchyData, partnerName, breadcrumb } = location.state || {};
    const [parentData, setParentData] = useState([]);
    const [childData, setChildData] = useState([]);
    const [history, setHistory] = useState([]);
    const [currentBreadcrumb, setCurrentBreadcrumb] = useState(breadcrumb);

    useEffect(() => {
      if (hierarchyData?.parent) {
        setParentData(hierarchyData.parent);
      }
      if (hierarchyData?.child) {
        setChildData(hierarchyData.child);
      }
    }, [hierarchyData]);

    const handleSeeHierarchy = async (row) => {
        try {
          const response = await axios.get(
            `https://testapi.ipaisa.co.in/myapp/auth/hierarchyFlowChart`,
            { params: { userId: row.userId } }
          );
    
          // Store deep copies to prevent state mutation
          setHistory((prev) => [
            ...prev,
            {
              childData: JSON.parse(JSON.stringify(childData)), // Deep copy
              parentData: JSON.parse(JSON.stringify(parentData)), // Deep copy
              breadcrumb: [...currentBreadcrumb],
            },
          ]);
    
          setChildData(response.data.body.child || []);
          setParentData(response.data.body.parent || []);
          setCurrentBreadcrumb((prev) => [...prev, row.userId]);
        } catch (error) {
          console.error("Error fetching hierarchy data:", error);
        }
    };
    
    
      
    
      const toggleUserStatus = async (userId, currentStatus) => {
        const token = sessionStorage.getItem("jwtToken");
        try {
          const response = await axios.put(
            `https://testapi.ipaisa.co.in/myapp/admin/changeStatus/${userId}`,
            { userId }, // Sending userId in the payload
            { headers: { Authorization: `Bearer ${token}` } }
          );
    
          console.log(response);
    
          setChildData((prev) =>
            prev.map((user) =>
              user.userId === userId
                ? {
                    ...user,
                    userStatus: currentStatus === "ACTIVE" ? "INACTIVE" : "ACTIVE",
                  }
                : user
            )
          );
        } catch (error) {
          console.error("Error changing user status:", error);
        }
      };
    
      const togglePayoutStatus = async (userId, currentStatus) => {
        const token = sessionStorage.getItem("jwtToken");
        try {
          const response = await axios.put(
            `https://testapi.ipaisa.co.in/myapp/admin/heirarchyPayouStatusUpdate?userId=${userId}`,
            {
              headers: { Authorization: `Bearer ${token}` },
            }
          );
          console.log(response);
    
          setChildData((prev) =>
            prev.map((user) =>
              user.userId === userId
                ? {
                    ...user,
                    userPayoutStatus:
                      currentStatus === "ACTIVE" ? "INACTIVE" : "ACTIVE",
                  }
                : user
            )
          );
        } catch (error) {
          console.error("Error changing payout status:", error);
        }
      };
    
      const handleBack = () => {
        if (history.length > 0) {
          const lastState = history[history.length - 1]; // Get last saved state
    
          setParentData(lastState.parentData); // Restore parent data
          setChildData(lastState.childData); // Restore child data
          setCurrentBreadcrumb(lastState.breadcrumb); // Restore breadcrumb
          setHistory((prev) => prev.slice(0, -1)); // Remove last state from history
        } else {
          navigate(-1); // Go back if no history
        }
    };
    
    
      

    return (
      <Box sx={{ padding: 3, marginTop: "5%", backgroundColor: "#F4F5FA" }}>
        <Grid2 sx={{ display: "flex", alignItems: "center", gap: "1%" }}>
            <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)} sx={{ color: "white", backgroundColor: "#027BFE"}}>
            Back
            </Button>
            <Grid2 item>
            <Typography>
                <span style={{ fontWeight: "bold", fontSize: "18px" }}>
                {partnerName} {" -> "}
                </span>
                <span style={{ fontSize: "14px" }}>
                {currentBreadcrumb.join(" > ")}
                </span>
            </Typography>
            </Grid2>
        </Grid2>
        <HierarchyTable title="Parent Hierarchy" 
            data={parentData} 
            showActions={false} 
        />
        <HierarchyTable title="Child Hierarchy" 
            data={childData} 
            showActions={true} 
            handleBack={handleBack}
            handleSeeHierarchy={handleSeeHierarchy} 
            toggleUserStatus={toggleUserStatus} 
            togglePayoutStatus={togglePayoutStatus}  
        />
      </Box>
    );
  };
  
  export default UserHierarchyPage;