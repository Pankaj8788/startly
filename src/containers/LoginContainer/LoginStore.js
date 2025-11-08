import { bindActionCreators } from "@reduxjs/toolkit";
import { connect } from "react-redux";
import { authLogin } from "../../stores/auth/authSlice";

const mapStateToProps = state => {
    return {
   authData: state.auth.authData,
    };
  };

  const mapDispatchToProps = dispatch =>
    bindActionCreators(
      {
        authLogin: authLogin,   
      },
      dispatch,
    );
    const Store = Container => 
        connect(mapStateToProps, mapDispatchToProps)(Container);
    
    export default Store;