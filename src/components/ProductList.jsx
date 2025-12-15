import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../redux/CartSlice';
import { plantsArray } from '../data/plantsData';

const ProductList = () => {
    const dispatch = useDispatch();
    const cartItems = useSelector(state => state.cart.items);
    const [addedItems, setAddedItems] = useState({});

    const handleAddToCart = (plant) => {
        dispatch(addItem(plant));
        setAddedItems((prevState) => ({
             ...prevState,
             [plant.name]: true // Marcar como añadido
         }));
    };

    return (
        <div className="product-grid">
            {plantsArray.map((category, index) => (
                <div key={index}>
                    <h1 className='category-title'>{category.category}</h1>
                    <div className="product-list">
                        {category.plants.map((plant, plantIndex) => (
                            <div className="product-card" key={plantIndex}>
                                <img src={plant.image} alt={plant.name} className="product-image" />
                                <div className="product-title">{plant.name}</div>
                                <div className="product-description">{plant.description}</div>
                                <div className="product-cost">{plant.cost}</div>
                                <button 
                                    className={`product-button ${addedItems[plant.name] ? 'added-to-cart' : ''}`}
                                    onClick={() => handleAddToCart(plant)}
                                    disabled={addedItems[plant.name]} // Deshabilitar si ya se agregó
                                >
                                    {addedItems[plant.name] ? 'Added' : 'Add to Cart'}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default ProductList;