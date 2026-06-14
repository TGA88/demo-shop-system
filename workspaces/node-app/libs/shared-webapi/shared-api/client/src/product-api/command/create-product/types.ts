import { DataResponse } from '@inh-lib/common';

export type CreateProductRequest = {
  name: string;
  sku: string;
  price: number;
  description?: string;
};

export type CreateProductOutput = {
  id: string;
  sku: string;
} | null;

export type CreateProductResponse = DataResponse<CreateProductOutput>;
