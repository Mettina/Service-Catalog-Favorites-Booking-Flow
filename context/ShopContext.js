"use client";
import {
  createContext,
  useContext,
  useEffect,
  useReducer,
  useState,
} from "react";

const STORAGE_KEY = "service-catalog-shop";

const initialState = {
  favorites: [],
  cart: [],
};

function shopReducer(state, action) {
  switch (action.type) {
    case "LOAD_SAVED": {
      return { favorites: action.favorites, cart: action.cart };
    }
    case "TOGGLE_FAVORITE": {
      const isFav = state.favorites.includes(action.id);
      return {
        ...state,
        favorites: isFav
          ? state.favorites.filter((id) => id !== action.id)
          : [...state.favorites, action.id],
      };
    }
    case "ADD_TO_CART": {
      const existing = state.cart.find((item) => item.id === action.id);
      if (existing) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.id === action.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        ...state,
        cart: [...state.cart, { id: action.id, quantity: 1 }],
      };
    }
    case "CHANGE_QUANTITY": {
      return {
        ...state,
        cart: state.cart
          .map((item) =>
            item.id === action.id
              ? { ...item, quantity: item.quantity + action.delta }
              : item
          )
          .filter((item) => item.quantity > 0),
      };
    }
    case "REMOVE_FROM_CART": {
      return {
        ...state,
        cart: state.cart.filter((item) => item.id !== action.id),
      };
    }
    case "MOVE_TO_CART": {
      const favorites = state.favorites.filter((id) => id !== action.id);
      const existing = state.cart.find((item) => item.id === action.id);
      const cart = existing
        ? state.cart.map((item) =>
            item.id === action.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [...state.cart, { id: action.id, quantity: 1 }];
      return { ...state, favorites, cart };
    }
    case "CLEAR_CART": {
      return { ...state, cart: [] };
    }
    default:
      return state;
  }
}

const ShopContext = createContext(null);

export function ShopProvider({ children }) {
  const [state, dispatch] = useReducer(shopReducer, initialState);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        const favorites = Array.isArray(saved.favorites)
          ? saved.favorites.filter((id) => Number.isInteger(id))
          : [];
        const cart = Array.isArray(saved.cart)
          ? saved.cart.filter(
              (item) =>
                Number.isInteger(item?.id) &&
                Number.isInteger(item?.quantity) &&
                item.quantity > 0
            )
          : [];
        dispatch({ type: "LOAD_SAVED", favorites, cart });
      }
    } catch (err) {
      console.error("Could not read saved data", err);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.error("Could not save data", err);
    }
  }, [state, loaded]);

  return (
    <ShopContext.Provider value={{ state, dispatch }}>
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  return useContext(ShopContext);
}