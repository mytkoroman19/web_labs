import { combineReducers, createReducer } from "@reduxjs/toolkit";
import { addToCart, clearCart, decreaseQuantity, increaseQuantity, removeFromCart } from "./actions";
import { cartKey, priceForQuality } from "../utils/quality";

export const initialCartState = {
  items: [],
};

const findItem = (state, key) => state.items.find((item) => item.key === key);

export const cartReducer = createReducer(initialCartState, (builder) => {
  builder
    .addCase(addToCart, (state, action) => {
      const { clip, quality } = action.payload;
      const key = cartKey(clip.id, quality);
      const item = findItem(state, key);
      if (item) {
        item.quantity += 1;
      } else {
        state.items.push({
          key,
          id: clip.id,
          quality,
          song: clip.song,
          artist: clip.artist,
          genre: clip.genre,
          image: clip.image,
          price: priceForQuality(clip.price, quality),
          quantity: 1,
        });
      }
    })
    .addCase(increaseQuantity, (state, action) => {
      const item = findItem(state, action.payload);
      if (item) item.quantity += 1;
    })
    .addCase(decreaseQuantity, (state, action) => {
      const item = findItem(state, action.payload);
      if (item && item.quantity > 1) item.quantity -= 1;
    })
    .addCase(removeFromCart, (state, action) => {
      state.items = state.items.filter((item) => item.key !== action.payload);
    })
    .addCase(clearCart, (state) => {
      state.items = [];
    });
});

const rootReducer = combineReducers({
  cart: cartReducer,
});

export default rootReducer;
