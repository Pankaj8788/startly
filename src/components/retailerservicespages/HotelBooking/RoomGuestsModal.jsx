import React, { useState } from "react";
import {
    Grid,
    Typography,
    TextField,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
} from "@mui/material";

const RoomGuestsModal = () => {
    const [open, setOpen] = useState(false);
    const [rooms, setRooms] = useState(1);
    const [adults, setAdults] = useState(1);
    const [childrenCount, setChildrenCount] = useState(0);
    const [childrenAges, setChildrenAges] = useState([]);

    const handleOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleChildrenCountChange = (e) => {
        const count = Number(e.target.value);
        setChildrenCount(count);
        // Initialize the children ages array with default values (e.g., empty or a default age)
        setChildrenAges(new Array(count).fill(""));
    };

    const handleChildAgeChange = (index, value) => {
        const updatedAges = [...childrenAges];
        updatedAges[index] = value;
        setChildrenAges(updatedAges);
    };

    return (
        <>
            {/* TextField to trigger the modal */}
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <Typography
                        variant="body2"
                        sx={{
                            fontFamily: "Open Sans",
                            fontWeight: 600,
                            fontSize: "14px",
                            lineHeight: "100%",
                            letterSpacing: "0%",
                            mb: 1,
                        }}
                    >
                        Room & Guests
                    </Typography>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <TextField
                        fullWidth
                        variant="outlined"
                        sx={{
                            cursor: "pointer", // shows clickable cursor
                            width: "100%", // Ensure it fills its container width
                        }}
                        onClick={handleOpen}
                        // Display a summary of current selections
                        value={`Rooms: ${rooms}, Adults: ${adults}, Children: ${childrenCount}`}
                        InputProps={{
                            readOnly: true,
                        }}
                    />
                </Grid>
            </Grid>

            {/* Modal (Dialog) for room and guest selection */}
            <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
                <DialogTitle>Select Room & Guest Options</DialogTitle>
                <DialogContent>
                    <Grid container spacing={2} sx={{ mt: 1 }}>
                        {/* Rooms selection */}
                        <Grid item xs={12} sm={6} md={4} lg={3}>
                            <FormControl fullWidth>
                                <InputLabel id="rooms-label">Rooms</InputLabel>
                                <Select
                                    labelId="rooms-label"
                                    value={rooms}
                                    label="Rooms"
                                    onChange={(e) => setRooms(e.target.value)}
                                >
                                    {[...Array(5).keys()].map((num) => (
                                        <MenuItem key={num + 1} value={num + 1}>
                                            {num + 1}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>

                        {/* Adults selection */}
                        <Grid item xs={12}>
                            <FormControl fullWidth>
                                <InputLabel id="adults-label">Adults</InputLabel>
                                <Select
                                    labelId="adults-label"
                                    value={adults}
                                    label="Adults"
                                    onChange={(e) => setAdults(e.target.value)}
                                >
                                    {[...Array(10).keys()].map((num) => (
                                        <MenuItem key={num + 1} value={num + 1}>
                                            {num + 1}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>

                        {/* Children selection */}
                        <Grid item xs={12}>
                            <FormControl fullWidth>
                                <InputLabel id="children-label">Children</InputLabel>
                                <Select
                                    labelId="children-label"
                                    value={childrenCount}
                                    label="Children"
                                    onChange={handleChildrenCountChange}
                                >
                                    {[...Array(6).keys()].map((num) => (
                                        <MenuItem key={num} value={num}>
                                            {num}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>

                        {/* Conditionally render child age selectors if childrenCount > 0 */}
                        {childrenCount > 0 &&
                            childrenAges.map((age, index) => (
                                <Grid item xs={12} key={index}>
                                    <FormControl fullWidth>
                                        <InputLabel id={`child-age-label-${index}`}>
                                            Child {index + 1} Age
                                        </InputLabel>
                                        <Select
                                            labelId={`child-age-label-${index}`}
                                            value={age}
                                            label={`Child ${index + 1} Age`}
                                            onChange={(e) =>
                                                handleChildAgeChange(index, e.target.value)
                                            }
                                        >
                                            {/* For age range 0 to 12 */}
                                            {Array.from({ length: 12 }, (_, i) => i).map((ageValue) => (
                                                <MenuItem key={ageValue} value={ageValue}>
                                                    {ageValue}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>
                                </Grid>
                            ))}
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button
                        onClick={() => {
                            // You might want to update the parent component or state with the selection here.
                            handleClose();
                        }}
                    >
                        OK
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
};

export default RoomGuestsModal;
