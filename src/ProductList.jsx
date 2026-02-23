import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import './ProductList.css';

function ProductList({ onCartClick }) {
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.items);

    const plantsArray = [
        {
            category: "Air Purifying",
            plants: [
                {
                    name: "Snake Plant",
                    image: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&w=300&q=80",
                    description: "Produces oxygen at night, improving air quality.",
                    cost: "$15"
                },
                {
                    name: "Spider Plant",
                    image: "https://images.unsplash.com/photo-1608161779298-f42256d2c58d?auto=format&fit=crop&w=300&q=80",
                    description: "Filters formaldehyde and xylene from the air.",
                    cost: "$12"
                }
            ]
        },
        {
            category: "Aromatic",
            plants: [
                {
                    name: "Lavender",
                    image: "https://images.unsplash.com/photo-1528756514091-dee5ecaa3278?auto=format&fit=crop&w=300&q=80",
                    description: "Soothing scent, reducing stress and anxiety.",
                    cost: "$20"
                },
                {
                    name: "Jasmine",
                    image: "https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?auto=format&fit=crop&w=300&q=80",
                    description: "Sweet fragrance, promotes better sleep.",
                    cost: "$18"
                }
            ]
        },
        {
            category: "Low Maintenance",
            plants: [
                {
                    name: "Aloe Vera",
                    image: "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?auto=format&fit=crop&w=300&q=80",
                    description: "Healing properties and requires very little water.",
                    cost: "$14"
                },
                {
                    name: "ZZ Plant",
                    image: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?auto=format&fit=crop&w=300&q=80",
                    description: "Thrives in low light and needs infrequent watering.",
                    cost: "$16"
                }
            ]
        }
    ];

    const handleAddToCart = (plant) => {
        dispatch(addItem(plant));
    };

    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

    return (
        <div className="product-list-container">
            <header className="navbar">
                <div className="logo cursor-pointer" onClick={() => window.location.reload()}>
                    <h3>Paradise Nursery</h3>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: '20px'}}>
                    <div onClick={() => {}} style={{ cursor: 'pointer', fontSize: '1.2rem' }}>
                        Plants
                    </div>
                    <div className="cart-icon" onClick={onCartClick} style={{ cursor: 'pointer' }}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
                            <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .491.592l-1.5 8A.5.5 0 0 1 13 12H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5zM3.102 4l1.313 7h8.17l1.313-7H3.102zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
                        </svg>
                        <span className="cart-counter">{totalItems}</span>
                    </div>
                </div>
            </header>

            <div className="product-grid">
                {plantsArray.map((category, index) => (
                    <div key={index} className="category-section">
                        <h2 className="category-title">{category.category}</h2>
                        <div className="plants-container">
                            {category.plants.map((plant, plantIndex) => {
                                // Check if already added
                                const isAdded = cartItems.some(item => item.name === plant.name);

                                return (
                                    <div key={plantIndex} className="plant-card">
                                        <img src={plant.image} alt={plant.name} className="plant-thumbnail" />
                                        <h3>{plant.name}</h3>
                                        <p className="plant-desc">{plant.description}</p>
                                        <p className="plant-price">{plant.cost}</p>
                                        <button 
                                            className={`add-to-cart-btn ${isAdded ? 'added' : ''}`} 
                                            onClick={() => handleAddToCart(plant)}
                                            disabled={isAdded}
                                        >
                                            {isAdded ? "Added" : "Add to Cart"}
                                        </button>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ProductList;
