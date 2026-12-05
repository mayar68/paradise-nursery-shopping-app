import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './App.css';

const plantsArray = [
    {
        category: "Air Purifying Plants",
        plants: [
            {
                name: "Snake Plant",
                image: "https://images.unsplash.com/photo-1593482892290-f54927ae2b7b?w=300",
                cost: "$15",
                description: "Improves indoor air quality."
            },
            {
                name: "Spider Plant",
                image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=300",
                cost: "$12",
                description: "Easy to grow and maintain."
            }
        ]
    },
    {
        category: "Aromatic Plants",
        plants: [
            {
                name: "Lavender",
                image: "https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=300",
                cost: "$20",
                description: "Provides a relaxing fragrance."
            },
            {
                name: "Rosemary",
                image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=300",
                cost: "$18",
                description: "A fragrant and useful herb."
            }
        ]
    },
    {
        category: "Decorative Plants",
        plants: [
            {
                name: "Monstera",
                image: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=300",
                cost: "$25",
                description: "Beautiful tropical foliage."
            },
            {
                name: "Aloe Vera",
                image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=300",
                cost: "$14",
                description: "An attractive succulent."
            }
        ]
    }
];

function ProductList() {
    const dispatch = useDispatch();
    const cart = useSelector(state => state.cart.items);
    const [showCart, setShowCart] = useState(false);
    const [addedToCart, setAddedToCart] = useState({});

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity, 0
    );

    const handleAddToCart = (plant) => {
        dispatch(addItem(plant));
        setAddedToCart(prev => ({
            ...prev,
            [plant.name]: true
        }));
    };

    return (
        <div>
            <nav style={{
                backgroundColor: 'green',
                color: 'white',
                padding: '20px',
                display: 'flex',
                justifyContent: 'space-between'
            }}>
                <h2>Paradise Nursery</h2>

                <button onClick={() => setShowCart(false)}>
                    Plants
                </button>

                <button onClick={() => setShowCart(true)}>
                    🛒 Cart ({totalItems})
                </button>
            </nav>

            {showCart ? (
                <CartItem
                    onContinueShopping={() => setShowCart(false)}
                />
            ) : (
                plantsArray.map(group => (
                    <section key={group.category}>
                        <h2>{group.category}</h2>

                        <div style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            gap: '20px'
                        }}>
                            {group.plants.map(plant => (
                                <div key={plant.name}
                                    className="product-card"
                                    style={{
                                        border: '1px solid #ddd',
                                        padding: '20px',
                                        width: '250px',
                                        textAlign: 'center'
                                    }}>

                                    <img
                                        src={plant.image}
                                        alt={plant.name}
                                        width="200"
                                        height="180"
                                        style={{objectFit: 'cover'}}
                                    />

                                    <h3>{plant.name}</h3>
                                    <p>{plant.description}</p>
                                    <p>{plant.cost}</p>

                                    <button
                                        onClick={() => handleAddToCart(plant)}
                                        disabled={
                                            !!addedToCart[plant.name] &&
                                            cart.some(item => item.name === plant.name)
                                        }>
                                        {cart.some(item => item.name === plant.name)
                                            ? "Added to Cart"
                                            : "Add to Cart"}
                                    </button>
                                </div>
                            ))}
                        </div>
                    </section>
                ))
            )}
        </div>
    );
}

export default ProductList;
