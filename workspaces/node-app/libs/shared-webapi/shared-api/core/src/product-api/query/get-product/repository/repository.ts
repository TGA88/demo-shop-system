import { ResultV2 as Result, BaseFailure } from '@inh-lib/common';
import { UnifiedHttpContext } from '@inh-lib/unified-route';
import { GetProductInput, GetProductOutput } from './type';

export interface Repository {
  getProduct(
    context: UnifiedHttpContext,
    props: GetProductInput,
  ): Promise<Result<GetProductOutput, BaseFailure>>;
}
