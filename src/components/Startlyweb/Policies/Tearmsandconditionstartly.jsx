// import { Box } from '@mui/material'
// import React from 'react'

// const Tearmsandcondition = () => {
//   return (
//     <Box>Tearmsandcondition</Box>
//   )
// }

// export default Tearmsandcondition

import { Box, Container, Typography, Divider } from '@mui/material';
import React from 'react';

const Tearmsandconditionstartly = () => {
  return (
    <Box sx={{ bgcolor: '#f8f9fa', minHeight: '100vh', py: 6 }}>
      <Container maxWidth="lg">
        <Box sx={{ bgcolor: 'white', borderRadius: 2, p: { xs: 3, md: 5 }, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          {/* Header */}
          <Typography variant="h3" sx={{ fontWeight: 700, color: '#1a1a1a', mb: 2 }}>
            Terms and Conditions
          </Typography>
          <Typography variant="body2" sx={{ color: '#666', mb: 1 }}>
            Last Updated: November 14, 2024
          </Typography>
          <Typography variant="body2" sx={{ color: '#666', mb: 4 }}>
            Effective Date: January 1, 2024
          </Typography>

          <Divider sx={{ mb: 4 }} />

          {/* Introduction */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
              1. Introduction
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 2, lineHeight: 1.8 }}>
              Welcome to Startly Ecosystem Pvt. Ltd. ("Startly", "we", "us", or "our"). These Terms and Conditions ("Terms") govern your access to and use of our digital payment platform, mobile application, website, and related services (collectively, the "Services").
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8 }}>
              By accessing or using our Services, you agree to be bound by these Terms. If you do not agree to these Terms, please do not use our Services.
            </Typography>
          </Box>

          {/* Definitions */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
              2. Definitions
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 1, lineHeight: 1.8 }}>
              <strong>"User"</strong> refers to any individual or entity accessing or using our Services.
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 1, lineHeight: 1.8 }}>
              <strong>"Account"</strong> refers to the user profile created to access our Services.
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 1, lineHeight: 1.8 }}>
              <strong>"Digital Wallet"</strong> refers to the Startly Pay wallet service for storing and managing funds.
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8 }}>
              <strong>"Transaction"</strong> refers to any payment, recharge, booking, or bill payment made through our platform.
            </Typography>
          </Box>

          {/* Eligibility */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
              3. Eligibility
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 2, lineHeight: 1.8 }}>
              To use our Services, you must:
            </Typography>
            <Box component="ul" sx={{ pl: 3, color: '#333', lineHeight: 1.8 }}>
              <li>Be at least 18 years of age</li>
              <li>Be a resident of India</li>
              <li>Have the legal capacity to enter into binding contracts</li>
              <li>Provide accurate and complete registration information</li>
              <li>Comply with all applicable laws and regulations</li>
            </Box>
          </Box>

          {/* Account Registration */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
              4. Account Registration and Security
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 2, lineHeight: 1.8 }}>
              <strong>4.1 Registration:</strong> You must create an account to access certain Services. You agree to provide accurate, current, and complete information during registration and to update such information to keep it accurate, current, and complete.
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 2, lineHeight: 1.8 }}>
              <strong>4.2 Account Security:</strong> You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must immediately notify us of any unauthorized use of your account.
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 2, lineHeight: 1.8 }}>
              <strong>4.3 KYC Requirements:</strong> We may require you to complete Know Your Customer (KYC) verification as per regulatory requirements. Failure to complete KYC may limit your access to certain Services.
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8 }}>
              <strong>4.4 Account Suspension:</strong> We reserve the right to suspend or terminate your account if we suspect fraudulent activity, violation of these Terms, or for any other legitimate reason.
            </Typography>
          </Box>

          {/* Services */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
              5. Services Offered
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 2, lineHeight: 1.8 }}>
              Startly provides the following services:
            </Typography>
            <Box component="ul" sx={{ pl: 3, color: '#333', lineHeight: 1.8, mb: 2 }}>
              <li><strong>Digital Wallet (Startly Pay):</strong> Store, transfer, and manage digital funds</li>
              <li><strong>BBPS Integrated Services:</strong> Mobile recharge, DTH recharge, electricity bills, gas booking, water bills, and other utility payments</li>
              <li><strong>Travel Solutions (TBO Services):</strong> Flight, hotel, and bus bookings</li>
              <li><strong>Bharat Connect:</strong> Digital services and business solutions</li>
            </Box>
            <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8 }}>
              We reserve the right to modify, suspend, or discontinue any Service at any time without prior notice.
            </Typography>
          </Box>

          {/* Transactions */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
              6. Transactions and Payments
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 2, lineHeight: 1.8 }}>
              <strong>6.1 Transaction Processing:</strong> All transactions are subject to verification and acceptance. We reserve the right to refuse or cancel any transaction for any reason.
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 2, lineHeight: 1.8 }}>
              <strong>6.2 Payment Methods:</strong> We accept various payment methods including credit/debit cards, net banking, UPI, and wallet balance. All payments are processed securely through our banking partners.
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 2, lineHeight: 1.8 }}>
              <strong>6.3 Transaction Fees:</strong> Certain transactions may be subject to service charges or convenience fees, which will be clearly displayed before transaction completion.
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 2, lineHeight: 1.8 }}>
              <strong>6.4 Transaction Limits:</strong> We may impose transaction limits based on regulatory requirements, risk assessment, or account verification status.
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8 }}>
              <strong>6.5 Failed Transactions:</strong> In case of failed transactions, refunds will be processed as per our Refund and Cancellation Policy. Please allow 5-7 business days for refund processing.
            </Typography>
          </Box>

          {/* User Obligations */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
              7. User Obligations and Prohibited Activities
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 2, lineHeight: 1.8 }}>
              You agree not to:
            </Typography>
            <Box component="ul" sx={{ pl: 3, color: '#333', lineHeight: 1.8 }}>
              <li>Use the Services for any illegal or unauthorized purpose</li>
              <li>Engage in fraudulent activities or money laundering</li>
              <li>Attempt to gain unauthorized access to our systems or networks</li>
              <li>Interfere with or disrupt the Services or servers</li>
              <li>Use automated systems or software to extract data from our platform</li>
              <li>Impersonate any person or entity</li>
              <li>Transmit any viruses, malware, or harmful code</li>
              <li>Violate any applicable laws, regulations, or third-party rights</li>
            </Box>
          </Box>

          {/* Intellectual Property */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
              8. Intellectual Property Rights
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 2, lineHeight: 1.8 }}>
              All content, features, and functionality of the Services, including but not limited to text, graphics, logos, icons, images, audio clips, digital downloads, and software, are the exclusive property of Startly Ecosystem Pvt. Ltd. and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8 }}>
              You may not reproduce, distribute, modify, create derivative works of, publicly display, or exploit any content from our Services without our prior written consent.
            </Typography>
          </Box>

          {/* Privacy */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
              9. Privacy and Data Protection
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8 }}>
              Your privacy is important to us. Our collection, use, and disclosure of personal information is governed by our Privacy Policy. By using our Services, you consent to our Privacy Policy and agree that we may collect, use, and share your information as described therein.
            </Typography>
          </Box>

          {/* Disclaimers */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
              10. Disclaimers and Limitations of Liability
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 2, lineHeight: 1.8 }}>
              <strong>10.1 Service Availability:</strong> While we strive for 99.9% uptime, the Services are provided "as is" and "as available" without any warranties of any kind. We do not guarantee uninterrupted, timely, secure, or error-free service.
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 2, lineHeight: 1.8 }}>
              <strong>10.2 Third-Party Services:</strong> Our platform integrates with third-party service providers (banks, utility companies, travel operators). We are not responsible for the actions, content, or services of these third parties.
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 2, lineHeight: 1.8 }}>
              <strong>10.3 Limitation of Liability:</strong> To the maximum extent permitted by law, Startly shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of the Services.
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8 }}>
              <strong>10.4 Maximum Liability:</strong> Our total liability to you for any claims arising from your use of the Services shall not exceed the amount you paid to us in the six months preceding the claim.
            </Typography>
          </Box>

          {/* Indemnification */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
              11. Indemnification
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8 }}>
              You agree to indemnify, defend, and hold harmless Startly Ecosystem Pvt. Ltd., its affiliates, officers, directors, employees, and agents from any claims, liabilities, damages, losses, costs, or expenses (including reasonable attorneys' fees) arising out of or related to your use of the Services, violation of these Terms, or infringement of any third-party rights.
            </Typography>
          </Box>

          {/* Dispute Resolution */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
              12. Dispute Resolution and Governing Law
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 2, lineHeight: 1.8 }}>
              <strong>12.1 Governing Law:</strong> These Terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law provisions.
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 2, lineHeight: 1.8 }}>
              <strong>12.2 Jurisdiction:</strong> Any disputes arising out of or related to these Terms or the Services shall be subject to the exclusive jurisdiction of the courts in Mumbai, Maharashtra, India.
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8 }}>
              <strong>12.3 Arbitration:</strong> Before initiating any legal proceedings, parties agree to attempt to resolve disputes through good faith negotiations. If unresolved within 30 days, the dispute may be submitted to binding arbitration in accordance with the Arbitration and Conciliation Act, 1996.
            </Typography>
          </Box>

          {/* Modifications */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
              13. Modifications to Terms
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8 }}>
              We reserve the right to modify these Terms at any time. We will notify you of material changes by posting the updated Terms on our website and updating the "Last Updated" date. Your continued use of the Services after such modifications constitutes your acceptance of the updated Terms.
            </Typography>
          </Box>

          {/* Termination */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
              14. Termination
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 2, lineHeight: 1.8 }}>
              <strong>14.1 By You:</strong> You may terminate your account at any time by contacting our customer support. Any remaining wallet balance will be refunded as per our Refund Policy.
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8 }}>
              <strong>14.2 By Us:</strong> We may suspend or terminate your access to the Services immediately, without prior notice or liability, for any reason, including breach of these Terms. Upon termination, your right to use the Services will immediately cease.
            </Typography>
          </Box>

          {/* Miscellaneous */}
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
              15. Miscellaneous
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 2, lineHeight: 1.8 }}>
              <strong>15.1 Entire Agreement:</strong> These Terms constitute the entire agreement between you and Startly regarding the Services and supersede all prior agreements.
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 2, lineHeight: 1.8 }}>
              <strong>15.2 Severability:</strong> If any provision of these Terms is found to be invalid or unenforceable, the remaining provisions shall remain in full force and effect.
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 2, lineHeight: 1.8 }}>
              <strong>15.3 Waiver:</strong> Our failure to enforce any right or provision of these Terms shall not constitute a waiver of such right or provision.
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.8 }}>
              <strong>15.4 Assignment:</strong> You may not assign or transfer these Terms without our prior written consent. We may assign our rights and obligations under these Terms without restriction.
            </Typography>
          </Box>

          {/* Contact Information */}
          <Box sx={{ bgcolor: '#f8f9fa', p: 3, borderRadius: 2, mb: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 600, color: '#1a1a1a', mb: 2 }}>
              16. Contact Information
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 2, lineHeight: 1.8 }}>
              If you have any questions about these Terms and Conditions, please contact us:
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 1 }}>
              <strong>Email:</strong> contact@startlyecosystem.com
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 1 }}>
              <strong>Phone:</strong> +91-9876543210
            </Typography>
            <Typography variant="body1" sx={{ color: '#333', mb: 1 }}>
              <strong>Address:</strong> 2nd Floor, Golden Empire, near Croma - Baner, Rajyog Cooperative Housing Society, Veerbhadra Nagar, Baner, Pune, Maharashtra 411045
            </Typography>
            <Typography variant="body1" sx={{ color: '#333' }}>
              <strong>Business Hours:</strong> Monday - Friday: 9:00 AM - 6:00 PM IST
            </Typography>
          </Box>

          {/* Acknowledgment */}
          <Box sx={{ bgcolor: '#e3f2fd', p: 3, borderRadius: 2, border: '1px solid #2196f3' }}>
            <Typography variant="body1" sx={{ color: '#1976d2', fontWeight: 600, mb: 1 }}>
              Acknowledgment
            </Typography>
            <Typography variant="body2" sx={{ color: '#333', lineHeight: 1.8 }}>
              By using Startly's Services, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions. These Terms form a legally binding agreement between you and Startly Ecosystem Pvt. Ltd.
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Tearmsandconditionstartly;