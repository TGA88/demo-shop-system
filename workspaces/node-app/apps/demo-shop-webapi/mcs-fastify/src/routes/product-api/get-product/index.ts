import { FastifyPluginAsync } from 'fastify';
import { createUnifiedFastifyHandler } from '@inh-lib/api-util-fastify';
import { addRegistryItem, getRegistryItem, UnifiedHttpContext } from '@inh-lib/unified-route';
import { TelemetryMiddlewareService } from '@inh-lib/unified-telemetry-middleware';
import { TELEMETRY_CONTEXT_KEYS } from '@inh-lib/unified-telemetry-core';
import { PrismaClient, getPrismaInstance } from '@demo-shop-system/demo-shop-data-store-prisma';
import { Repository } from '@demo-shop-system/shared-api-core/product-api/query/get-product';
import { GetProductRepo } from '@demo-shop-system/demo-shop-data-store-prisma/product-api/query/get-product';
import { PRODUCT_API_CONTEXT_KEY } from '@demo-shop-system/shared-api-core/product-api';
import { getProductEndpoint } from '@demo-shop-system/shared-api-service/product-api/query/get-product';

const getProductRoute: FastifyPluginAsync = async (fastify): Promise<void> => {
  fastify.get('/:id', {
    preHandler: (req, _reply, done) => {
      const ctx = req.unifiedAppContext as UnifiedHttpContext;
      const prismaClient: PrismaClient = getPrismaInstance();

      const telemetryService = getRegistryItem<TelemetryMiddlewareService>(
        ctx,
        TELEMETRY_CONTEXT_KEYS.MIDDLEWARE_SERVICE,
      );
      if (telemetryService instanceof Error) {
        throw new Error('Telemetry service not found in context');
      }

      const repository: Repository = new GetProductRepo(prismaClient);
      addRegistryItem(ctx, PRODUCT_API_CONTEXT_KEY.REPO_GET_PRODUCT, repository);
      done();
    },
    handler: createUnifiedFastifyHandler(getProductEndpoint),
  });
};

export default getProductRoute;
