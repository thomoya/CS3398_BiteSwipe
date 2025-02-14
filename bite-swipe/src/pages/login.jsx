import React from 'react';
import { Link } from 'react-router-dom';

//Just a skeleton of a login page, this will later be changed 
//depending on the UI team

export default function Login() {
  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="login-title">Login</h2>
        
        <form className="login-form">
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              placeholder="Username"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Password"
              className="form-input"
            />
          </div>

          <button type="submit" className="login-button">
            Login
          </button>
        </form>

        <p>Don't have an account yet? <Link to= "/signup">Sign UP!</Link></p> 

      </div>
    </div>
  );
}
