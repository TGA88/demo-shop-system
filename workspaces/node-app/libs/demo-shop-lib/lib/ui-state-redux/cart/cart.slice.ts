import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface CartState { count: number }
const initialState: CartState = { count: 0 };

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    add: (s, a: PayloadAction<number>) => { s.count += a.payload; },
    reset: (s) => { s.count = 0; },
  },
});

export const { add, reset } = cartSlice.actions;
export default cartSlice.reducer;
