import { render } from '@testing-library/react';
import SiderNav, { siderProps } from '../Components/SiderNav';
import { BrowserRouter as Router } from 'react-router-dom';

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
describe('Sider Component', () => {
  const mockProps: siderProps = {
    value: 1,
  };

  it('renders a button with icon', async () => {
    const { getByText } = render(
      <Router>
          <SiderNav {...mockProps} />
      </Router>
    );
    
    const home = getByText(/Home/i);
    const message = getByText(/Message/i);
    const create = getByText(/Create Post/i);
    const mylikes = getByText(/My Likes/i);
    const mybookmark = getByText(/My Bookmarks/i);
    const usetable = getByText(/My Post/i);
    const profile = getByText(/My Profile/i);
    const logout = getByText(/Log Out/i);

    expect(home).toBeInTheDocument();
    expect(message).toBeInTheDocument();
    expect(create).toBeInTheDocument();
    expect(mylikes).toBeInTheDocument();
    expect(mybookmark).toBeInTheDocument();
    expect(profile).toBeInTheDocument();
    expect(usetable).toBeInTheDocument();
    expect(logout).toBeInTheDocument();
    
  });
});