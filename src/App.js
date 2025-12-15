import React, { useState } from 'react';
import ProductList from './components/ProductList';
import './App.css';
import Navbar from './components/Navbar';
import CartItem from './components/CartItem';

function App() {
  const [showProductList, setShowProductList] = useState(false);
  const [showCart, setShowCart] = useState(false);

  const handleGetStarted = () => {
    setShowProductList(true);
    setShowCart(false);
  };

  const handleCartClick = () => {
      setShowCart(true);
      setShowProductList(false); // Ocultar productos
  };

  const handlePlantsClick = () => {
      setShowProductList(true);
      setShowCart(false); // Ocultar carrito
  };

  return (
    <div className="App">
      <Navbar toggleCart={handleCartClick} toggleProduct={handlePlantsClick} />
      
      {!showProductList && !showCart ? (
         // LANDING PAGE (Sencilla, integrada aquí para rapidez)
         <div className="landing-page">
             <div className="background-image"></div>
             <div className="content">
                <div className="landing_content">
                 <h1>Welcome To Paradise Nursery</h1>
                 <p>Where Green Meets Serenity</p>
                 <button className="get-started-button" onClick={handleGetStarted}>
                     Get Started
                 </button>
                 </div>
             </div>
         </div>
      ) : (
          <div className={`product-list-container ${showProductList ? 'visible' : ''}`}>
               {showCart ? <CartItem onContinueShopping={handlePlantsClick}/> : <ProductList />}
          </div>
      )}
    </div>
  );
}

export default App;