import React, { useState } from 'react';
import './login.css';
import { Link } from 'react-router-dom';
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from '../../firebase';

/* This is a test */
export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await signInWithEmailAndPassword(auth, email, password);
            alert("User signed in successfully");
        } catch (error) {
            console.error("Error signing in: ", error);
            alert("Error signing in: " + error.message);
        }
    };

    return (
        <body className="login-page">
            <h1 className="title">bite swipe</h1>
            <div className="login-container">
                <h1><b>LOGIN</b></h1>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <label htmlFor="email">Email:</label>
                    </div>
                    <div className="form-group">
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <label htmlFor="password">Password:</label>
                    </div>
                    <button type="submit">Login</button>
                </form>
                <p>Don't have an account yet? <Link to="/signup">Sign UP!</Link></p>
            </div>
        </body>
    );
}
