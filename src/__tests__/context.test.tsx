import { render } from '@testing-library/react';
import { AppProvider, useGlobalContext } from '../Context';

describe('AppProvider', () => {
  it('renders the AppProvider component', () => {
    const { container } = render(
      <AppProvider>
        <div>Test Child Component</div>
      </AppProvider>
    );
    expect(container).toBeInTheDocument();
  });

  // Add more tests for other functionalities within the AppProvider if needed
});

describe('useGlobalContext', () => {
  it('throws an error when used outside of provider', () => {
    // Wrap the useGlobalContext call inside a function to test if it throws an error when used outside the provider
    const wrapper = () => render(<ComponentUsingContext />);
    expect(wrapper).toThrowError('useTodos used outside of provider');
  });

  // You can write more tests for scenarios where useGlobalContext is used within the provider
});

// ComponentUsingContext is a simple component that uses the useGlobalContext hook
const ComponentUsingContext = () => {
  const context = useGlobalContext();
  return <div>{context ? 'Context available' : 'Context not available'}</div>;
};
