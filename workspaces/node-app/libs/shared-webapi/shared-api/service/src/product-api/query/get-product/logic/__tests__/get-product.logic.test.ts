import { ResultV2 as Result, CommonFailures } from '@inh-lib/common';
import { PRODUCT_API_CONTEXT_KEY } from '@demo-shop-system/shared-api-core/product-api';
import { setupProcess } from '../routeSteps.logic';
import { processGetProductInRepoHandler } from '../routeSteps.logic';
import { buildContext } from '../../../../command/create-product/logic/__tests__/test-helper';

const product = { id: 'p1', name: 'Shirt', sku: 'SKU-1', price: 100 };

describe('setupProcess (get-product)', () => {
  it('wires preHandlers + handler', () => {
    const { preHandlers, handler } = setupProcess();
    expect(preHandlers).toHaveLength(2);
    expect(typeof handler).toBe('function');
  });
});

describe('processGetProductInRepoHandler', () => {
  it('returns product on success', async () => {
    const repo = { getProduct: jest.fn().mockResolvedValue(Result.ok(product)) };
    const { ctx, captured } = buildContext({
      inputRequest: { id: 'p1' },
      [PRODUCT_API_CONTEXT_KEY.REPO_GET_PRODUCT]: repo,
    });
    await processGetProductInRepoHandler(ctx);
    expect(repo.getProduct).toHaveBeenCalledWith(ctx, { id: 'p1' });
    expect(captured.body).toBeDefined();
  });
  it('sends failure when repo fails', async () => {
    const repo = { getProduct: jest.fn().mockResolvedValue(Result.fail(new CommonFailures.NotFoundFail('nf'))) };
    const { ctx, captured } = buildContext({
      inputRequest: { id: 'p1' },
      [PRODUCT_API_CONTEXT_KEY.REPO_GET_PRODUCT]: repo,
    });
    await processGetProductInRepoHandler(ctx);
    expect(captured.statusCode).toBeGreaterThanOrEqual(400);
  });
});
