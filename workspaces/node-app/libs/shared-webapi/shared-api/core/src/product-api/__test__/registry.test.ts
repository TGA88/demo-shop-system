import { PRODUCT_API_CONTEXT_KEY } from '../registry.const';

describe('PRODUCT_API_CONTEXT_KEY', () => {
  it('exposes stable DI keys', () => {
    expect(PRODUCT_API_CONTEXT_KEY.REPO_CREATE_PRODUCT).toBe('ProductApi.Repository.CreateProduct');
    expect(PRODUCT_API_CONTEXT_KEY.REPO_GET_PRODUCT).toBe('ProductApi.Repository.GetProduct');
  });
  it('keys are unique', () => {
    const vals = Object.values(PRODUCT_API_CONTEXT_KEY);
    expect(new Set(vals).size).toBe(vals.length);
  });
});
