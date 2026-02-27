import React, { useContext } from 'react';
import { GlobalContext } from '../context/GlobalContext';
import { products } from '../data/products';

const Products = () => {
    const { addToCart } = useContext(GlobalContext);

    return (
        <div className="container">
            <header className="page-header">
                <span>Our Collection</span>
                <h1>Featured Products</h1>
                <p style={{ color: '#666', marginTop: '0.5rem' }}>Handpicked tech essentials for the discerning professional.</p>
            </header>

            <div className="product-grid">
                {products.map(product => (
                    <div className="product-card" key={product.id}>
                        <div className="product-image">
                            <span className="emoji-icon">{product.image}</span>
                            <span className="product-tag">{product.tag}</span>
                        </div>
                        <div className="product-info">
                            <h3>{product.name}</h3>
                            <div className="product-price">
                                ${product.price} <span style={{ fontSize: '0.7rem', color: '#999', marginLeft: '4px' }}>USD</span>
                            </div>
                            <button
                                className="add-to-cart"
                                onClick={() => addToCart(product)}
                            >
                                + Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Products;
