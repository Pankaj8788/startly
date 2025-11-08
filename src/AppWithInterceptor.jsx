import React from "react";
import { BrowserRouter as Router } from "react-router-dom";
import setupInterceptor from "./interceptor";
import App from "./App";

const AppWithInterceptor = () => {
  setupInterceptor(); // Initialize the interceptor

  return (
    <Router>
      <App />
    </Router>
  );
};

export default AppWithInterceptor;
