import { InhHttpClient } from '@inh-lib/common';
import { GetProductRequest, GetProductResponse } from './types';
import { CustomHeader } from '../../types';

export async function getProduct(
  input: GetProductRequest,
  inhClient: InhHttpClient,
  customHeader?: CustomHeader,
): Promise<GetProductResponse> {
  try {
    const response = await inhClient.get<GetProductResponse>(
      `/product-api/get-product/${input.id}`,
      { headers: customHeader },
    );
    return response.data;
  } catch (error) {
    return {
      statusCode: 400,
      isSuccess: false,
      codeResult: 'getProduct_ERROR',
      message: `${error}`,
      dataResult: null,
    };
  }
}
