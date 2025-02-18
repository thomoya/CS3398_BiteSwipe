import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { auth } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

//Just a skeleton of a login page, this will later be changed 
//depending on the UI team


export default function Login() {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

//this handles the submit button, which will navigate the user to home
//if not successful, it will give a login error
    const handleSubmit = async (e) => {
        e.preventDefault();

        try{
            await signInWithEmailAndPassword(auth, email, password);
            navigate('/');
        }catch (error) {
            setError('Failed to Log In: ' + error.message);
            console.error(error);
        }
    };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="login-title">Login</h2>
        
        {error && <p style={{color: 'red'}}>{error}</p>}

        <form onSubmit= {handleSubmit} className="login-form">
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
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
