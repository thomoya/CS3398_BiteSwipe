import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import { useAuth } from "../../../context/AuthContext";
import Login from './login';

// Mock the useAuth hook
jest.mock('../../../context/AuthContext', () => ({
    useAuth: jest.fn(),
}));

describe('Login Page Button Tests', () => {
    const mockLogin = jest.fn();
    const mockLoginWithGoogle = jest.fn();

    beforeEach(() => {
        useAuth.mockReturnValue({
            login: mockLogin,
            loginWithGoogle: mockLoginWithGoogle,
            currentUser: null,
        });
    });

    it('should call login handler when login button is clicked', () => {
        render(
            <Router>
                <Login />
            </Router>
        );

        const emailInput = screen.getByLabelText(/email:/i);
        const passwordInput = screen.getByLabelText(/password:/i);
        const loginButton = screen.getByRole('button', { name: /login/i });

        fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
        fireEvent.change(passwordInput, { target: { value: 'password123' } });
        fireEvent.click(loginButton);

        expect(mockLogin).toHaveBeenCalledWith('test@example.com', 'password123');
    });

    it('should call Google login handler when Google login button is clicked', () => {
        render(
            <Router>
                <Login />
            </Router>
        );

        const googleLoginButton = screen.getByRole('button', { name: /log in with google/i });
        fireEvent.click(googleLoginButton);

        expect(mockLoginWithGoogle).toHaveBeenCalled();
    });
});
