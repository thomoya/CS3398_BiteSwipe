import React, { useState } from 'react';
import './signup.css';
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from '../../firebase';

export default function SignUp() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert("Passwords do not match");
            return;
        }
        try {
            await createUserWithEmailAndPassword(auth, email, password);
            alert("User created successfully");
        } catch (error) {
            console.error("Error creating user: ", error);
            alert("Error creating user: " + error.message);
        }
    };

    return (
        <body className="signup-page">
            <h1 className="title">bite swipe</h1>
            <div className="signup-container">
                <h1><b>SIGN UP</b></h1>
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
                    <div className="form-group">
                        <input
                            type="password"
                            id="confirm-password"
                            name="confirm-password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                        <label htmlFor="confirm-password">Confirm Password:</label>
                    </div>
                    <button type="submit">Sign up</button>
                </form>
            </div>
        </body>
    );
}