import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Scan from './scan';

jest.mock('../../../context/AuthContext', () => ({
  useAuth: () => ({
    currentUser: { uid: 'test-user-id' },
  }),
}));

describe('Scan Page Buttons', () => {
  test('Process Receipt button can be clicked', () => {
    render(<Scan />);
    const processButton = screen.getByRole('button', { name: /process receipt/i }); // ✅ Matches actual text
    expect(processButton).toBeInTheDocument();
    fireEvent.click(processButton);
  });

  // will need more time with these tests to get them to work
  // visibility issues with the buttons

  // test('Send button can be clicked', () => {
  //   render(<Scan />);
  //   const sendButton = screen.getByRole('button', { name: /send/i });
  //   expect(sendButton).toBeInTheDocument();
  //   fireEvent.click(sendButton);
  // });

  // test('Third button can be clicked', () => {
  //   render(<Scan />);
  //   const thirdButton = screen.getByRole('button', { name: /actual third button text/i });
  //   expect(thirdButton).toBeInTheDocument();
  //   fireEvent.click(thirdButton);
  // });
});
