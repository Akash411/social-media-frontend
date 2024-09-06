import { render, screen } from '@testing-library/react';
import NavBar from '../Components/NavBar';
import { BrowserRouter as Router } from 'react-router-dom';

Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: jest.fn().mockImplementation(query => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: jest.fn(), // For compatibility with older versions of Firefox
      removeListener: jest.fn(), // For compatibility with older versions of Firefox
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
      dispatchEvent: jest.fn(),
    })),
  });

test("render navbar", () => {
    const {container} = render(
        <Router>
            <NavBar/>
        </Router>
      );

  const logo_text = screen.getByText(/Social Media/i);
  const input_placeholder = screen.getByPlaceholderText(/Search.../i);
  const logoutButton = container.querySelector('button[aria-label="logout"');
  expect(logo_text).toBeInTheDocument();
  expect(input_placeholder).toBeInTheDocument();
  expect(logoutButton).toBeInTheDocument();
});
