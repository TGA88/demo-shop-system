// DI context keys for product-api repositories.
// แต่ละ key ใช้ addRegistryItem ตอน composition root และ getRegistryItem ใน routeSteps
export const PRODUCT_API_CONTEXT_KEY = {
  REPO_CREATE_PRODUCT: 'ProductApi.Repository.CreateProduct',
  REPO_GET_PRODUCT: 'ProductApi.Repository.GetProduct',
} as const;
