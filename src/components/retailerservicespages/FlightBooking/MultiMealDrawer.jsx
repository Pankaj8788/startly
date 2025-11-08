import React, { useState } from "react";
import {
    SwipeableDrawer,
    Box,
    Typography,
    IconButton,
    Grid,
    Card,
    CardContent,
    CardActions,
    Button,
    CardMedia,
    Accordion,
    AccordionSummary,
    AccordionDetails,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import mealImg from "../../Assets/Services/Flight/mealblurred.jpg";

const MultiMealDrawer = ({
    open,
    onClose,
    onOpen,
    mealData,
    selectedMeals,
    setSelectedMeals,
    passengerCount = 1,
    travelerDetails = [],
    onDone,
}) => {
    const [finalizedTravelerData, setFinalizedTravelerData] = useState([]);

    const handleToggleMeal = (travelerIndex, meal) => {
        setSelectedMeals((prev) => {
            const isSelected = prev?.[travelerIndex]?.Code === meal.Code;

            return {
                ...prev,
                [travelerIndex]: isSelected ? null : meal,
            };
        });
    };

    const handleDone = () => {
        const merged = travelerDetails.map((traveler, index) => ({
            ...traveler,
            selectedMeal: selectedMeals?.[index] || null,
        }));

        setFinalizedTravelerData(merged);
        console.log("Final Traveler + Meal Data:", merged);
        
        if (onDone) {
            onDone(selectedMeals);
        }
        onClose();
    };

    const renderMealOptions = (travelerIndex) => {
        // Get the first array from mealData (which is an array of arrays)
        const mealList = mealData?.[0] || [];

        if (!Array.isArray(mealList) || mealList.length === 0) {
            return (
                <Typography variant="body1" color="textSecondary">
                    No meal options available.
                </Typography>
            );
        }

        return (
            <Grid container spacing={2}>
                {mealList.map((meal, index) => {
                    const isSelected = selectedMeals?.[travelerIndex]?.Code === meal.Code;

                    return (
                        <Grid item xs={12} sm={6} md={4} key={index}>
                            <Card>
                                <CardMedia
                                    component="img"
                                    height="120"
                                    image={mealImg}
                                    alt="Meal"
                                />
                                <CardContent>
                                    <Typography variant="h6" fontWeight="bold">
                                        {meal.Description || meal.label}
                                    </Typography>
                                    <Typography variant="body2" color="textSecondary">
                                        Price:{" "}
                                        <strong>
                                            {meal.Currency === "INR" ? "₹" : meal.Currency} {meal.Price}
                                        </strong>
                                    </Typography>
                                </CardContent>
                                <CardActions>
                                    <Button
                                        variant="outlined"
                                        color={isSelected ? "secondary" : "primary"}
                                        size="small"
                                        onClick={() => handleToggleMeal(travelerIndex, meal)}
                                        fullWidth
                                    >
                                        {isSelected ? "Remove" : "Select"}
                                    </Button>
                                </CardActions>
                            </Card>
                        </Grid>
                    );
                })}
            </Grid>
        );
    };

    return (
        <SwipeableDrawer anchor="right" open={open} onClose={onClose} onOpen={onOpen}>
            <Box sx={{ width: 950, p: 3, mb: "150px" }}>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="h6" fontWeight="bold">
                        Select Meal
                    </Typography>
                    <IconButton onClick={onClose}>
                        <CloseIcon />
                    </IconButton>
                </Box>

                <Box mt={3}>
                    {Array.isArray(travelerDetails) && travelerDetails.length > 0 ? (
                        travelerDetails.map((traveler, index) => (
                            <Accordion key={index} defaultExpanded>
                                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                    <Typography variant="subtitle1" fontWeight="bold">
                                        {traveler.firstName && traveler.lastName
                                            ? `${traveler.title} ${traveler.firstName} ${traveler.lastName}`
                                            : `Traveler ${index + 1}`}
                                    </Typography>
                                </AccordionSummary>
                                <AccordionDetails>{renderMealOptions(index)}</AccordionDetails>
                            </Accordion>
                        ))
                    ) : (
                        <Typography variant="body1" color="textSecondary">
                            Please add traveler details first
                        </Typography>
                    )}
                </Box>
            </Box>

            <Box
                sx={{
                    background: "#e3e3e3",
                    width: "100%",
                    height: "10%",
                    position: "fixed",
                    bottom: 0,
                    padding: "16px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <Typography variant="h6" color="primary">
                    Total Price:{" "}
                    <strong>
                        ₹{" "}
                        {Object.values(selectedMeals || {}).reduce((total, meal) => {
                            if (meal?.Price) return total + meal.Price;
                            return total;
                        }, 0)}
                    </strong>
                </Typography>

                <Button 
                    variant="contained" 
                    color="primary" 
                    onClick={handleDone}
                    disabled={Object.keys(selectedMeals || {}).length === 0}
                >
                    Confirm Selection
                </Button>
            </Box>
        </SwipeableDrawer>
    );
};

export default MultiMealDrawer; 