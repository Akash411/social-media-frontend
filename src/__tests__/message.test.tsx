import { render, screen } from '@testing-library/react';
import { act } from 'react-dom/test-utils';
import Messages from '../Components/Messages';
import { BrowserRouter as Router } from 'react-router-dom';

test("renders message in header", () => {
  act(() => {
    render(
      <Router>
        <Messages />
      </Router>
    );
  });

  const linkElement = screen.getByText(/Messanger Coming Soon!/i);
  expect(linkElement).toBeInTheDocument();
});
