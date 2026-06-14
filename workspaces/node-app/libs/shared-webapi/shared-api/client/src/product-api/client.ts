import { InhHttpClient } from '@inh-lib/common';
import { CustomHeader } from './types';
import { CreateProductRequest, createProduct } from './command/create-product';
import { GetProductRequest, getProduct } from './query/get-product';

export class ProductClient {
  private readonly inhClient: InhHttpClient;
  private readonly customHeader?: CustomHeader;
  constructor(inhClient: InhHttpClient, customHeader?: CustomHeader) {
    this.inhClient = inhClient;
    this.customHeader = customHeader;
  }

  createProduct = async (input: CreateProductRequest): ReturnType<typeof createProduct> => {
    return await createProduct(input, this.inhClient, this.customHeader);
  };

  getProduct = async (input: GetProductRequest): ReturnType<typeof getProduct> => {
    return await getProduct(input, this.inhClient, this.customHeader);
  };
}
