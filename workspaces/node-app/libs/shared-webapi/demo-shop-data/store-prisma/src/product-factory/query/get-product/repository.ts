import { ResultV2 as Result, BaseFailure, CommonFailures } from '@inh-lib/common';
import { UnifiedHttpContext } from '@inh-lib/unified-route';
import {
  Repository,
  GetProductInput,
  GetProductOutput,
} from '@demo-shop-system/shared-api-core/product-api/query/get-product';
import { PrismaClient } from '../../../dbclient';

export class GetProductRepo implements Repository {
  private readonly client: PrismaClient;
  constructor(client: PrismaClient) {
    this.client = client;
  }

  async getProduct(
    _context: UnifiedHttpContext,
    props: GetProductInput,
  ): Promise<Result<GetProductOutput, BaseFailure>> {
    try {
      const p = await this.client.product.findUnique({ where: { id: props.id } });
      if (!p) return Result.fail(new CommonFailures.NotFoundFail('product not found'));
      return Result.ok({
        id: p.id,
        name: p.name,
        sku: p.sku,
        price: p.price,
        description: p.description ?? undefined,
      });
    } catch (error) {
      return Result.fail(new CommonFailures.GetFail(String(error)));
    }
  }
}
