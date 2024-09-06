import { render, fireEvent, waitFor } from '@testing-library/react';
import PostCard, { PostCardProps } from '../Components/PostCard';
import { BrowserRouter as Router } from 'react-router-dom';
import { AppProvider } from '../Context.tsx';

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
describe('PostCard Component', () => {
  const mockProps: PostCardProps = {
    name: 'John Doe',
    liked: false,
    bookmarked: false,
    cardId: 1,
    img: 'https://images.unsplash.com/photo-1618042164219-62c820f10723?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dW5zcGFsc2h8ZW58MHx8MHx8fDA%3D',
    imgAvatar: 'https://images.unsplash.com/photo-1618042164219-62c820f10723?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8dW5zcGFsc2h8ZW58MHx8MHx8fDA%3D',
    comment: [], 
    user: true,
    date: '2023-12-22',
    time: '10:00 AM',
    desc: 'Sample description',
  };

  it('renders a button with HeartOutlined icon', async () => {
    const { container, getByPlaceholderText, getByText, getByAltText ,getByLabelText  } = render(
      <Router>
        <AppProvider>
          <PostCard {...mockProps} />
        </AppProvider>
      </Router>
    );
    
    const likeButton = container.querySelector('button[aria-label="Like"]');
    const commentButton = container.querySelector('button[aria-label="comment"]');
    const bookmarkButton = container.querySelector('button[aria-label="bookmark"]');
    const deleteButton = container.querySelector('button[aria-label="delete"]');
    const descriptionText = getByText('description ~');
    const image = getByAltText('Profile');
    const postImage = getByAltText('postImage');
    
    expect(likeButton).toBeInTheDocument();
    expect(commentButton).toBeInTheDocument();
    expect(bookmarkButton).toBeInTheDocument();
    expect(deleteButton).toBeInTheDocument();
    expect(descriptionText).toBeInTheDocument();
    expect(image).toBeInTheDocument();
    expect(postImage).toBeInTheDocument();
    
    if (commentButton) {
      fireEvent.click(commentButton);

      await waitFor(() => {
        const commentInput = getByPlaceholderText('Enter your comment');
        const sendButton = getByLabelText('send');
        expect(commentInput).toBeInTheDocument();
        expect(sendButton).toBeInTheDocument();

        fireEvent.change(commentInput, { target: { value: 'This is a test comment' } });
        fireEvent.click(sendButton);
      });
    }
  });
});