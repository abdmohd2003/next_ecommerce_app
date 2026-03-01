import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product } from "@/data/products";

export type CartItem = { product: Product; quantity: number };

type CartState = { items: CartItem[] };

const initialState: CartState = { items: [] };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    add(state, action: PayloadAction<{ product: Product; quantity?: number }>) {
      const { product, quantity = 1 } = action.payload;
      const existing = state.items.find((i) => i.product.id === product.id);
      if (existing) {
        existing.quantity += quantity;
      } else {
        state.items.push({ product, quantity });
      }
    },
    removeOne(state, action: PayloadAction<string>) {
      const productId = action.payload;
      state.items = state.items
        .map((i) =>
          i.product.id === productId ? { ...i, quantity: i.quantity - 1 } : i
        )
        .filter((i) => i.quantity > 0);
    },
    removeAll(state, action: PayloadAction<string>) {
      const productId = action.payload;
      state.items = state.items.filter((i) => i.product.id !== productId);
    },
  },
});

export const { add, removeOne, removeAll } = cartSlice.actions;
export default cartSlice.reducer;

// selectors
export const selectCartItems = (state: { cart: CartState }) => state.cart.items;
export const selectTotalItems = (state: { cart: CartState }) =>
  state.cart.items.reduce((sum, i) => sum + i.quantity, 0);
export const selectTotalPrice = (state: { cart: CartState }) =>
  state.cart.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
