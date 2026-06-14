import reducer, { add, reset } from '../cart.slice';

describe('cartSlice', () => {
  it('adds', () => {
    expect(reducer({ count: 1 }, add(2))).toEqual({ count: 3 });
  });
  it('resets', () => {
    expect(reducer({ count: 5 }, reset())).toEqual({ count: 0 });
  });
});
