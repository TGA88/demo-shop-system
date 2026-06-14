import { setupProcess } from '../logic/business.logic';
import { makeTelemetryEndpoint } from '../../../../shared/utils/endpoint-helpers';

export const getProductEndpoint = makeTelemetryEndpoint(setupProcess);
