import { InhHttpClient } from '@inh-lib/common';
import { sendEmail } from '../send-email';

describe('sendEmail (client)', () => {
  const input = { to: ['a@b.com'], subject: 's', template: 't' };

  it('returns ok on success', async () => {
    const client = { post: jest.fn().mockResolvedValue({ data: { success: true } }) } as unknown as InhHttpClient;
    const res = await sendEmail(input, client);
    expect(res.isSuccess).toBe(true);
    expect(res.getValue()?.success).toBe(true);
  });

  it('returns fail when request throws', async () => {
    const client = { post: jest.fn().mockRejectedValue(new Error('network')) } as unknown as InhHttpClient;
    const res = await sendEmail(input, client);
    expect(res.isFailure).toBe(true);
  });
});
