import React from 'react';
import { useSelector } from 'react-redux';

const Navbar = ({ toggleCart, toggleProduct }) => {
    const cartItems = useSelector(state => state.cart.items);
    const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

    return (
        <div className="navbar" style={{ display: 'flex', justifyContent: 'space-between', background: '#4CAF50', padding: '15px', color: 'white' }}>
            <div onClick={toggleProduct} style={{ cursor: 'pointer', fontSize: '24px' }}>
                <h3>Paradise Nursery</h3>
                <i style={{fontSize:'12px'}}>Where Green Meets Serenity</i>
            </div>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                 <a href="#" onClick={toggleProduct} style={{ color: 'white', textDecoration: 'none', fontSize: '18px' }}>Plants</a>
                 
                 <div onClick={toggleCart} style={{ cursor: 'pointer', position: 'relative' }}>
                    <span style={{ fontSize: '30px' }}>🛒</span>
                    <span style={{ position: 'absolute', top: '-10px', right: '-10px', background: 'red', borderRadius: '50%', padding: '5px 10px', fontSize: '12px' }}>
                        {totalQuantity}
                    </span>
                 </div>
            </div>
        </div>
    );
};

export default Navbar;