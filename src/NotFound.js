// NotFound.js
import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();
  React.useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/signin');
    }, 1000); 

    return () => clearTimeout(timer); // Cleanup timer on unmount
  }, [navigate]);

  return (
    <div style={{marginTop:'7%'}}>
      <h2>404 - Page Not Found</h2>
      <p>You are being redirected to the sign-in page...</p>
    </div>
  );
};

export default NotFound;
