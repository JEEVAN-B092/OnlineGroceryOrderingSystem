import React from 'react';

import { formatCurrency } from '../utils/helpers';

export default function ShoppingCart({
  cartItems = [],
  onRemoveItem,
  onUpdateQuantity,
  onCheckout
}) {
  const handleQuantityChange = (id, value, max) => {
    let qty = parseInt(value, 10);
    if (Number.isNaN(qty)) qty = 1;
    if (max !== undefined && qty > max) qty = max;
    if (qty < 1) qty = 1;
    onUpdateQuantity && onUpdateQuantity(id, qty);
  };

  const total = cartItems.reduce(
    (sum, i) => sum + (Number(i.price) || 0) * (Number(i.quantity) || 0),
    0
  );

  if (!cartItems || cartItems.length === 0) {
    return (
      <div>
        <div data-testid="cart-empty">Your cart is empty</div>
        <button data-testid="cart-checkout-btn" disabled>Checkout</button>
      </div>
    );
  }

  return (
    <div data-testid="shopping-cart">
      {cartItems.map((item) => (
        <div key={item.id} data-testid={`cart-item-${item.id}`}>
          <span data-testid={`cart-item-name-${item.id}`}>{item.name}</span>
          <input
            data-testid={`cart-quantity-input-${item.id}`}
            type="number"
            min={1}
            max={item.stockQuantity || undefined}
            value={item.quantity}
            onChange={(e) => handleQuantityChange(item.id, e.target.value, item.stockQuantity)}
          />
          <span data-testid={`cart-item-subtotal-${item.id}`}>
            {formatCurrency((item.price || 0) * (item.quantity || 0))}
          </span>
          <button
            data-testid={`cart-remove-btn-${item.id}`}
            onClick={() => onRemoveItem && onRemoveItem(item.id)}
          >
            Remove
          </button>
        </div>
      ))}
      <div data-testid="cart-total">{formatCurrency(total)}</div>
      <button data-testid="cart-checkout-btn" onClick={() => onCheckout && onCheckout()}>
        Checkout
      </button>
    </div>
  );
}
