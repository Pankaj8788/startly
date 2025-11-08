import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Container,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton
} from '@mui/material';
import cardImage1 from '../Assets/BlogsImage/BlogsImage/cardImg1.jpg';
import cardImage2 from '../Assets/BlogsImage/BlogsImage/cardImg2.jpg';
import blogimage1 from '../Assets/BlogsImage/BlogsImage/BlogsImage/blogsImage2.jpg';
import blogimage from '../Assets/BlogsImage/BlogsImage/blogimage.jpg';
import BlogGrpImg from '../Assets/website/services/BlogsGrpImg.png';
import Blogimageweb from '../Assets/website/Blog/Blogimageweb.png'
import { styled } from '@mui/system';
import CloseIcon from '@mui/icons-material/Close';
import Footer from "./Footer";
import Header from "./Header";

const CustomCard = styled(Card)({
  borderRadius: '16px',
  overflow: 'hidden',
  boxShadow: '2px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  height: '100%',
});

const cardContent = [
  {
    date: 'June 25, 2024',
    title: ' Unpacking the Power of UPI: Revolutionising Payments in India',
    image: blogimage,
    details: `
        In recent years, India has witnessed a digital payment revolution that has fundamentally transformed how people transact. At the heart of this revolution is the<b> Unified Payments Interface (UPI) </b>, a system that has made digital payments incredibly easy and accessible for millions of Indians. <br/><br/>  
        <b>1. Streamlined Convenience</b><br />
        One of the most significant benefits of Bharat Connect Bill and payment apps is the streamlined convenience they offer. These apps bring together various payment options together on one platform, allowing users to make payments for a wide range of services and bills. Whether it's electricity, water, gas, internet, or even credit card bills, these apps provide a one-stop solution, saving users time and effort.<br /><br/>
       <b> Let's explore how<b> UPI </b>works, its benefits, and its impact on the Indian economy.</b><br/></br>
        <b> What is UPI ?  </b><br/>
        The Unified Payments Interface (UPI) is a real-time payment system developed by the National Payments Corporation of India (NPCI) under the guidance of the Reserve Bank of India (RBI). Launched in April 2016, UPI allows users to link multiple bank accounts to a single mobile application, enabling seamless money transfers and payments directly from their smartphones.<br/><br/>
        <b>How Does UPI Work?</b><br/><br/>
        <b>UPI simplifies the process of money transfer through a single platform. Here's how it works:</b><br/>
        <br/>
        <b>1.	Registration: </b><br>
        Users need to download a UPI-enabled app like Google Pay, PhonePe, Paytm,  or BHIM. After downloading the app, they must register with their mobile number linked to their bank account and set a UPI PIN for secure transactions.<br/>
        <b>2.	Virtual Payment Address (VPA): </b><br/>
        Each user gets a unique virtual payment address (e.g., user@bank), which acts as their financial address. This eliminates the need to share sensitive bank details for transactions.<br/>
        <b>3.	Initiating Transactions: </b><br/>
        Users can send or receive money using the recipient's VPA, bank account number, or mobile number. Transactions are processed instantly, 24/7, without any delays.<br/>
        <b>4.	Security: </b><br/>
        UPI transactions are secured with two-factor authentication: the <b> UPI PIN </b>  and the mobile number linked to the bank account, ensuring safe and secure payments.<br/><br/>
        <b> Benefits of UPI </b><br/><br/>
        <b>1. Convenience:</b><br/>
        UPI provides a seamless and hassle-free payment experience. Users can make payments anytime, anywhere, without the need for physical cash or cards. The interface is user-friendly, making it accessible even to those who are not tech-savvy.<br/>
        <b>2. Interoperability:</b><br>
        UPI's interoperability allows users to link multiple bank accounts from different banks into a single app, making it easier to manage finances and transactions.<br/>
        <b>3.Cost-Effective:</b>
        UPI transactions are free of charge for most users, making them an economical choice for both individuals and businesses.<br/>
        <b>4. Instant Settlements:</b><br/>
        With UPI, money transfers happen in real-time, providing immediate confirmation and settlement of transactions. This is particularly beneficial for businesses and individuals who need quick access to funds<br/>
        <b>5. Wide Acceptance:</b>
        UPI is accepted by millions of merchants across India, from small roadside vendors to large e-commerce platforms. This widespread adoption has contributed to the rapid growth of digital payments in the country<br/>
        <b>6 .Enhanced Security:</b>
        UPI's robust security features, including two-factor authentication and encryption, ensure that users' financial information remains protected during transactions.<br/><br/>
        <b>Impact on the Indian Economy</b><br/>
        The introduction of UPI has had a profound impact on the Indian economy.<br/></br>
        <b>1. Financial Inclusion:</b><br/>
        UPI has played a crucial role in advancing financial inclusion by providing access to digital banking services to people across urban and rural areas. It has brought millions of previously unbanked individuals into the formal financial system.<br/>
        <b>2. Digital Transformation:</b><br/>
        UPI has accelerated India's digital transformation by promoting cashless transactions and reducing dependency on physical currency. This shift has increased transparency and reduced the shadow economy.<br>
        <b>3. Boost for Small Businesses:</b><br/>
        For small businesses and micro-entrepreneurs, UPI has been a game-changer. It has enabled them to accept digital payments with minimal infrastructure, expanding their customer base and improving their revenue streams.<br/>
        <b>4. Innovation and Competition:</b><br/>
        UPI has spurred innovation and competition among payment service providers, leading to the development of new financial products and services. This competitive environment has driven improvements in the user experience and expanded payment options.<br/><br/>
        <b>Future of UPI</b><br/>
        The future of UPI looks promising, with ongoing developments and innovations. The introduction of features like UPI 2.0, which includes overdraft facilities, one-time mandates, and invoice verification, is set to enhance its functionality further. Additionally, the integration of UPI with international payment systems and the expansion of its use cases beyond traditional banking will likely drive its continued growth.<br/><br/>
        <b>Conclusion</b><br/>
        UPI has revolutionised the payment landscape in India, making digital transactions simple, secure, and accessible to all. Its impact on financial inclusion, economic growth, and digital transformation has been significant, and its future looks bright with continued innovation and expansion. As UPI continues to evolve, it is set to play a pivotal role in shaping the future of payments in India and beyond. <br/> 
      `,
  },
  {
    date: 'July 09, 2024',
    title: 'The Simplicity of Making and Receiving Payments Using QR Codes',
    image: cardImage2,
    details: `
    In today's fast-paced digital world, the way we handle transactions has evolved significantly. Gone are the days of carrying wads of cash or fumbling for the right change. With the advent of technology, payments have become more convenient and secure. One of the most revolutionary developments in this space is the use of QR codes for making and receiving payments. Let's explore how this simple yet powerful tool is transforming the way we handle our finances.<br/><br/>
    <b>1. What Are QR Codes?</b><br />
    QR (Quick Response) codes are two-dimensional barcodes that can store a wealth of information. Originally developed for the automotive industry in Japan, QR codes have found applications across various sectors, including payments. They can be scanned using a smartphone camera, making them an accessible and user-friendly option for both businesses and consumers.<br /><br/>
    <b>2. The Simplicity of QR Code Payments - </b><br /><br/>
    <b>1. Easy Setup :</b><br />
   Setting up QR code payments is straightforward. Businesses can generate a unique QR code linked to their payment account using a variety of payment platforms. This code can be printed and displayed at checkout counters, integrated into digital receipts, or shared electronically with customers.<br />
    <b>2. User-Friendly Experience:</b><br />
    For consumers, making a payment is as simple as scanning the QR code with their smartphone camera. Most smartphones now come with built-in QR code scanning capabilities, eliminating the need for additional apps. Once scanned, the user is directed to a secure payment gateway where they can complete the transaction with just a few taps. Security is a top priority for Bharat Connect Bill and payment app companies. These platforms typically employ state-of-the-art encryption and authentication protocols to safeguard users' financial data. Users can trust that their transactions are secure and their personal information is protected.<br />
    <b>3. Speed and Efficiency:</b><br />
    QR code payments are incredibly fast. There’s no need to enter card details or wait for card readers to process the information. This speed enhances the customer experience and reduces wait times at checkout, making it a win-win for both parties involved.<br/>
    <b>4. Security:</b><br />
    Security is a major concern in any transaction. QR codes can be encoded with encrypted data, ensuring that sensitive information is protected. Many payment platforms also offer additional layers of security, such as two-factor authentication, to safeguard transactions.<br/><br/>
    <b>Advantages for Businesses -</b><br /><br/>
    <b>1. Cost-Effective:</b><br />
    Implementing QR code payments is cost-effective, especially for small businesses. There’s no need to invest in expensive point-of-sale systems or card readers. All that's required is a smartphone or tablet to manage transactions.<br/>
    <b>2. Enhanced Customer Engagement:</b><br />
    By incorporating QR codes into marketing materials, businesses can engage customers more interactively. For instance, QR codes can link to promotional offers, loyalty programmes, or surveys, creating a more immersive shopping experience.<br/><br />
    <b>Advantages for Consumers - </b><br /><br />
    <b>1. Contactless Transactions:</b><br />
    In a world where health and safety are paramount, QR code payments offer a contactless solution. This minimises physical contact, making transactions safer during times of health crises, such as the COVID-19 pandemic.<br/>
    <b>2. Flexibility:</b><br />
    Consumers can link multiple payment methods, such as credit cards, debit cards, or digital wallets, to their QR code apps, offering flexibility and convenience in how they choose to pay.<br/>
    <b>3. Record Keeping:</b><br />
    Digital transactions via QR codes automatically generate electronic records, helping consumers keep track of their spending effortlessly.<br /><br />
    <b>The Future of QR Code Payments - </b><br/>
    As technology continues to advance, the use of QR codes in payment systems is expected to grow. Innovations such as dynamic QR codes, which can change data with each transaction for added security, are already being developed. Moreover, the integration of QR codes with emerging technologies like blockchain and cryptocurrencies holds exciting possibilities for the future of digital payments.<br/><br />
    <b>Conclusion</b><br/>
    QR codes have simplified the way we make and receive payments, offering a fast, secure, and user-friendly alternative to traditional payment methods. Whether you’re a business owner looking to streamline operations or a consumer seeking convenience, QR codes provide an efficient solution for all. As they continue to evolve, QR codes are set to play an increasingly vital role in the digital economy, transforming the way we conduct transactions for years to come. 

  `,
  },
  {
    date: 'July 24, 2024',
    title: 'Transforming Convenience: The Rise of Bharat Connect Bill and Payment Apps',
    image: blogimage1,
    details: `
        In today's fast-paced, digital world, the way we manage our financial obligations and expenses has undergone a revolutionary transformation. Gone are the days of standing in long queues to pay Bharat Connect Bills, writing out countless checks, or hunting for the nearest ATM. Thanks to technology and the advent of Bharat Connect Bill and payment apps, managing financial transactions has become a breeze. In this blog, we will explore how these apps have changed the way we handle Bharat Connect Bills and other payments<br/><br/>
        <b>1.	Streamlined Convenience</b><br />
       One of the most significant benefits of Bharat Connect Bill and payment apps is the streamlined convenience they offer. These apps bring together various payment options together on one platform, allowing users to make payments for a wide range of services and bills. Whether it's electricity, water, gas, internet, or even credit card bills, these apps provide a one-stop solution, saving users time and effort.<br/>
       <b>2.Digital Wallet Integration</b><br/>
       Bharat Connect Bill and payment apps often come with integrated digital wallets, making it easy for users to add and store funds securely. These digital wallets enable users to pay bills and make purchases without having to enter credit card or bank account information every time. This not only speeds up the payment process but also enhances security by reducing the need to share sensitive financial data.<br/>
       <b>3.	Payment Reminders</b><br/>
       No more late fees and disconnections! These apps often provide automated payment reminders to ensure that you never miss a due date. Users can set up reminders for specific bills, helping them stay on top of their financial obligations and avoid the hassles of late payments.<br/>
       <b>4.	Secure Transactions</b><br/>
       Security is a top priority for Bharat Connect Bill and payment app companies. These platforms typically employ state-of-the-art encryption and authentication protocols to safeguard users' financial data. Users can trust that their transactions are secure and their personal information is protected.<br/>
       <b>5.	Historical Payment Records</b><br/>
       Keeping track of past payments can be a headache, especially if you're managing multiple bills. Bharat Connect Bill and payment apps maintain a record of all your transactions, making it easy to access payment history whenever you need it. This feature is incredibly useful for budgeting and tax purposes.<br/>
       <b>6.	Accessibility</b><br/>
       The beauty of these apps lies in their accessibility. Most of them are available on both iOS and Android platforms, and many also offer web-based access. This means you can manage your payments from your smartphone, tablet, or computer, ensuring that you have control over your finances wherever you go.<br/>
       <b>7.	Real-Time Updates</b><br/>
       Bharat Connect Bill and payment apps often provide real-time updates on payment status. Users receive confirmation as soon as their payments are processed, eliminating any doubts about the success of the transaction.<br/>
       <b>8. Rewards and Cashback</b><br/>
       To sweeten the deal, many Bharat Connect Bill and payment apps offer rewards, cashback, and loyalty programs. Users can earn points or cashback on transactions, which can be redeemed for discounts or future bill payments, making the entire process even more rewarding.<br/><br/>
       <b>Conclusion</b><br/>
       With their user-friendly interfaces, digital wallets, payment reminders, and real-time updates, these apps are helping individuals and businesses alike streamline their financial obligations. If you haven't already embraced this modern payment method, it might be time to make the switch and enjoy the convenience and efficiency of Bharat Connect Bill and payment apps. Say goodbye to the days of standing in long lines and hello to a simpler, more secure, and more rewarding way to manage your finances.
      `,
  }
];

