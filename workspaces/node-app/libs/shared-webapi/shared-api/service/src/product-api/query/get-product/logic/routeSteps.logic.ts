import { ResultV2 as Result } from '@inh-lib/common';
import { getRegistryItem, UnifiedHandlerFn, UnifiedPreHandlerFn } from '@inh-lib/unified-route';
import { TELEMETRY_CONTEXT_KEYS } from '@inh-lib/unified-telemetry-core';
import { TelemetryMiddlewareService } from '@inh-lib/unified-telemetry-middleware';
import { ZodType } from 'zod';

import { InputDTO, OutputDTO, inputDTO } from '../dto';
import { Repository } from '@demo-shop-system/shared-api-core/product-api/query/get-product';
import { PRODUCT_API_CONTEXT_KEY } from '@demo-shop-system/shared-api-core/product-api';
import { createMapReqToInputPreHandler } from '../../../../shared/pre-handler/create-map-req-to-input.pre-handler';
import { authGuardPreHandler } from '../../../../shared/pre-handler/auth-guard.pre-handler';

const getTelemetry = (
  context: Parameters<UnifiedHandlerFn>[0],
): ReturnType<TelemetryMiddlewareService['getActiveTelemetry']> => {
  const telemetryService = getRegistryItem<TelemetryMiddlewareService>(
    context,
    TELEMETRY_CONTEXT_KEYS.MIDDLEWARE_SERVICE,
  ) as TelemetryMiddlewareService;
  return telemetryService.getActiveTelemetry(context);
};

export const mapReqToInputPreHandler = createMapReqToInputPreHandler(
  inputDTO as unknown as ZodType,
  (context) => ({ id: context.request.params['id'] ?? context.request.query['id'] }),
);

export const processGetProductInRepoHandler: UnifiedHandlerFn = async (context) => {
  const { telemetryLogger: logger, traceId } = getTelemetry(context);
  const inputRequest = getRegistryItem<InputDTO>(context, 'inputRequest') as InputDTO;
  const repo = getRegistryItem<Repository>(
    context,
    PRODUCT_API_CONTEXT_KEY.REPO_GET_PRODUCT,
  ) as Repository;

  const result = await repo.getProduct(context, { id: inputRequest.id });
  if (result.isFailure) {
    logger.error('get-product fail', new Error(String(result.errorValue())));
    return result.withTraceId(traceId as string).toHttpResponse(context.response);
  }
  const v = result.getValue();
  const output: OutputDTO = {
    id: v.id,
    name: v.name,
    sku: v.sku,
    price: v.price,
    description: v.description,
  };
  return Result.ok(output).withTraceId(traceId as string).toHttpResponse(context.response);
};

// get-product ไม่มี pure logic แยก -> ไม่มี business.logic; setupProcess อยู่กับ steps
export function setupProcess(): { preHandlers: UnifiedPreHandlerFn[]; handler: UnifiedHandlerFn } {
  return {
    preHandlers: [authGuardPreHandler, mapReqToInputPreHandler],
    handler: processGetProductInRepoHandler,
  };
}
