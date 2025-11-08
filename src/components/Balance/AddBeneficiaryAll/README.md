# Add Beneficiary All - Modular Components

This folder contains the refactored and modularized Add Beneficiary components.

## Components

### 1. AddBeneficiaryAll.jsx
- Main component that combines the form and table
- Handles data fetching and state management
- Provides callbacks for refreshing data

### 2. AddBeneficiaryForm.jsx
- Handles the beneficiary addition form
- Includes payment functionality
- Uses SweetAlert2 for user feedback
- Includes Terms & Conditions modal
- Supports IPIN/MPIN authentication

### 3. BeneficiaryTable.jsx
- Displays the list of beneficiaries
- Includes search functionality
- Handles beneficiary deletion with confirmation
- Uses SweetAlert2 for user feedback

## Features

- **Clean Architecture**: Separated concerns with individual components
- **SweetAlert2 Integration**: Proper API response messages with beautiful popups
- **Error Handling**: Comprehensive error handling for all API responses
- **Search Functionality**: Search beneficiaries by name, account number, etc.
- **Responsive Design**: Mobile-friendly UI components
- **Confirmation Dialogs**: User confirmation for destructive actions

## API Response Handling

The components handle all the API responses you specified:
- Success (200 OK): "Beneficiary added successfully"
- Conflict (409): "Account already registered"
- Bad Request (400): "Invalid IFS Code" or "Invalid Account"
- Failed status: Generic failure messages

## Usage

```jsx
import { AddBeneficiaryAll } from './AddBeneficiaryAll';

// Use the main component
<AddBeneficiaryAll />

// Or use individual components
import { AddBeneficiaryForm, BeneficiaryTable } from './AddBeneficiaryAll';
```

## Notes

- The verify bank functionality is commented out but preserved for future use
- All popup components are replaced with SweetAlert2
- The code maintains backward compatibility with existing imports
