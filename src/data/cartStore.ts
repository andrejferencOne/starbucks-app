import { useState } from 'react';
  import { Product } from './products';

  export type CartItem = {
    product: Product;
    quantity: number;
  };

  let cartItems: CartItem[] = [];
  let listeners: (() => void)[] = [];

  export const cartStore = {                                                                                                                                       
    getItems: () => cartItems,
  
    addItem: (product: Product) => {
      const existing = cartItems.find(i => i.product.id === product.id);
      if (existing) {
        existing.quantity += 1;                                                                                                                                    
      } else {
        cartItems = [...cartItems, { product, quantity: 1 }];
      }
      listeners.forEach(l => l());
    },
  
    removeItem: (productId: string) => {
      cartItems = cartItems.filter(i => i.product.id !== productId);
      listeners.forEach(l => l());
    },

    getTotal: () => cartItems.reduce((sum, i) => sum + i.product.price * i.quantity, 0),

    subscribe: (listener: () => void) => {
      listeners.push(listener);                                                                                                                                    
      return () => {
        listeners = listeners.filter(l => l !== listener);
      };
    },
  };
