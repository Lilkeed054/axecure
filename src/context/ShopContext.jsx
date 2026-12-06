import React, { createContext, useContext, useEffect, useReducer } from 'react';

const ShopContext = createContext(null);
const LS_KEY = 'axecure-shop-v1';

const initialState = { cart: [], wishlist: [] };

function reducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return action.payload;
    case 'ADD_TO_CART': {
      const { product, size, qty } = action.payload;
      const existing = state.cart.find(
        i => i.id === product.id && i.size === size
      );
      let cart;
      if (existing) {
        cart = state.cart.map(i =>
          i.id === product.id && i.size === size
            ? { ...i, qty: i.qty + qty }
            : i
        );
      } else {
        cart = [
          ...state.cart,
          {
            id: product.id,
            name: product.name,
            brand: product.brand,
            price: product.price,
            image: product.images[0],
            size,
            qty
          }
        ];
      }
      return { ...state, cart };
    }
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(
          i => !(i.id === action.payload.id && i.size === action.payload.size)
        )
      };
    case 'UPDATE_QTY':
      return {
        ...state,
        cart: state.cart
          .map(i =>
            i.id === action.payload.id && i.size === action.payload.size
              ? { ...i, qty: Math.max(1, action.payload.qty) }
              : i
          )
      };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'TOGGLE_WISHLIST': {
      const exists = state.wishlist.includes(action.payload);
      return {
        ...state,
        wishlist: exists
          ? state.wishlist.filter(id => id !== action.payload)
          : [...state.wishlist, action.payload]
      };
    }
    default:
      return state;
  }
}

export function ShopProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) dispatch({ type: 'HYDRATE', payload: JSON.parse(raw) });
    } catch (e) {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(state));
    } catch (e) {}
  }, [state]);

  const addToCart = (product, size, qty = 1) =>
    dispatch({ type: 'ADD_TO_CART', payload: { product, size, qty } });
  const removeFromCart = (id, size) =>
    dispatch({ type: 'REMOVE_FROM_CART', payload: { id, size } });
  const updateQty = (id, size, qty) =>
    dispatch({ type: 'UPDATE_QTY', payload: { id, size, qty } });
  const clearCart = () => dispatch({ type: 'CLEAR_CART' });
  const toggleWishlist = id => dispatch({ type: 'TOGGLE_WISHLIST', payload: id });

  const cartCount = state.cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = state.cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <ShopContext.Provider
      value={{
        ...state,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        toggleWishlist,
        cartCount,
        subtotal
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export const useShop = () => useContext(ShopContext);