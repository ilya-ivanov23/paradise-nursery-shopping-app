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
                    image: "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg",
                    description: "Produces oxygen at night, improving air quality.",
                    cost: "$15"
                },
                {
                    name: "Spider Plant",
                    image: "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg",
                    description: "Filters formaldehyde and xylene from the air.",
                    cost: "$12"
                },
                {
                    name: "Peace Lily",
                    image: "https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg",
                    description: "Removes mold spores and purifies the air.",
                    cost: "$18"
                },
                {
                    name: "Boston Fern",
                    image: "https://images.unsplash.com/photo-1531156992292-d36397ee9184?auto=format&fit=crop&w=300&q=80",
                    description: "Adds humidity to the room while purifying air.",
                    cost: "$14"
                },
                {
                    name: "Rubber Plant",
                    image: "https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850729_1280.jpg",
                    description: "Great for removing indoor toxins.",
                    cost: "$17"
                },
                {
                    name: "Aloe Vera",
                    image: "https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg",
                    description: "Purifies the air and has healing properties for skin.",
                    cost: "$14"
                }
            ]
        },
        {
            category: "Aromatic",
            plants: [
                {
                    name: "Lavender",
                    image: "https://images.unsplash.com/photo-1611909023032-2d6b3134caea?q=80&w=300&auto=format&fit=crop",
                    description: "Soothing scent, reducing stress and anxiety.",
                    cost: "$20"
                },
                {
                    name: "Jasmine",
                    image: "https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?q=80&w=300&auto=format&fit=crop",
                    description: "Sweet fragrance, promotes better sleep.",
                    cost: "$18"
                },
                {
                    name: "Rosemary",
                    image: "https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg",
                    description: "Invigorating scent, often used in cooking.",
                    cost: "$15"
                },
                {
                    name: "Mint",
                    image: "https://cdn.pixabay.com/photo/2016/01/07/18/16/mint-1126282_1280.jpg",
                    description: "Refreshing aroma to energize your space.",
                    cost: "$12"
                },
                {
                    name: "Lemon Balm",
                    image: "https://cdn.pixabay.com/photo/2019/08/22/23/07/lemon-balm-4424683_1280.jpg",
                    description: "Citrus scent that uplifts the mood.",
                    cost: "$14"
                },
                {
                    name: "Hyacinth",
                    image: "https://cdn.pixabay.com/photo/2019/04/07/20/20/hyacinth-4110726_1280.jpg",
                    description: "Beautifully fragrant spring blooms.",
                    cost: "$22"
                }
            ]
        },
        {
            category: "Low Maintenance",
            plants: [
                {
                    name: "ZZ Plant",
                    image: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?q=80&w=300&auto=format&fit=crop",
                    description: "Thrives in low light and needs infrequent watering.",
                    cost: "$16"
                },
                {
                    name: "Cast Iron Plant",
                    image: "https://cdn.pixabay.com/photo/2017/02/16/18/04/cast-iron-plant-2072008_1280.jpg",
                    description: "Extremely hardy and handles neglect well.",
                    cost: "$20"
                },
                {
                    name: "Pothos",
                    image: "https://cdn.pixabay.com/photo/2018/11/15/10/32/plants-3816945_1280.jpg",
                    description: "Tolerates low light and dry soil.",
                    cost: "$10"
                },
                {
                    name: "Jade Plant",
                    image: "https://cdn.pixabay.com/photo/2014/08/03/14/08/succulent-409151_1280.jpg",
                    description: "Succulent that thrives with minimal care.",
                    cost: "$15"
                },
                {
                    name: "Chinese Evergreen",
                    image: "https://cdn.pixabay.com/photo/2018/05/20/19/06/chinese-evergreen-3416410_1280.jpg",
                    description: "Tolerates poor light, dry air, and drought.",
                    cost: "$18"
                },
                {
                    name: "Snake Plant (Laurentii)",
                    image: "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg",
                    description: "An incredibly tough, drought-tolerant plant.",
                    cost: "$15"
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
