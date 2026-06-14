import { Button } from '@ui-components/button';
import { formatPrice } from '@ui-functions/format-price';

export interface Product { id: string; name: string; price: number }
export interface ProductListProps { products: Product[]; onBuy?: (id: string) => void }

export const ProductList = ({ products, onBuy }: ProductListProps): JSX.Element => (
  <ul>
    {products.map((p) => (
      <li key={p.id}>
        {p.name} - {formatPrice(p.price)}
        <Button label="Buy" onClick={() => onBuy?.(p.id)} />
      </li>
    ))}
  </ul>
);
