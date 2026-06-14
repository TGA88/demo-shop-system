import type { Meta, StoryObj } from '@storybook/react';
import { ProductList } from './product-list';

const meta: Meta<typeof ProductList> = { title: 'feature-product/ProductList', component: ProductList };
export default meta;

export const Default: StoryObj<typeof ProductList> = {
  args: { products: [{ id: '1', name: 'Shirt', price: 590 }] },
};
