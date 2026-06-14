export type CreateProductInput = {
  name: string;
  sku: string;
  price: number;
  description?: string;
  createBy?: string;
};

export type CreateProductOutput = {
  id: string;
  sku: string;
};

export type CheckDuplicateSkuInput = {
  sku: string;
};

export type CheckDuplicateSkuOutput = {
  isDuplicate: boolean;
};
