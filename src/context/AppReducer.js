export const AppReducer = (state, action) => {
    switch (action.type) {
        case 'LOGIN':
            return {
                ...state,
                user: action.payload,
                isAuthenticated: true
            };
        case 'LOGOUT':
            return {
                ...state,
                user: null,
                isAuthenticated: false,
                cart: [],
                totalItems: 0,
                totalPrice: 0
            };
        case 'ADD_TO_CART':
            const existingItemIndex = state.cart.findIndex(item => item.id === action.payload.id);
            let newCart;

            if (existingItemIndex > -1) {
                newCart = state.cart.map((item, index) =>
                    index === existingItemIndex ? { ...item, quantity: item.quantity + 1 } : item
                );
            } else {
                newCart = [...state.cart, { ...action.payload, quantity: 1 }];
            }

            return {
                ...state,
                cart: newCart,
                totalItems: state.totalItems + 1,
                totalPrice: state.totalPrice + action.payload.price
            };

        case 'REMOVE_FROM_CART':
            const itemToRemove = state.cart.find(item => item.id === action.payload);
            if (!itemToRemove) return state;

            let updatedCart;
            if (itemToRemove.quantity > 1) {
                updatedCart = state.cart.map(item =>
                    item.id === action.payload ? { ...item, quantity: item.quantity - 1 } : item
                );
            } else {
                updatedCart = state.cart.filter(item => item.id !== action.payload);
            }

            return {
                ...state,
                cart: updatedCart,
                totalItems: state.totalItems - 1,
                totalPrice: state.totalPrice - itemToRemove.price
            };

        case 'CLEAR_CART':
            return {
                ...state,
                cart: [],
                totalItems: 0,
                totalPrice: 0
            };

        default:
            return state;
    }
};
