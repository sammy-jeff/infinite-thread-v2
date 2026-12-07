import '@testing-library/jest-dom'
import { render, screen, fireEvent } from '@testing-library/react';
import SignUp_1 from './page';
import { CreateAccountContext } from '@/contexts/CreateAccountContext';

const mockContext:any = {
  signUpData: { email: '', password: '' },
  setSignUpData: jest.fn(),
  setCurrentstep: jest.fn(),
  currentstep:1
};

describe('SignUp_1 Component', () => {
  it('renders correctly', () => {
    render(
      <CreateAccountContext.Provider value={mockContext}>
        <SignUp_1 />
      </CreateAccountContext.Provider>
    );

    const heading = screen.getByRole('heading',{level:1})
    expect(screen.getByText('Create your account')).toBeInTheDocument()
    expect(heading).toBeInTheDocument()
    
  });

  it('handles input changes', () => {
    render(
      <CreateAccountContext.Provider value={mockContext}>
        <SignUp_1 />
      </CreateAccountContext.Provider>
    );

    const emailInput = screen.getByLabelText('Email Address');
    fireEvent.change(emailInput, { target: { value: 'test@example.com', name: 'email' } });

    expect(mockContext.setSignUpData).toHaveBeenCalledWith(expect.any(Function));
  });

  

  it('disables Next button if inputs are incomplete', () => {
    render(
      <CreateAccountContext.Provider value={mockContext}>
        <SignUp_1 />
      </CreateAccountContext.Provider>
    );

    const nextButton = screen.getByText('Next');
    expect(nextButton).toBeDisabled();
  });

  it('advances step when Next button is clicked with valid inputs', () => {
    mockContext.signUpData = { email: 'test@example.com', password: 'password123' };

    render(
      <CreateAccountContext.Provider value={mockContext}>
        <SignUp_1 />
      </CreateAccountContext.Provider>
    );

    const nextButton = screen.getByText('Next');
    fireEvent.click(nextButton);

    expect(mockContext.setCurrentstep).toHaveBeenCalledWith(2);
  });
});
