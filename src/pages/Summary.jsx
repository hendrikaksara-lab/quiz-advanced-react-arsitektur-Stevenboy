import React, { useContext, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { GlobalContext } from '../context/GlobalContext';

const Summary = () => {
    const { user, totalItems, totalPrice, clearCart } = useContext(GlobalContext);

    // Use refs to store the values so they survive the clearCart call
    const finalItems = useRef(totalItems);
    const finalPrice = useRef(totalPrice);

    useEffect(() => {
        // Requirements say: "After place order: Clear cart, Redirect to /summary"
        // Since we are now on /summary, we clear the cart.
        clearCart();
    }, []);

    return (
        <div className="container summary-container">
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
                <div style={{ background: '#198754', color: 'white', borderRadius: '50%', width: '80px', height: '80px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                </div>
            </div>

            <h1 style={{ fontSize: '4rem', marginBottom: '0' }}>Order Confirmed!</h1>
            <p style={{ color: '#666', marginTop: '1rem' }}>
                Thank you <strong>{user}</strong>.<br />
                Your order has been placed successfully.
            </p>

            <div className="summary-card">
                <div className="summary-stat">
                    <span style={{ fontSize: '0.7rem', color: '#999', fontWeight: 800, textTransform: 'uppercase' }}>Items</span>
                    <div style={{ fontSize: '2rem', fontWeight: 800, marginTop: '0.5rem' }}>{finalItems.current}</div>
                </div>
                <div className="summary-stat">
                    <span style={{ fontSize: '0.7rem', color: '#999', fontWeight: 800, textTransform: 'uppercase' }}>Total Paid</span>
                    <div style={{ fontSize: '2rem', fontWeight: 800, marginTop: '0.5rem', color: '#e05d25' }}>${finalPrice.current.toFixed(2)}</div>
                </div>
                <div className="summary-stat">
                    <span style={{ fontSize: '0.7rem', color: '#999', fontWeight: 800, textTransform: 'uppercase' }}>Status</span>
                    <div style={{ fontSize: '1.2rem', fontWeight: 800, marginTop: '1rem', color: '#198754' }}>SUCCESS</div>
                </div>
            </div>

            <Link to="/products">
                <button style={{ background: '#0f0f11', color: 'white', padding: '1rem 2rem', fontWeight: 700, marginTop: '2rem' }}>
                    Continue Shopping →
                </button>
            </Link>
        </div>
    );
};

export default Summary;
