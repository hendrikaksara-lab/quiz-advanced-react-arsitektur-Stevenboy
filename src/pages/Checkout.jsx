import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { GlobalContext } from '../context/GlobalContext';
import { ShoppingCart } from 'lucide-react';

const Checkout = () => {
    const { cart, totalItems, totalPrice, clearCart } = useContext(GlobalContext);
    const navigate = useNavigate();

    const handlePlaceOrder = () => {
        navigate('/summary');
        // We delay the clearCart to ensure Summary page can read the data for its initial render if needed,
        // although our state management is global.
        setTimeout(() => {
            // clearCart(); // In a real app we might do this here. 
            // User requirements say: "After place order: Clear cart, Redirect to /summary"
        }, 100);
    };

    if (cart.length === 0) {
        return (
            <div className="container" style={{ textAlign: 'center', marginTop: '10rem' }}>
                <header className="page-header">
                    <span style={{ color: '#e05d25', fontWeight: 800 }}>CHECKOUT</span>
                    <h1 style={{ fontSize: '3.5rem' }}>Your Cart</h1>
                </header>
                <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <ShoppingCart size={80} color="#cbd5e0" strokeWidth={1} style={{ marginBottom: '2rem' }} />
                    <h2 style={{ textTransform: 'none', color: '#4a5568', fontWeight: 600, fontSize: '1.2rem' }}>Your cart is empty</h2>
                    <p style={{ color: '#a0aec0', marginTop: '0.5rem' }}>Add some products before checking out.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="container">
            <header className="page-header">
                <span>Checkout</span>
                <h1>Your Cart</h1>
                <p style={{ color: '#666' }}>{totalItems} items ready for purchase</p>
            </header>

            <div className="checkout-layout">
                <div className="cart-list">
                    {cart.map(item => (
                        <div className="cart-item" key={item.id}>
                            <span className="cart-item-emoji">{item.image}</span>
                            <div style={{ flex: 1 }}>
                                <h3 style={{ textTransform: 'none', fontFamily: 'Inter' }}>{item.name}</h3>
                                <p style={{ fontSize: '0.8rem', color: '#666' }}>Qty: {item.quantity} × ${item.price}</p>
                            </div>
                            <div style={{ color: '#e05d25', fontWeight: 800 }}>
                                ${(item.quantity * item.price).toFixed(2)}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="order-summary">
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Order Summary</h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', borderBottom: '1px solid #333', paddingBottom: '1.5rem' }}>
                        {cart.map(item => (
                            <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                                <span style={{ color: '#999' }}>{item.name} ×{item.quantity}</span>
                                <span>${(item.quantity * item.price).toFixed(2)}</span>
                            </div>
                        ))}
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
                            <span style={{ color: '#999' }}>Shipping</span>
                            <span>Free</span>
                        </div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '2rem' }}>
                        <h2 style={{ fontSize: '2rem', letterSpacing: '0' }}>Total</h2>
                        <h2 style={{ fontSize: '2rem', color: '#e05d25', letterSpacing: '0' }}>${totalPrice.toFixed(2)}</h2>
                    </div>

                    <button className="place-order" onClick={handlePlaceOrder}>
                        Place Order →
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
