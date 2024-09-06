import { render } from '@testing-library/react';
import MyBookmark from '../Components/MyBookmarks.tsx';
import { BrowserRouter as Router } from 'react-router-dom';
import { AppProvider } from '../Context.tsx';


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
describe('bookmark Component', () => {

  it('renders a button with HeartOutlined icon', async () => {
    const { container } = render(
      <Router>
        <AppProvider>
          <MyBookmark />
          </AppProvider>
      </Router>
    );
    expect(container.querySelector('h2')).toHaveTextContent('My Bookmarks');
    
  });
});