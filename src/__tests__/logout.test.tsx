import { render, screen } from '@testing-library/react';
import LogOut from '../Components/LogOut';

// Mock the LoginCard component
jest.mock('../Components/SignIn', () => {
  return () => <div data-testid="login-card">Mocked LoginCard</div>;
});

describe('LogOut component', () => {
  test('renders logout message', () => {
    render(<LogOut />);
    const logoutMessage = screen.getByText('Successfully Logged Out!');
    expect(logoutMessage).toBeInTheDocument();
  });

  test('renders SignIn component', () => {
    render(<LogOut />);
    const loginCard = screen.getByTestId('login-card');
    expect(loginCard).toBeInTheDocument();
  });
});
