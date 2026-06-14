import { InhHttpClient } from '@inh-lib/common';
import { CreateProductRequest, CreateProductResponse } from './types';
import { CustomHeader } from '../../types';

export async function createProduct(
  input: CreateProductRequest,
  inhClient: InhHttpClient,
  customHeader?: CustomHeader,
): Promise<CreateProductResponse> {
  try {
    const response = await inhClient.post<CreateProductResponse>(
      `/product-api/create-product`,
      input,
      { headers: customHeader },
    );
    return response.data;
  } catch (error) {
    return {
      statusCode: 400,
      isSuccess: false,
      codeResult: 'createProduct_ERROR',
      message: `${error}`,
      dataResult: null,
    };
  }
}
