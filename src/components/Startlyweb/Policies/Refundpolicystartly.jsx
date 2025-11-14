// import { Box } from '@mui/material'
// import React from 'react'

// const Refundpolicystartly = () => {
//   return (
//     <Box>Refundpolicystartly</Box>
//   )
// }

// export default Refundpolicystartly


import { Box, Container, Typography, Divider, Paper, Alert } from '@mui/material';
import { RefreshCw, Clock, AlertCircle, CheckCircle, XCircle, Phone, Mail, MapPin } from 'lucide-react';
import React from 'react';

const RefundPolicyStartly = () => {
  return (
    <Box sx={{ bgcolor: '#f5f7fa', minHeight: '100vh', py: 8 }}>
      <Container maxWidth="lg">
        <Paper elevation={3} sx={{ borderRadius: 3, overflow: 'hidden' }}>
          {/* Header Section */}
          <Box sx={{ bgcolor: '#1976d2', color: 'white', p: 5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <RefreshCw size={40} />
              <Typography variant="h3" sx={{ fontWeight: 700 }}>
                Refund and Cancellation Policy
              </Typography>
            </Box>
            <Typography variant="body1" sx={{ opacity: 0.95, mb: 1 }}>
              Last Updated: November 14, 2024
            </Typography>
            <Typography variant="body1" sx={{ opacity: 0.95 }}>
              Effective Date: January 1, 2024
            </Typography>
          </Box>

          <Box sx={{ p: { xs: 3, md: 6 } }}>
            {/* Introduction */}
            <Box sx={{ mb: 6 }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 3 }}>
                1. Introduction
              </Typography>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8, mb: 2 }}>
                At Startly Ecosystem Pvt. Ltd., we strive to provide seamless and reliable services to all our users. This Refund and Cancellation Policy outlines the terms and conditions for refunds and cancellations across all our services including Digital Wallet (Startly Pay), BBPS Utility Services, and Travel Solutions (TBO Services).
              </Typography>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8 }}>
                By using our services, you acknowledge and agree to the terms specified in this policy. We recommend reading this policy carefully before making any transaction.
              </Typography>
            </Box>

            <Divider sx={{ my: 4 }} />

            {/* General Refund Policy */}
            <Box sx={{ mb: 6 }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 3 }}>
                2. General Refund Policy
              </Typography>
              
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
                2.1 Refund Eligibility
              </Typography>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8, mb: 3 }}>
                Refunds are processed only under the following circumstances:
              </Typography>
              <Box component="ul" sx={{ pl: 4, mb: 3, color: '#333', lineHeight: 2 }}>
                <li>Transaction failure where amount has been debited from your account</li>
                <li>Duplicate transactions due to technical errors</li>
                <li>Service not delivered despite successful payment</li>
                <li>Cancellation as per service-specific cancellation terms</li>
                <li>Technical glitches resulting in incorrect charges</li>
              </Box>

              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
                2.2 Refund Processing Time
              </Typography>
              <Box sx={{ bgcolor: '#e3f2fd', p: 3, borderRadius: 2, mb: 3, border: '1px solid #2196f3' }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                  <Clock size={24} color="#1976d2" />
                  <Box>
                    <Typography variant="body1" sx={{ color: '#1565c0', fontWeight: 600, mb: 1 }}>
                      Standard Processing Timeline
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#333', lineHeight: 1.8 }}>
                      • Wallet refunds: 24-48 hours<br/>
                      • Bank account refunds: 5-7 business days<br/>
                      • Credit/Debit card refunds: 7-10 business days<br/>
                      • UPI refunds: 3-5 business days
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
                2.3 Non-Refundable Scenarios
              </Typography>
              <Alert severity="warning" icon={<AlertCircle size={20} />} sx={{ mb: 3 }}>
                <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                  Refunds will NOT be processed in the following cases:
                </Typography>
                <Typography variant="body2" sx={{ lineHeight: 1.8 }}>
                  • User error in entering incorrect details (mobile number, account number, etc.)<br/>
                  • Change of mind after successful transaction completion<br/>
                  • Services already consumed or utilized<br/>
                  • Violations of Terms and Conditions<br/>
                  • Transactions completed more than 90 days ago
                </Typography>
              </Alert>
            </Box>

            <Divider sx={{ my: 4 }} />

            {/* Digital Wallet Refund Policy */}
            <Box sx={{ mb: 6 }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 3 }}>
                3. Digital Wallet (Startly Pay) Refund Policy
              </Typography>

              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
                3.1 Wallet Top-Up Refunds
              </Typography>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8, mb: 3 }}>
                <strong>Failed Transactions:</strong> If your payment fails but the amount is debited from your bank account, the refund will be initiated automatically within 24 hours. The amount will be credited to your Startly Pay wallet or original payment source based on your preference.
              </Typography>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8, mb: 3 }}>
                <strong>Duplicate Charges:</strong> In case of duplicate charges due to technical issues, one transaction amount will be refunded to your wallet within 48 hours of reporting.
              </Typography>

              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
                3.2 Wallet-to-Wallet Transfers
              </Typography>
              <Alert severity="error" icon={<XCircle size={20} />} sx={{ mb: 3 }}>
                <Typography variant="body2">
                  Wallet-to-wallet transfers are <strong>non-refundable</strong> once completed. Please verify recipient details carefully before confirming any transfer.
                </Typography>
              </Alert>

              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
                3.3 Wallet Balance Withdrawal
              </Typography>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8, mb: 2 }}>
                You may request withdrawal of your wallet balance to your registered bank account:
              </Typography>
              <Box component="ul" sx={{ pl: 4, mb: 3, color: '#333', lineHeight: 2 }}>
                <li>Minimum withdrawal amount: ₹100</li>
                <li>Maximum withdrawal amount: ₹50,000 per transaction</li>
                <li>Processing time: 3-5 business days</li>
                <li>No charges for withdrawals (subject to KYC completion)</li>
              </Box>
            </Box>

            <Divider sx={{ my: 4 }} />

            {/* BBPS Services Refund Policy */}
            <Box sx={{ mb: 6 }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 3 }}>
                4. BBPS Utility Services Refund Policy
              </Typography>

              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
                4.1 Mobile & DTH Recharge
              </Typography>
              <Box sx={{ bgcolor: '#fff3e0', p: 3, borderRadius: 2, mb: 3, border: '1px solid #ff9800' }}>
                <Typography variant="body1" sx={{ color: '#e65100', fontWeight: 600, mb: 2 }}>
                  Important Notice
                </Typography>
                <Typography variant="body2" sx={{ color: '#333', lineHeight: 1.8 }}>
                  Mobile and DTH recharges are <strong>non-refundable and non-cancellable</strong> once processed successfully. However, refunds will be initiated in the following cases:
                </Typography>
              </Box>
              <Box component="ul" sx={{ pl: 4, mb: 3, color: '#333', lineHeight: 2 }}>
                <li><strong>Failed Recharge:</strong> Amount debited but recharge not received - Refund within 24-48 hours</li>
                <li><strong>Incorrect Operator Selection:</strong> No refund, but we'll attempt to resolve with the operator</li>
                <li><strong>Wrong Number Entry:</strong> User responsibility - No refund applicable</li>
              </Box>

              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
                4.2 Electricity, Gas, and Water Bill Payments
              </Typography>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8, mb: 2 }}>
                <strong>Payment Failure:</strong> If payment fails after amount deduction, refund will be processed within 5-7 business days to your original payment method.
              </Typography>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8, mb: 2 }}>
                <strong>Duplicate Payments:</strong> If the same bill is paid twice due to technical error, the duplicate amount will be refunded within 7-10 business days after verification with the biller.
              </Typography>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8, mb: 3 }}>
                <strong>Overpayment:</strong> Contact the respective utility provider directly. Startly cannot process refunds for overpayments as the amount is transferred to the biller.
              </Typography>

              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
                4.3 Insurance and Loan EMI Payments
              </Typography>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8, mb: 2 }}>
                These payments are processed through BBPS and are subject to the policies of the respective institution:
              </Typography>
              <Box component="ul" sx={{ pl: 4, mb: 3, color: '#333', lineHeight: 2 }}>
                <li>Failed payments will be refunded within 7-10 business days</li>
                <li>For payment disputes, coordinate with the institution and Startly support</li>
                <li>Refund for successful payments must be requested from the institution directly</li>
              </Box>
            </Box>

            <Divider sx={{ my: 4 }} />

            {/* Travel Services Refund Policy */}
            <Box sx={{ mb: 6 }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 3 }}>
                5. Travel Solutions (TBO Services) Refund Policy
              </Typography>

              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
                5.1 Flight Bookings
              </Typography>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8, mb: 2 }}>
                Flight cancellations and refunds are governed by the airline's fare rules and policies:
              </Typography>
              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" sx={{ color: '#333', fontWeight: 600, mb: 1 }}>
                  Refundable Tickets:
                </Typography>
                <Box component="ul" sx={{ pl: 4, color: '#333', lineHeight: 2, mb: 2 }}>
                  <li>Cancellation charges as per airline policy will apply</li>
                  <li>Refund processing: 7-14 business days from cancellation date</li>
                  <li>Startly service fee: Non-refundable</li>
                </Box>
                <Typography variant="body2" sx={{ color: '#333', fontWeight: 600, mb: 1 }}>
                  Non-Refundable Tickets:
                </Typography>
                <Box component="ul" sx={{ pl: 4, color: '#333', lineHeight: 2 }}>
                  <li>No refund on voluntary cancellation</li>
                  <li>Only airline taxes may be refundable (subject to airline policy)</li>
                  <li>Flight cancellation by airline: Full refund within 14 business days</li>
                </Box>
              </Box>

              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
                5.2 Hotel Bookings
              </Typography>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8, mb: 2 }}>
                Hotel cancellation policies vary by property and booking type:
              </Typography>
              <Box component="ul" sx={{ pl: 4, mb: 3, color: '#333', lineHeight: 2 }}>
                <li><strong>Free Cancellation:</strong> Full refund within 5-7 business days if cancelled within the free cancellation period</li>
                <li><strong>Partial Refund:</strong> Cancellation charges as per hotel policy will be deducted</li>
                <li><strong>Non-Refundable:</strong> No refund on cancellation</li>
                <li><strong>No-Show:</strong> Full booking amount forfeited</li>
              </Box>
              <Alert severity="info" icon={<AlertCircle size={20} />} sx={{ mb: 3 }}>
                <Typography variant="body2">
                  Always check the cancellation policy before booking. The policy is displayed during the booking process and in your confirmation email.
                </Typography>
              </Alert>

              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
                5.3 Bus Bookings
              </Typography>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8, mb: 2 }}>
                Bus ticket cancellations are subject to the bus operator's cancellation policy:
              </Typography>
              <Box sx={{ bgcolor: '#f5f5f5', p: 3, borderRadius: 2, mb: 3 }}>
                <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
                  Standard Cancellation Charges:
                </Typography>
                <Typography variant="body2" sx={{ color: '#333', lineHeight: 1.8 }}>
                  • More than 24 hours before departure: 10-25% charges<br/>
                  • 12-24 hours before departure: 25-50% charges<br/>
                  • 6-12 hours before departure: 50-75% charges<br/>
                  • Less than 6 hours: 100% charges (no refund)<br/>
                  • After departure: No refund
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8, mb: 2 }}>
                <strong>Refund Processing:</strong> 5-7 business days from cancellation date
              </Typography>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8, mb: 3 }}>
                <strong>Startly Service Charges:</strong> ₹20-50 per ticket (non-refundable)
              </Typography>
            </Box>

            <Divider sx={{ my: 4 }} />

            {/* Cancellation Process */}
            <Box sx={{ mb: 6 }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 3 }}>
                6. How to Request a Refund or Cancellation
              </Typography>

              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
                6.1 Through Mobile App
              </Typography>
              <Box component="ol" sx={{ pl: 4, mb: 3, color: '#333', lineHeight: 2 }}>
                <li>Log in to your Startly account</li>
                <li>Navigate to "My Transactions" or "My Bookings"</li>
                <li>Select the transaction you wish to cancel/refund</li>
                <li>Click on "Request Refund" or "Cancel Booking"</li>
                <li>Provide reason and submit the request</li>
                <li>You'll receive a confirmation email with request ID</li>
              </Box>

              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
                6.2 Through Customer Support
              </Typography>
              <Box sx={{ bgcolor: '#e8f5e9', p: 3, borderRadius: 2, mb: 3, border: '1px solid #4caf50' }}>
                <Typography variant="body1" sx={{ color: '#2e7d32', fontWeight: 600, mb: 2 }}>
                  Contact our 24/7 support team
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Phone size={18} color="#2e7d32" />
                    <Typography variant="body2" sx={{ color: '#333' }}>
                      +91-9876543210 (Mon-Fri, 9:00 AM - 6:00 PM IST)
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Mail size={18} color="#2e7d32" />
                    <Typography variant="body2" sx={{ color: '#333' }}>
                      support@startly.com (24/7 support)
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
                6.3 Information Required
              </Typography>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8, mb: 2 }}>
                When requesting a refund, please provide:
              </Typography>
              <Box component="ul" sx={{ pl: 4, mb: 3, color: '#333', lineHeight: 2 }}>
                <li>Transaction ID or Booking ID</li>
                <li>Date and time of transaction</li>
                <li>Amount debited</li>
                <li>Reason for refund request</li>
                <li>Supporting documents (screenshots, receipts, etc.)</li>
                <li>Preferred refund method (wallet/bank account)</li>
              </Box>
            </Box>

            <Divider sx={{ my: 4 }} />

            {/* Refund Status Tracking */}
            <Box sx={{ mb: 6 }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 3 }}>
                7. Refund Status Tracking
              </Typography>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8, mb: 3 }}>
                You can track the status of your refund request through:
              </Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mb: 3 }}>
                <Box sx={{ bgcolor: '#f5f5f5', p: 3, borderRadius: 2 }}>
                  <CheckCircle size={32} color="#4caf50" style={{ marginBottom: 8 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    Mobile App
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#666', lineHeight: 1.8 }}>
                    Check "My Requests" section in your profile for real-time status updates
                  </Typography>
                </Box>
                <Box sx={{ bgcolor: '#f5f5f5', p: 3, borderRadius: 2 }}>
                  <Mail size={32} color="#2196f3" style={{ marginBottom: 8 }} />
                  <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                    Email Notifications
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#666', lineHeight: 1.8 }}>
                    Receive automatic updates at each stage of refund processing
                  </Typography>
                </Box>
              </Box>

              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
                Refund Request Stages
              </Typography>
              <Box component="ol" sx={{ pl: 4, mb: 3, color: '#333', lineHeight: 2 }}>
                <li><strong>Submitted:</strong> Refund request received</li>
                <li><strong>Under Review:</strong> Our team is verifying your request</li>
                <li><strong>Approved:</strong> Refund has been approved and processing initiated</li>
                <li><strong>Processed:</strong> Amount refunded to your account</li>
                <li><strong>Rejected:</strong> Request doesn't meet refund criteria (reason provided)</li>
              </Box>
            </Box>

            <Divider sx={{ my: 4 }} />

            {/* Special Circumstances */}
            <Box sx={{ mb: 6 }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 3 }}>
                8. Special Circumstances
              </Typography>

              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
                8.1 Force Majeure Events
              </Typography>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8, mb: 3 }}>
                In case of unforeseen circumstances such as natural disasters, pandemics, government restrictions, or system failures beyond our control, refund processing may be delayed. We will make every effort to process refunds as soon as possible and keep you informed throughout the process.
              </Typography>

              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
                8.2 Fraudulent Transactions
              </Typography>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8, mb: 3 }}>
                If you notice any unauthorized or fraudulent transaction on your account, immediately report it to our customer support. We will investigate and take appropriate action. Refunds for fraudulent transactions will be processed after verification, typically within 10-15 business days.
              </Typography>

              <Typography variant="h6" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
                8.3 Account Closure
              </Typography>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8, mb: 2 }}>
                If you wish to close your Startly account:
              </Typography>
              <Box component="ul" sx={{ pl: 4, mb: 3, color: '#333', lineHeight: 2 }}>
                <li>Complete all pending transactions and bookings</li>
                <li>Request withdrawal of your wallet balance</li>
                <li>Wait for any pending refunds to be processed</li>
                <li>Contact support to initiate account closure</li>
                <li>Remaining balance (if any) will be refunded to your bank account within 15 business days</li>
              </Box>
            </Box>

            <Divider sx={{ my: 4 }} />

            {/* Dispute Resolution */}
            <Box sx={{ mb: 6 }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 3 }}>
                9. Dispute Resolution
              </Typography>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8, mb: 2 }}>
                If you disagree with a refund decision or have concerns about the refund process:
              </Typography>
              <Box component="ol" sx={{ pl: 4, mb: 3, color: '#333', lineHeight: 2 }}>
                <li><strong>Level 1:</strong> Contact customer support with your concern</li>
                <li><strong>Level 2:</strong> If unresolved, escalate to our grievance officer at grievance@startlyecosystem.com</li>
                <li><strong>Level 3:</strong> Response provided within 7 business days</li>
                <li><strong>Level 4:</strong> If still unsatisfied, you may approach consumer forums or banking ombudsman</li>
              </Box>

              <Box sx={{ bgcolor: '#fff3e0', p: 3, borderRadius: 2, border: '1px solid #ff9800' }}>
                <Typography variant="body2" sx={{ color: '#e65100', fontWeight: 600, mb: 1 }}>
                  Grievance Officer
                </Typography>
                <Typography variant="body2" sx={{ color: '#333', lineHeight: 1.8 }}>
                  Name: Customer Relations Team<br/>
                  Email: grievance@startlyecosystem.com<br/>
                  Response Time: 7 business days<br/>
                  Working Hours: Monday - Friday, 10:00 AM - 5:00 PM IST
                </Typography>
              </Box>
            </Box>

            <Divider sx={{ my: 4 }} />

            {/* Policy Updates */}
            <Box sx={{ mb: 6 }}>
              <Typography variant="h4" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 3 }}>
                10. Policy Updates and Amendments
              </Typography>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8, mb: 2 }}>
                Startly Ecosystem reserves the right to modify this Refund and Cancellation Policy at any time. Changes will be effective immediately upon posting on our website and mobile application. We will notify users of material changes through:
              </Typography>
              <Box component="ul" sx={{ pl: 4, mb: 3, color: '#333', lineHeight: 2 }}>
                <li>Email notification to registered users</li>
                <li>In-app notification</li>
                <li>Website banner announcement</li>
              </Box>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8 }}>
                Your continued use of our services after any changes to this policy constitutes acceptance of the revised terms.
              </Typography>
            </Box>

            <Divider sx={{ my: 4 }} />

            {/* Contact Information */}
            <Box sx={{ bgcolor: '#f5f5f5', p: 4, borderRadius: 2, mb: 4 }}>
              <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 3 }}>
                11. Contact Information
              </Typography>
              <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8, mb: 3 }}>
                For any questions or concerns regarding refunds and cancellations, please contact us:
              </Typography>
              
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                  <Mail size={20} color="#1976d2" />
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: '#1a1a1a' }}>
                      Email
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#666' }}>
                      General Support: support@startly.com
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#666' }}>
                      Primary Contact: contact@startlyecosystem.com
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                  <Phone size={20} color="#1976d2" />
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: '#1a1a1a' }}>
                      Phone
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#666' }}>
                      Customer Support: +91 (555) 123-4567
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#666' }}>
                      Primary: +91-9876543210
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#666', fontSize: '0.75rem', mt: 0.5 }}>
                      Mon-Fri, 9:00 AM - 6:00 PM IST | Sat, 10:00 AM - 4:00 PM IST
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                  <MapPin size={20} color="#1976d2" />
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: '#1a1a1a' }}>
                      Registered Office
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#666', lineHeight: 1.6 }}>
                      2nd Floor, Golden Empire, near Croma - Baner,<br/>
                      Rajyog Cooperative Housing Society, Veerbhadra Nagar,<br/>
                      Baner, Pune, Maharashtra 411045
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                  <MapPin size={20} color="#1976d2" />
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: '#1a1a1a' }}>
                      Corporate Office
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#666', lineHeight: 1.6 }}>
                      Bandra-Kurla Complex, Mumbai 400051, India
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Box>

            {/* Important Notes */}
            <Box sx={{ bgcolor: '#e3f2fd', p: 4, borderRadius: 2, border: '2px solid #2196f3' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <AlertCircle size={28} color="#1976d2" />
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#1976d2' }}>
                  Important Reminders
                </Typography>
              </Box>
              <Box component="ul" sx={{ pl: 3, mb: 0, color: '#1565c0', lineHeight: 2 }}>
                <li>Always verify transaction details before confirming payment</li>
                <li>Keep transaction receipts and confirmation emails for reference</li>
                <li>Report failed transactions within 24 hours for faster resolution</li>
                <li>Check cancellation policies before making travel bookings</li>
                <li>Ensure your contact information is up to date for refund notifications</li>
                <li>Service charges and convenience fees are non-refundable unless otherwise stated</li>
              </Box>
            </Box>

            {/* Acknowledgment */}
            <Box sx={{ mt: 6, bgcolor: '#f9fbe7', p: 4, borderRadius: 2, border: '1px solid #cddc39' }}>
              <Typography variant="h6" sx={{ fontWeight: 600, color: '#827717', mb: 2 }}>
                Acknowledgment
              </Typography>
              <Typography variant="body2" sx={{ color: '#333', lineHeight: 1.8 }}>
                By using Startly's services and making transactions through our platform, you acknowledge that you have read, understood, and agree to be bound by this Refund and Cancellation Policy. This policy is subject to the Terms and Conditions of Startly Ecosystem Pvt. Ltd.
              </Typography>
            </Box>

            {/* Footer Note */}
            <Box sx={{ mt: 4, pt: 4, borderTop: '1px solid #e0e0e0' }}>
              <Typography variant="body2" sx={{ color: '#666', textAlign: 'center', lineHeight: 1.8 }}>
                © 2024 Startly Ecosystem Pvt. Ltd. All rights reserved.<br/>
                For the most up-to-date version of this policy, please visit our website or mobile application.
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
};

export default RefundPolicyStartly;