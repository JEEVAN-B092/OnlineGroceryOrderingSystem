// src/utils/helpers.js
export const formatCurrency = (price) => {
  if (typeof price !== 'number') price = Number(price) || 0;
  return `$${price.toFixed(2)}`;
};

export const calculateTotal = (items) => {
  if (!Array.isArray(items)) return 0;
  return items.reduce(
    (total, item) =>
      total + (Number(item.price) || 0) * (Number(item.quantity) || 0),
    0
  );
};
