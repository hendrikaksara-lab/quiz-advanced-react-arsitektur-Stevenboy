import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { GlobalContext } from '../context/GlobalContext';
import { ShoppingCart, LogOut } from 'lucide-react';

const Navbar = () => {
    const { user, totalItems, logout, isAuthenticated } = useContext(GlobalContext);
    const navigate = useNavigate();
    const location = useLocation();

    if (!isAuthenticated || location.pathname === '/login') return null;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="container">
                <Link to="/products" className="logo">
                    OB<span className="accent-letter">S</span>IDIAN
                </Link>

                <div className="nav-links">
                    {user && <span className="user-email">{user}</span>}
                    <Link to="/products">Products</Link>
                    <Link to="/checkout" className="cart-icon">
                        Checkout
                        {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
                    </Link>
                    <button onClick={handleLogout} className="logout-btn">
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
