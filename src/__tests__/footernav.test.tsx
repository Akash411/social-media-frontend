import { render } from '@testing-library/react';
import FooterNav from '../Components/FooterNav';
import { BrowserRouter as Router } from 'react-router-dom';
import * as ReactResponsive from 'react-responsive';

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

jest.mock('react-responsive', () => ({
    ...(jest.requireActual('react-responsive') as typeof ReactResponsive),
    useMediaQuery: jest.fn(),
}));

describe('Tooter Component', () => {
  beforeEach(() => {
    jest.clearAllMocks();   
  });

  it('renders footer icons when on mobile view', () => {
    const mockUseMediaQuery = jest.spyOn(ReactResponsive, 'useMediaQuery');
    mockUseMediaQuery.mockReturnValue(true);
    const { container } = render(
      <Router>
        <FooterNav />
      </Router>
    );

    expect(container.querySelector('.anticon-home')).toBeInTheDocument();
    expect(container.querySelector('.anticon-plus')).toBeInTheDocument();
    expect(container.querySelector('.anticon-heart')).toBeInTheDocument();
    expect(container.querySelector('.anticon-book')).toBeInTheDocument();
    expect(container.querySelector('.anticon-user')).toBeInTheDocument();
    expect(container.querySelector('.anticon-user-switch')).toBeInTheDocument();
  });

  // another test case for non-mobile view 
  it('does not render footer icons when not on mobile view', () => {
    const mockUseMediaQuery = jest.spyOn(ReactResponsive, 'useMediaQuery');
    mockUseMediaQuery.mockReturnValue(false);

    const { queryByRole } = render(
      <Router>
        <FooterNav />
      </Router>
    );

    // Check if footer icons are not rendered
    expect(queryByRole('link', { name: /home/i })).not.toBeInTheDocument();
    expect(queryByRole('link', { name: /create/i })).not.toBeInTheDocument();
    expect(queryByRole('link', { name: /mylikes/i })).not.toBeInTheDocument();
    expect(queryByRole('link', { name: /book/i })).not.toBeInTheDocument();
    expect(queryByRole('link', { name: /profile/i })).not.toBeInTheDocument();
    expect(queryByRole('link', { name: /tabularprofile/i })).not.toBeInTheDocument();
  });
});
