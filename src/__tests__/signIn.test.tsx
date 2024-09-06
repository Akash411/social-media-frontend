// Import necessary testing utilities
import { render, fireEvent } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import SignIn from '../Components/SignIn'; 

// Mock the window.matchMedia function before running the tests
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: jest.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

describe('SignIn component', () => {
  test('submits form with valid credentials', async () => {
    // Mock navigate function
    const navigate = jest.fn();
    jest.mock('react-router-dom', () => ({
      ...jest.requireActual('react-router-dom'),
      useNavigate: () => navigate,
    }));

    const { getByText , getByTestId } = render(
      <Router>
        <SignIn />
      </Router>
    );

    const emailInput = getByTestId('email-input');
    const passwordInput = getByTestId('password-input');
    const loginButton = getByText('Sign In');

    // Simulate user input
    fireEvent.change(emailInput, { target: { value: 'a3328307@gmail.com' } });
    fireEvent.change(passwordInput, { target: { value: 'akash' } });

    // Simulate form submission
    fireEvent.click(loginButton);

    // Wait for redirection or any async behavior after form submission
    // await waitFor(() => {
    //     console.log('Navigate calls:', navigate.mock.calls);
    //     expect(navigate).toHaveBeenCalledTimes(1);
    //     expect(navigate).toHaveBeenCalledWith('/home');
    // });
  });
});
