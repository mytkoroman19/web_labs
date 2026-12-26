import { createSelector } from "@reduxjs/toolkit";
import { cartKey } from "../utils/quality";

export const selectCartItems = (state) => state.cart.items;

export const selectCartCount = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.quantity, 0)
);

export const selectCartTotal = createSelector([selectCartItems], (items) =>
  items.reduce((sum, item) => sum + item.price * item.quantity, 0)
);

export const selectVariantQuantity = (id, quality) => (state) =>
  state.cart.items.find((item) => item.key === cartKey(id, quality))?.quantity ?? 0;

export const selectClipQuantity = (id) => (state) =>
  state.cart.items.filter((item) => item.id === id).reduce((sum, item) => sum + item.quantity, 0);
