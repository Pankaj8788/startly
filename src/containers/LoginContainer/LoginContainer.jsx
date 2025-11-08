import React, { Component } from 'react';
import Login from '../../components/Login/Login';

export default class LoginContainer extends Component {
    constructor(){
        super();
        this.state={
        };
    }
    handleCreateAccount = () => {
      //functionality
    }
    handleLogin = async (values) => {
    }
  render() {
    return (
      <Login 
      handleLogin={this.handleLogin}
      handleCreateAccount={this.handleCreateAccount} />
    )
  }
}
