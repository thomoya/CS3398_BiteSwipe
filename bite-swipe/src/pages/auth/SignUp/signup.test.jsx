import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import SignUp from './signup';

// Mock the useAuth hook
jest.mock('../../../context/AuthContext', () => ({
  useAuth: jest.fn(),
}));

describe('SignUp Page Button Tests', () => {
  const mockSignup = jest.fn();
  const mockLoginWithGoogle = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    useAuth.mockReturnValue({
      signup: mockSignup,
      loginWithGoogle: mockLoginWithGoogle,
      currentUser: null,
    });
  });

  it('should call signup handler when signup button is clicked', async () => {
    render(
      <Router>
        <SignUp />
      </Router>
    );

    // Use placeholder or test ID if label doesn't work
    const emailInput = screen.getByPlaceholderText('Email');
    const passwordInput = screen.getByPlaceholderText('Password');
    const confirmPasswordInput = screen.getByPlaceholderText('Confirm Password');
    const signupButton = screen.getByRole('button', { name: /^sign up$/i }); // matches only main button

    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.change(confirmPasswordInput, { target: { value: 'password123' } });
    fireEvent.click(signupButton);

    await waitFor(() => {
      expect(mockSignup).toHaveBeenCalledWith('test@example.com', 'password123');
    });
  });

  it('should call Google signup handler when Google signup button is clicked', () => {
    render(
      <Router>
        <SignUp />
      </Router>
    );

    const googleSignupButton = screen.getByRole('button', { name: /sign up with google/i });
    fireEvent.click(googleSignupButton);

    expect(mockLoginWithGoogle).toHaveBeenCalled();
  });
});
