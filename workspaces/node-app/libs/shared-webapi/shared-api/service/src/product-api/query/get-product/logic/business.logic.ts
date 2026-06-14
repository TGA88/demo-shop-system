import { UnifiedHandlerFn, UnifiedPreHandlerFn } from '@inh-lib/unified-route';
import { mapReqToInputPreHandler, processGetProductInRepoHandler } from './routeSteps.logic';
import { authGuardPreHandler } from '../../../../shared/pre-handler/auth-guard.pre-handler';

export function setupProcess(): {
  preHandlers: UnifiedPreHandlerFn[];
  handler: UnifiedHandlerFn;
} {
  const preHandlers: UnifiedPreHandlerFn[] = [authGuardPreHandler, mapReqToInputPreHandler];
  const handler = processGetProductInRepoHandler;
  return { preHandlers, handler };
}
