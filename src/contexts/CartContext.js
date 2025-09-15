import { jsx as _jsx } from "react/jsx-runtime";
// src/contexts/CartContext.tsx
import { createContext, useContext, useState, useEffect } from 'react';
const CartContext = createContext(undefined);
export function CartProvider({ children }) {
    const [items, setItems] = useState(() => {
        // Charger depuis localStorage au premier rendu
        const stored = localStorage.getItem('cart');
        return stored ? JSON.parse(stored) : [];
    });
    // Sauvegarder dans localStorage à chaque changement
    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(items));
    }, [items]);
    const addToCart = (product, quantity = 1) => {
        setItems(prevItems => {
            const existingItem = prevItems.find(item => item.product.id === product.id);
            if (existingItem) {
                return prevItems.map(item => item.product.id === product.id
                    ? { ...item, quantity: item.quantity + quantity }
                    : item);
            }
            return [...prevItems, { product, quantity }];
        });
    };
    const removeFromCart = (productId) => {
        setItems(prevItems => prevItems.filter(item => item.product.id !== productId));
    };
    const updateQuantity = (productId, quantity) => {
        if (quantity <= 0) {
            removeFromCart(productId);
            return;
        }
        setItems(prevItems => prevItems.map(item => item.product.id === productId
            ? { ...item, quantity }
            : item));
    };
    const clearCart = () => {
        setItems([]);
    };
    const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const itemCount = items.reduce((count, item) => count + item.quantity, 0);
    return (_jsx(CartContext.Provider, { value: {
            items,
            addToCart,
            removeFromCart,
            updateQuantity,
            clearCart,
            total,
            itemCount
        }, children: children }));
}
export const useCart = () => {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
};
