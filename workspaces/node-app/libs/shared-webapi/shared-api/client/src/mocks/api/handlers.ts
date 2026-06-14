import { http, HttpResponse } from 'msw';

// demo mock handlers — product-api
export const handlers = [
  http.get('/product-api/get-product/:id', ({ params }) => {
    return HttpResponse.json({
      statusCode: 200,
      isSuccess: true,
      codeResult: 'SUCCESS',
      message: 'ok',
      dataResult: { id: params['id'], name: 'Mock', sku: 'SKU-MOCK', price: 0 },
    });
  }),
  http.post('/product-api/create-product', async ({ request }) => {
    const body = (await request.json()) as { sku?: string };
    return HttpResponse.json({
      statusCode: 200,
      isSuccess: true,
      codeResult: 'SUCCESS',
      message: 'ok',
      dataResult: { id: 'p-mock', sku: body?.sku ?? 'SKU-MOCK' },
    });
  }),
];
