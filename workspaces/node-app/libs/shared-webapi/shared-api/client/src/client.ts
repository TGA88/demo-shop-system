import { InhHttpClient } from '@inh-lib/common';
import { CustomHeader } from './product-api/types';
import { ProductClient } from './product-api/client';

// aggregate client รวมทุก domain client ของระบบ (ตอนนี้มี product)
export class DemoShopApiClient {
  readonly product: ProductClient;
  constructor(inhClient: InhHttpClient, customHeader?: CustomHeader) {
    this.product = new ProductClient(inhClient, customHeader);
  }
}
