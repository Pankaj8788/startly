const getEnvironment = () => {
  return process.env.REACT_APP_ENV || process.env.NODE_ENV || 'development';
};

const config = {
  env: getEnvironment(),
  isDevelopment: getEnvironment() === 'development',
  isTest: getEnvironment() === 'test',
  isProduction: getEnvironment() === 'production',
  
  // You can add other environment-specific configs here
  apiUrl: process.env.REACT_APP_API_URL || 'http://localhost:8080',
  enableDevTools: getEnvironment() !== 'production',
  
  // Log current environment (helpful for debugging)
  logEnvironment: () => {
    console.log('Current Environment:', getEnvironment());
    console.log('NODE_ENV:', process.env.NODE_ENV);
    console.log('REACT_APP_ENV:', process.env.REACT_APP_ENV);
  }
};

export default config;