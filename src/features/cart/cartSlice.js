import { createSlice } from '@reduxjs/toolkit';
import { loadCartState } from '../../utils/storage';

const initialState = {
  items: loadCartState(),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action) {
      const incomingProduct = action.payload;
      const existingItem = state.items.find(
        (item) => item.product.id === incomingProduct.id,
      );

      if (existingItem) {
        existingItem.quantity += 1;
        existingItem.product = incomingProduct;
        return;
      }

      state.items.push({
        product: incomingProduct,
        quantity: 1,
      });
    },
    removeFromCart(state, action) {
      state.items = state.items.filter(
        (item) => item.product.id !== action.payload,
      );
    },
    updateQuantity(state, action) {
      const { id, quantity } = action.payload;
      const targetItem = state.items.find((item) => item.product.id === id);

      if (!targetItem) {
        return;
      }

      if (quantity <= 0) {
        state.items = state.items.filter((item) => item.product.id !== id);
        return;
      }

      targetItem.quantity = quantity;
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addToCart, clearCart, removeFromCart, updateQuantity } =
  cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;

export const selectCartCount = (state) =>
  state.cart.items.reduce((total, item) => total + item.quantity, 0);

export const selectCartTotal = (state) =>
  state.cart.items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0,
  );

export default cartSlice.reducer;
