import { mockDeep } from 'jest-mock-extended';
import { UnifiedHttpContext } from '@inh-lib/unified-route';
import { PrismaClient } from '../../dbclient';
import { CreateProductRepo } from '../command/create-product';
import { GetProductRepo } from '../query/get-product';

const ctx = {} as unknown as UnifiedHttpContext;
const sample = {
  id: 'p1', sku: 'SKU-1', name: 'Shirt', price: 100,
  description: null, createdAt: new Date(), updatedAt: new Date(),
};

describe('CreateProductRepo', () => {
  it('checkDuplicateSku -> true when a row is found', async () => {
    const db = mockDeep<PrismaClient>();
    db.product.findUnique.mockResolvedValue(sample);
    const r = await new CreateProductRepo(db).checkDuplicateSku(ctx, { sku: 'SKU-1' });
    expect(r.isFailure).toBe(false);
    expect(r.getValue().isDuplicate).toBe(true);
  });
  it('checkDuplicateSku -> false when none', async () => {
    const db = mockDeep<PrismaClient>();
    db.product.findUnique.mockResolvedValue(null);
    const r = await new CreateProductRepo(db).checkDuplicateSku(ctx, { sku: 'X' });
    expect(r.getValue().isDuplicate).toBe(false);
  });
  it('checkDuplicateSku -> fail on db error', async () => {
    const db = mockDeep<PrismaClient>();
    db.product.findUnique.mockRejectedValue(new Error('db'));
    const r = await new CreateProductRepo(db).checkDuplicateSku(ctx, { sku: 'X' });
    expect(r.isFailure).toBe(true);
  });
  it('createProduct -> ok', async () => {
    const db = mockDeep<PrismaClient>();
    db.product.create.mockResolvedValue(sample);
    const r = await new CreateProductRepo(db).createProduct(ctx, { name: 'Shirt', sku: 'SKU-1', price: 100 });
    expect(r.getValue()).toEqual({ id: 'p1', sku: 'SKU-1' });
  });
  it('createProduct -> fail on db error', async () => {
    const db = mockDeep<PrismaClient>();
    db.product.create.mockRejectedValue(new Error('db'));
    const r = await new CreateProductRepo(db).createProduct(ctx, { name: 'a', sku: 'b', price: 1 });
    expect(r.isFailure).toBe(true);
  });
});

describe('GetProductRepo', () => {
  it('getProduct -> ok', async () => {
    const db = mockDeep<PrismaClient>();
    db.product.findUnique.mockResolvedValue(sample);
    const r = await new GetProductRepo(db).getProduct(ctx, { id: 'p1' });
    expect(r.getValue().id).toBe('p1');
    expect(r.getValue().description).toBeUndefined();
  });
  it('getProduct -> not found', async () => {
    const db = mockDeep<PrismaClient>();
    db.product.findUnique.mockResolvedValue(null);
    const r = await new GetProductRepo(db).getProduct(ctx, { id: 'x' });
    expect(r.isFailure).toBe(true);
  });
  it('getProduct -> fail on db error', async () => {
    const db = mockDeep<PrismaClient>();
    db.product.findUnique.mockRejectedValue(new Error('db'));
    const r = await new GetProductRepo(db).getProduct(ctx, { id: 'x' });
    expect(r.isFailure).toBe(true);
  });
});
