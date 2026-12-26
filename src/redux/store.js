import { configureStore } from "@reduxjs/toolkit";
import rootReducer, { initialCartState } from "./reducers";
import { DEFAULT_QUALITY, cartKey } from "../utils/quality";

const STORAGE_KEY = "musicclips-cart";

function loadCart() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return initialCartState;
    const cart = JSON.parse(saved);
    const items = cart.items.map((item) => {
      const quality = item.quality || DEFAULT_QUALITY;
      return { ...item, quality, key: item.key || cartKey(item.id, quality) };
    });
    return { items };
  } catch {
    return initialCartState;
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  } catch {
    return;
  }
}

const store = configureStore({
  reducer: rootReducer,
  preloadedState: { cart: loadCart() },
});

store.subscribe(() => {
  saveCart(store.getState().cart);
});

export default store;
