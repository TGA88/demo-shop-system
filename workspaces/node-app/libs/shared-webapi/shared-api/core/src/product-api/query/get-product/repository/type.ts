export type GetProductInput = {
  id: string;
};

export type GetProductOutput = {
  id: string;
  name: string;
  sku: string;
  price: number;
  description?: string;
};
