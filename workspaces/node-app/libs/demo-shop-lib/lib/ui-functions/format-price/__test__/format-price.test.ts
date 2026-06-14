import { formatPrice } from '../index';

describe('formatPrice', () => {
  it('formats THB', () => {
    expect(formatPrice(1000)).toContain('1,000');
  });
});
