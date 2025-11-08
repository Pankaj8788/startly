# Hotel Booking Report Component

## Overview
The `HotelBookingReport` component displays hotel booking transactions in a comprehensive report format. It fetches data from the hotel booking API and presents it in an organized, user-friendly interface.

## Features
- **Real-time Data**: Fetches hotel booking data from the API on component mount
- **Summary Dashboard**: Shows total bookings, total amount, and active bookings
- **Detailed View**: Expandable accordion sections for each booking
- **Error Handling**: Comprehensive error handling for network issues and API errors
- **Loading States**: User-friendly loading indicators
- **Responsive Design**: Works on desktop and mobile devices

## API Endpoint
- **URL**: `http://localhost:5001/myapp/hotels/hotelbookingtransactions`
- **Method**: GET
- **Authentication**: Bearer token from sessionStorage (`jwtToken`)

## Route
- **Path**: `/hotelbookingreport`
- **Protection**: Protected route requiring authentication

## Data Structure
The component expects the API to return an array of booking objects with the following structure:

```javascript
{
  bookingId: string,
  confirmationNo: string,
  hotelBookingStatus: string,
  invoiceAmount: number,
  checkInDate: string,
  checkOutDate: string,
  hotelName: string,
  addressLine1: string,
  city: string,
  invoiceNo: string,
  invoiceCreatedOn: string,
  openingBalance: number,
  closingBalance: number,
  transactionId: string,
  responseData: string, // JSON string containing passenger details
  bookingDate: string
}
```

## Usage
The component is automatically loaded when navigating to `/hotelbookingreport` and requires a valid JWT token in sessionStorage.

## Error Handling
- Network connectivity issues
- API authentication failures
- Invalid data formats
- Missing or malformed response data

## Dependencies
- Material-UI components
- React hooks (useState, useEffect)
- SessionStorage for JWT token 