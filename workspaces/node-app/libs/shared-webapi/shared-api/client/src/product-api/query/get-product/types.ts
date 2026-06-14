import { DataResponse } from '@inh-lib/common';

export type GetProductRequest = {
  id: string;
};

export type GetProductOutput = {
  id: string;
  name: string;
  sku: string;
  price: number;
  description?: string;
} | null;

export type GetProductResponse = DataResponse<GetProductOutput>;
