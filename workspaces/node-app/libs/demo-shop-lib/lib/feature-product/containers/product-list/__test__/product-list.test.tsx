import { render, screen } from '@testing-library/react';
import { ProductList } from '../product-list';

describe('ProductList', () => {
  it('renders products', () => {
    render(<ProductList products={[{ id: '1', name: 'Shirt', price: 590 }]} />);
    expect(screen.getByText(/Shirt/)).toBeInTheDocument();
  });
});
