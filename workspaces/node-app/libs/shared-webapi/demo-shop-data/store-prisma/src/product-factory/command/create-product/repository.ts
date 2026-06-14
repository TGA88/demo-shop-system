import { ResultV2 as Result, BaseFailure, CommonFailures } from '@inh-lib/common';
import { UnifiedHttpContext } from '@inh-lib/unified-route';
import {
  Repository,
  CreateProductInput,
  CreateProductOutput,
  CheckDuplicateSkuInput,
  CheckDuplicateSkuOutput,
} from '@demo-shop-system/shared-api-core/product-api/command/create-product';
import { PrismaClient } from '../../../dbclient';

// data layer = implement core Repository contract ด้วย prisma; inject ที่ composition root
export class CreateProductRepo implements Repository {
  private readonly client: PrismaClient;
  constructor(client: PrismaClient) {
    this.client = client;
  }

  async checkDuplicateSku(
    _context: UnifiedHttpContext,
    props: CheckDuplicateSkuInput,
  ): Promise<Result<CheckDuplicateSkuOutput, BaseFailure>> {
    try {
      const found = await this.client.product.findUnique({
        where: { sku: props.sku },
        select: { id: true },
      });
      return Result.ok({ isDuplicate: Boolean(found) });
    } catch (error) {
      return Result.fail(new CommonFailures.InternalFail(String(error)));
    }
  }

  async createProduct(
    _context: UnifiedHttpContext,
    props: CreateProductInput,
  ): Promise<Result<CreateProductOutput, BaseFailure>> {
    try {
      const created = await this.client.product.create({
        data: {
          name: props.name,
          sku: props.sku,
          price: props.price,
          description: props.description,
        },
      });
      return Result.ok({ id: created.id, sku: created.sku });
    } catch (error) {
      return Result.fail(new CommonFailures.CreateFail(String(error)));
    }
  }
}
