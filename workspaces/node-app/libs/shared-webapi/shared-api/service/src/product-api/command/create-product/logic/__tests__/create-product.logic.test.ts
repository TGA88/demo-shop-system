import { ResultV2 as Result, CommonFailures } from '@inh-lib/common';
import { PRODUCT_API_CONTEXT_KEY } from '@demo-shop-system/shared-api-core';
import { validateCreateProductInput } from '../validate-create-product-input.logic';
import { setupProcess } from '../business.logic';
import {
  processCheckRequiredFieldPreHandler,
  processCheckDuplicateInRepoPreHandler,
  processCreateProductInRepoHandler,
} from '../routeSteps.logic';
import { buildContext } from './test-helper';

const validInput = { name: 'Shirt', sku: 'SKU-1', price: 100 };

describe('validateCreateProductInput (pure)', () => {
  it('passes for valid input', () => {
    expect(validateCreateProductInput(validInput).isValid).toBe(true);
  });
  it('fails when required field missing', () => {
    const r = validateCreateProductInput({ name: '', sku: 'x', price: 1 });
    expect(r.isValid).toBe(false);
    expect(r.missingFields).toContain('name');
  });
  it('fails when price negative', () => {
    const r = validateCreateProductInput({ name: 'a', sku: 'b', price: -1 });
    expect(r.isValid).toBe(false);
    expect(r.message).toMatch(/price/);
  });
});

describe('setupProcess (create-product)', () => {
  it('wires preHandlers + handler', () => {
    const { preHandlers, handler } = setupProcess();
    expect(preHandlers).toHaveLength(4);
    expect(typeof handler).toBe('function');
  });
});

describe('processCheckRequiredFieldPreHandler', () => {
  it('sends ParseFail when invalid', async () => {
    const { ctx, captured } = buildContext({ inputRequest: { name: '', sku: 's', price: 1 } });
    await processCheckRequiredFieldPreHandler(ctx);
    expect(captured.statusCode).toBeGreaterThanOrEqual(400);
  });
  it('passes through when valid', async () => {
    const { ctx, captured } = buildContext({ inputRequest: validInput });
    await processCheckRequiredFieldPreHandler(ctx);
    expect(captured.body).toBeUndefined();
  });
});

describe('processCheckDuplicateInRepoPreHandler', () => {
  it('passes when not duplicate', async () => {
    const repo = {
      checkDuplicateSku: jest.fn().mockResolvedValue(Result.ok({ isDuplicate: false })),
      createProduct: jest.fn(),
    };
    const { ctx, captured } = buildContext({
      inputRequest: validInput,
      [PRODUCT_API_CONTEXT_KEY.REPO_CREATE_PRODUCT]: repo,
    });
    await processCheckDuplicateInRepoPreHandler(ctx);
    expect(captured.body).toBeUndefined();
    expect(repo.checkDuplicateSku).toHaveBeenCalled();
  });
  it('sends Conflict when duplicate', async () => {
    const repo = {
      checkDuplicateSku: jest.fn().mockResolvedValue(Result.ok({ isDuplicate: true })),
      createProduct: jest.fn(),
    };
    const { ctx, captured } = buildContext({
      inputRequest: validInput,
      [PRODUCT_API_CONTEXT_KEY.REPO_CREATE_PRODUCT]: repo,
    });
    await processCheckDuplicateInRepoPreHandler(ctx);
    expect(captured.statusCode).toBeGreaterThanOrEqual(400);
  });
  it('sends failure when repo fails', async () => {
    const repo = {
      checkDuplicateSku: jest.fn().mockResolvedValue(Result.fail(new CommonFailures.InternalFail('db'))),
      createProduct: jest.fn(),
    };
    const { ctx, captured } = buildContext({
      inputRequest: validInput,
      [PRODUCT_API_CONTEXT_KEY.REPO_CREATE_PRODUCT]: repo,
    });
    await processCheckDuplicateInRepoPreHandler(ctx);
    expect(captured.statusCode).toBeGreaterThanOrEqual(400);
  });
});

describe('processCreateProductInRepoHandler', () => {
  it('creates and returns ok payload', async () => {
    const repo = {
      checkDuplicateSku: jest.fn(),
      createProduct: jest.fn().mockResolvedValue(Result.ok({ id: 'p1', sku: 'SKU-1' })),
    };
    const { ctx, captured } = buildContext({
      inputRequest: validInput,
      [PRODUCT_API_CONTEXT_KEY.REPO_CREATE_PRODUCT]: repo,
    });
    await processCreateProductInRepoHandler(ctx);
    expect(repo.createProduct).toHaveBeenCalled();
    expect(captured.body).toBeDefined();
  });
  it('sends failure when repo fails', async () => {
    const repo = {
      checkDuplicateSku: jest.fn(),
      createProduct: jest.fn().mockResolvedValue(Result.fail(new CommonFailures.InternalFail('db'))),
    };
    const { ctx, captured } = buildContext({
      inputRequest: validInput,
      [PRODUCT_API_CONTEXT_KEY.REPO_CREATE_PRODUCT]: repo,
    });
    await processCreateProductInRepoHandler(ctx);
    expect(captured.statusCode).toBeGreaterThanOrEqual(400);
  });
});
