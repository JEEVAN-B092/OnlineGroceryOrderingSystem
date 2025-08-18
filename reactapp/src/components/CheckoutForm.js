import React, { useState } from 'react';
import { createOrder } from '../utils/api';
import { formatCurrency } from '../utils/helpers';

export default function CheckoutForm({ cartItems = [], onOrderPlaced }) {
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + (Number(item.price) || 0) * (Number(item.quantity) || 0),
    0
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    
    if (!validate()) return;
    
    try {
      const order = await createOrder({
        customerName: formData.name,
        customerEmail: formData.email,
        orderItems: cartItems,
        totalAmount,
      });
      
      onOrderPlaced?.(order);
      setFormData({ name: '', email: '' });
      setErrors({});
    } catch (err) {
      setApiError(
        err?.response?.data?.message || err.message || 'Failed to place order'
      );
    }
  };

 

  return (
    <div data-testid="checkout-form-container">
      <form onSubmit={handleSubmit} data-testid="checkout-form">
        <div>
          <input
            data-testid="name-input"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            aria-label="name"
          />
          {errors.name && <div data-testid="name-error">{errors.name}</div>}
        </div>
        <div>
          <input
            data-testid="email-input"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            aria-label="email"
          />
          {errors.email && <div data-testid="email-error">{errors.email}</div>}
        </div>
        <button
          data-testid="submit-order-btn"
          type="submit"
          disabled={cartItems.length === 0}
        >
          Place Order
        </button>
        {apiError && <div data-testid="checkout-error">{apiError}</div>}
      </form>

      <div data-testid="order-summary">
        <h3>Order Summary</h3>
        {cartItems.length === 0 ? (
          <div data-testid="no-cart-items">No items in cart</div>
        ) : (
          cartItems.map((item) => (
            <div key={item.id} data-testid={`summary-item-${item.id}`}>
              {item.name} x {item.quantity} = {formatCurrency(item.price * item.quantity)}
            </div>
          ))
        )}
        <strong data-testid="order-total">Total: {formatCurrency(totalAmount)}</strong>
      </div>
    </div>
  );
}
