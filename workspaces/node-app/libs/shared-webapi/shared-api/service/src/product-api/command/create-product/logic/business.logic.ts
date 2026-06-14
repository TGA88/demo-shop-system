import { UnifiedHandlerFn, UnifiedPreHandlerFn } from '@inh-lib/unified-route';
import {
  mapReqToInputPreHandler,
  processCheckRequiredFieldPreHandler,
  processCheckDuplicateInRepoPreHandler,
  processCreateProductInRepoHandler,
} from './routeSteps.logic';
import { authGuardPreHandler } from '../../../../shared/pre-handler/auth-guard.pre-handler';

// setupProcess = ประกาศ "ลำดับ pre-handlers + handler" ของ endpoint นี้
// pre-handler ตัวบริษัท (jwt/permission/s3) เสียบเพิ่มในนี้ได้ผ่าน private overlay
export function setupProcess(): {
  preHandlers: UnifiedPreHandlerFn[];
  handler: UnifiedHandlerFn;
} {
  const preHandlers: UnifiedPreHandlerFn[] = [
    authGuardPreHandler, // <-- slot: ของจริงใช้ jwtAuth + permission
    mapReqToInputPreHandler,
    processCheckRequiredFieldPreHandler,
    processCheckDuplicateInRepoPreHandler,
  ];
  const handler = processCreateProductInRepoHandler;
  return { preHandlers, handler };
}
