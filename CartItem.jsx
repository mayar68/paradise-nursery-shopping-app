import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

function CartItem({ onContinueShopping }) {
    const cart = useSelector(state => state.cart.items);
    const dispatch = useDispatch();

    const getPrice = item =>
        parseFloat(String(item.cost).replace('$', ''));

    const calculateTotalAmount = () => {
        return cart.reduce(
            (total, item) =>
                total + getPrice(item) * item.quantity,
            0
        ).toFixed(2);
    };

    const calculateTotalItems = () => {
        return cart.reduce(
            (total, item) => total + item.quantity,
            0
        );
    };

    const calculateTotalCost = item => {
        return (getPrice(item) * item.quantity).toFixed(2);
    };

    const handleIncrement = item => {
        dispatch(updateQuantity({
            name: item.name,
            quantity: item.quantity + 1
        }));
    };

    const handleDecrement = item => {
        if (item.quantity > 1) {
            dispatch(updateQuantity({
                name: item.name,
                quantity: item.quantity - 1
            }));
        } else {
            dispatch(removeItem(item.name));
        }
    };

    const handleRemove = item => {
        dispatch(removeItem(item.name));
    };

    const handleCheckout = () => {
        alert("Coming Soon");
    };

    return (
        <div className="cart-container"
             style={{padding: '30px'}}>

            <h1>Shopping Cart</h1>

            <h2>Total Items: {calculateTotalItems()}</h2>

            <h2>
                Total Cart Amount: ${calculateTotalAmount()}
            </h2>

            {cart.length === 0 && (
                <p>Your shopping cart is empty.</p>
            )}

            {cart.map(item => (
                <div key={item.name}
                    className="cart-item"
                    style={{
                        display: 'flex',
                        gap: '25px',
                        borderBottom: '1px solid #ddd',
                        padding: '20px'
                    }}>

                    <img
                        src={item.image}
                        alt={item.name}
                        width="150"
                        height="150"
                        style={{objectFit: 'cover'}}
                    />

                    <div>
                        <h3>{item.name}</h3>

                        <p>Unit Price: {item.cost}</p>

                        <button onClick={() => handleDecrement(item)}>
                            -
                        </button>

                        <span style={{margin: '15px'}}>
                            {item.quantity}
                        </span>

                        <button onClick={() => handleIncrement(item)}>
                            +
                        </button>

                        <p>
                            Total: ${calculateTotalCost(item)}
                        </p>

                        <button
                            style={{backgroundColor: 'red'}}
                            onClick={() => handleRemove(item)}>
                            Delete
                        </button>
                    </div>
                </div>
            ))}

            <div style={{marginTop: '25px'}}>
                <button onClick={onContinueShopping}>
                    Continue Shopping
                </button>

                <button
                    style={{marginLeft: '15px'}}
                    onClick={handleCheckout}>
                    Checkout
                </button>
            </div>
        </div>
    );
}

export default CartItem;
