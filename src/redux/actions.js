import { createAction } from "@reduxjs/toolkit";

export const addToCart = createAction("cart/addToCart", (clip, quality) => ({
  payload: { clip, quality },
}));
export const removeFromCart = createAction("cart/removeFromCart");
export const increaseQuantity = createAction("cart/increaseQuantity");
export const decreaseQuantity = createAction("cart/decreaseQuantity");
export const clearCart = createAction("cart/clearCart");
