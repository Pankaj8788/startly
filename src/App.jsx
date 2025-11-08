import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FlightBookingDetails from "./components/retailerservicespages/FlightBooking/FlightBookingDetails";
// ... other imports ...

function App() {
    return (
        <Router>
            <Routes>
                {/* ... other routes ... */}
                <Route path="/flight-booking" element={<FlightBookingDetails />} />
            </Routes>
        </Router>
    );
}

export default App; 