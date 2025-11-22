import React, { useState, useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cart, setCart } = useContext(CartContext);
  const [form, setForm] = useState({ name: '', email: '', address: '' });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    console.log('Order Details:', form, cart); // You can send this to backend later
    setOrderPlaced(true);
    setCart([]); // Clear cart
    setTimeout(() => {
      navigate('/'); // Redirect to home
    }, 3000);
  };

  if (orderPlaced) {
    return <h2 style={{ textAlign: 'center' }}>✅ Order placed successfully! Redirecting...</h2>;
  }

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "0 auto" }}>
      <h2>🧾 Checkout</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input name="name" type="text" value={form.name} onChange={handleChange} required style={{ width: "100%", marginBottom: "10px" }} />

        <label>Email:</label>
        <input name="email" type="email" value={form.email} onChange={handleChange} required style={{ width: "100%", marginBottom: "10px" }} />

        <label>Address:</label>
        <textarea name="address" value={form.address} onChange={handleChange} required style={{ width: "100%", marginBottom: "10px" }} />

        <button type="submit">✅ Place Order</button>
      </form>
    </div>
  );
};

export default Checkout;
