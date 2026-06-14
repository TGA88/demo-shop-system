import { CreateProductInput } from '@demo-shop-system/shared-api-core/product-api/command/create-product';

type ValidationResult = {
  isValid: boolean;
  missingFields: (keyof CreateProductInput)[];
  message?: string;
};

const isEmpty = (value: unknown): boolean =>
  value === null || value === undefined || value === '';

const commonRequired: (keyof CreateProductInput)[] = ['name', 'sku', 'price'];

// pure business rule — ไม่มี side-effect, test ตรงๆ ได้
export const validateCreateProductInput = (input: CreateProductInput): ValidationResult => {
  const missingFields: (keyof CreateProductInput)[] = [];

  commonRequired.forEach((field) => {
    if (isEmpty(input[field])) {
      missingFields.push(field);
    }
  });

  if (typeof input.price === 'number' && input.price < 0) {
    return {
      isValid: false,
      missingFields,
      message: 'price must be >= 0',
    };
  }

  if (missingFields.length > 0) {
    return {
      isValid: false,
      missingFields,
      message: `Missing required fields: ${missingFields.join(', ')}`,
    };
  }

  return { isValid: true, missingFields: [] };
};
