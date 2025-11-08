import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';

const PayInTransactionTable = ({ response }) => {
  if (response.data.statusCodeValue !== 200) {
    return <div>Error fetching transactions.</div>;
  }

  const transactionData = response.body.data;

  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead style={{ backgroundColor: '#027BFE', color: 'white' }}>
          <TableRow>
            <TableCell>Sr. No</TableCell>
            <TableCell>Transaction ID</TableCell>
            <TableCell>First Name</TableCell>
            <TableCell>Phone</TableCell>
            <TableCell>Mode</TableCell>
            <TableCell>Added On</TableCell>
            <TableCell>Error Message</TableCell>
            <TableCell>PayIn Amount</TableCell>
            <TableCell>Amount</TableCell>
            <TableCell>Card Type</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {transactionData.map((txn, index) => (
            <TableRow key={txn.id}>
              <TableCell>{index + 1}</TableCell>
              <TableCell>{txn.txnid}</TableCell>
              <TableCell>{txn.firstname || 'N/A'}</TableCell>
              <TableCell>{txn.phone || 'N/A'}</TableCell>
              <TableCell>{txn.mode || 'N/A'}</TableCell>
              <TableCell>{new Date(txn.addedon).toLocaleString()}</TableCell>
              <TableCell>{txn.errorMessage || 'N/A'}</TableCell>
              <TableCell>{txn.netAmountDebit}</TableCell>
              <TableCell>{txn.amount}</TableCell>
              <TableCell>{txn.cardType || 'N/A'}</TableCell>
              <TableCell>{txn.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default PayInTransactionTable;
