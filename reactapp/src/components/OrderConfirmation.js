import React from 'react';
import { formatCurrency } from '../utils/helpers';

export default function OrderConfirmation({ order }) {
  if (!order) return null;
  return (
    <div data-testid="order-confirmation">
      <h2>Order Confirmed</h2>
      <p data-testid="confirmation-id">Order ID: {order.id}</p>
      <p data-testid="confirmation-name">Name: {order.customerName}</p>
      <p data-testid="confirmation-email">Email: {order.customerEmail}</p>
      <p data-testid="confirmation-total">Total: {formatCurrency(order.totalAmount)}</p>
    </div>
  );
}
