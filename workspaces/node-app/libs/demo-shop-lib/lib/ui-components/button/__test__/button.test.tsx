import { render, screen } from '@testing-library/react';
import { Button } from '../button';

describe('Button', () => {
  it('renders label', () => {
    render(<Button label="Buy now" />);
    expect(screen.getByText('Buy now')).toBeInTheDocument();
  });
});
