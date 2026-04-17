import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],       // { id, name, price, image, category, quantity }
    addedIds: [],    // track which plant IDs have been added (to disable button)
  },
  reducers: {
    addToCart: (state, action) => {
      const plant = action.payload;
      const existing = state.items.find(i => i.id === plant.id);
      if (!existing) {
        state.items.push({ ...plant, quantity: 1 });
        state.addedIds.push(plant.id);
      }
    },
    increaseQuantity: (state, action) => {
      const item = state.items.find(i => i.id === action.payload);
      if (item) item.quantity += 1;
    },
    decreaseQuantity: (state, action) => {
      const item = state.items.find(i => i.id === action.payload);
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          state.items = state.items.filter(i => i.id !== action.payload);
          state.addedIds = state.addedIds.filter(id => id !== action.payload);
        }
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(i => i.id !== action.payload);
      state.addedIds = state.addedIds.filter(id => id !== action.payload);
    },
  },
});

export const { addToCart, increaseQuantity, decreaseQuantity, removeFromCart } = cartSlice.actions;

export const selectCartItems = state => state.cart.items;
export const selectAddedIds = state => state.cart.addedIds;
export const selectTotalItems = state =>
  state.cart.items.reduce((sum, i) => sum + i.quantity, 0);
export const selectTotalCost = state =>
  state.cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

export default cartSlice.reducer;