const Blogs = () => {
  const [openDialogs, setOpenDialogs] = useState([false, false, false]);

  const handleClickOpen = (index) => {
    const updatedOpenDialogs = openDialogs.map((open, i) => i === index ? true : open);
    setOpenDialogs(updatedOpenDialogs);
  };

  const handleClose = (index) => {
    const updatedOpenDialogs = openDialogs.map((open, i) => i === index ? false : open);
    setOpenDialogs(updatedOpenDialogs);
  };

  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to the top of the page
  }, []);
  

  return (
    <>
      <Header />
      <Box sx={{ p: 4, borderRadius: '16px', marginTop: '1%' }}>
        <Container sx={{ backgroundColor: "white" }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: "700",
              fontSize: { xs: "25px", sm: "30px", md: "45px" },
              textAlign: "center",
              color: "#0B1131",
              marginBottom: "2rem",
            }}
          >
            Blogs
          </Typography>
          <Grid container justifyContent="center">
            <Typography
              variant="h5"
              sx={{
                color: "#4D5156",
                fontSize: { xs: "14px", sm: "16px" },
                fontWeight: "500",
                lineHeight: "28px",
                maxWidth: "700px",
                textAlign: "start",
              }}
            >
              Explore Our Blog!
              Dive into a wealth of knowledge designed to help you navigate the ever-changing world of finance. Our blog offers a diverse range of articles, expert analyses, and practical advice curated by our talented team. Whether you're interested in investment strategies, personal finance tips, or the latest industry trends, we provide engaging content that empowers you to make informed decisions. Join us as we explore financial topics that matter to you and equip you for success on your financial journey!
            </Typography>
          </Grid>
          <Grid style={{ display: 'flex', justifyContent: 'center', marginTop: '3rem' }}>
            <img src={Blogimageweb} style={{ width: '70%' }} alt='' />
          </Grid>
        </Container>
        <Grid style={{ marginTop: '7%', marginBottom: '7%' }}>
          <Grid>
            <Typography variant="h6" gutterBottom align="center" style={{ fontWeight: 'bold', color: '#3029D9' }}>
              Our Blogs
            </Typography>
          </Grid>
          <Typography variant="h4" gutterBottom align="center" style={{ fontWeight: 'bold', marginBottom: '40px' }}>
            Latest News
          </Typography>
          <Grid container spacing={4} marginTop='1%'>
            {cardContent.map((card, index) => (
              <Grid item xs={12} md={4} key={index} sx={{ display: 'flex' }}>
                <CustomCard elevation='2'>
                  <CardContent sx={{ flexGrow: 1 }}>
                    <img src={card.image} alt="Blog" style={{ width: '100%', borderRadius: '16px 16px 0 0' }} />
                    <Box sx={{ p: 2 }}>
                      <Typography style={{ color: '#3029D9', fontWeight: 'bold' }} variant="body2" color="textSecondary" gutterBottom>
                        {card.date}
                      </Typography>
                      <Typography style={{ fontWeight: 'bold' }} variant="h6" component="div" gutterBottom>
                        {card.title}
                      </Typography>
                    </Box>
                  </CardContent>
                  <Box sx={{ display: 'flex', p: 1, marginLeft: '4%', paddingBottom: '5%' }}>
                    <Button
                      sx={{
                        backgroundColor: '#3029D9',
                        color: 'white',
                        textTransform: 'none',
                        fontSize: '14px',
                        width: '40%',
                        '&:hover': {
                          backgroundColor: '#3029D9', // Keep the same background color
                          color: 'white', // Keep the same text color
                        }
                      }}
                      onClick={() => handleClickOpen(index)} // Open dialog for the respective blog
                    >
                      Read More
                    </Button>
                  </Box>
                </CustomCard>
                <Dialog open={openDialogs[index]} onClose={() => handleClose(index)} maxWidth="md" fullWidth>
                  <DialogTitle>
                    <Typography variant="h6">{card.title}</Typography>
                    <IconButton
                      edge="end"
                      color="inherit"
                      onClick={() => handleClose(index)}
                      aria-label="close"
                      sx={{ position: 'absolute', right: 8, top: 8, color: (theme) => theme.palette.grey[500] }}
                    >
                      <CloseIcon />
                    </IconButton>
                  </DialogTitle>
                  <DialogContent dividers>
                    <div dangerouslySetInnerHTML={{ __html: card.details }} />
                  </DialogContent>
                </Dialog>
              </Grid>
            ))}
          </Grid>
        </Grid>
      </Box>
      <Footer />
    </>
  );
};

export default Blogs;
