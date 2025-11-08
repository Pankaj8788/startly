import { useBooking } from "./BookingContext";

const HotelResults = () => {
    const { bookingData } = useBooking(); // Retrieve stored data
    console.log(bookingData);
    return (
        <div>
            <h2>Stored Booking Details</h2>
            <p><strong>City:</strong> {bookingData.selectedCity}</p>
            <p><strong>Check-in Date:</strong> {bookingData.checkInDate}</p>
            <p><strong>Check-out Date:</strong> {bookingData.checkOutDate}</p>
            <p><strong>Rooms:</strong> {bookingData.rooms}</p>
            <p><strong>Adults:</strong> {bookingData.adults}</p>
            <p><strong>Children:</strong> {bookingData.children}</p>
        </div>
    );
};

export default HotelResults;
