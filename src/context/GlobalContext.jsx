import React, { createContext, useReducer, useEffect } from 'react';
import { AppReducer } from './AppReducer';

const initialState = {
    user: JSON.parse(localStorage.getItem('user')) || null,
    isAuthenticated: !!localStorage.getItem('user'),
    cart: JSON.parse(localStorage.getItem('cart')) || [],
    totalItems: parseInt(localStorage.getItem('totalItems')) || 0,
    totalPrice: parseFloat(localStorage.getItem('totalPrice')) || 0
};

export const GlobalContext = createContext(initialState);

export const GlobalProvider = ({ children }) => {
    const [state, dispatch] = useReducer(AppReducer, initialState);

    useEffect(() => {
        localStorage.setItem('user', JSON.stringify(state.user));
        localStorage.setItem('cart', JSON.stringify(state.cart));
        localStorage.setItem('totalItems', state.totalItems);
        localStorage.setItem('totalPrice', state.totalPrice);
    }, [state]);

    const login = (email) => {
        dispatch({ type: 'LOGIN', payload: email });
    };

    const logout = () => {
        dispatch({ type: 'LOGOUT' });
    };

    const addToCart = (product) => {
        dispatch({ type: 'ADD_TO_CART', payload: product });
    };

    const removeFromCart = (id) => {
        dispatch({ type: 'REMOVE_FROM_CART', payload: id });
    };

    const clearCart = () => {
        dispatch({ type: 'CLEAR_CART' });
    };

    return (
        <GlobalContext.Provider value={{
            ...state,
            login,
            logout,
            addToCart,
            removeFromCart,
            clearCart
        }}>
            {children}
        </GlobalContext.Provider>
    );
};
