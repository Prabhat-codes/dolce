// A cart is an object of cake id -> quantity.
export const MAX_QUANTITY = 20;

export function setQuantity(cart, id, quantity) {
  const next = { ...cart };
  if (quantity <= 0) delete next[id];
  else next[id] = Math.min(quantity, MAX_QUANTITY);
  return next;
}

export const addToCart = (cart, id) => setQuantity(cart, id, (cart[id] ?? 0) + 1);

export function cartLines(cart, cakes) {
  return cakes
    .filter((cake) => cart[cake.id])
    .map((cake) => ({ ...cake, quantity: cart[cake.id] }));
}

export const cartCount = (cart) => Object.values(cart).reduce((sum, n) => sum + n, 0);

// Added in cents so that prices never pick up rounding errors.
export const cartTotal = (cart, cakes) =>
  cartLines(cart, cakes).reduce(
    (cents, line) => cents + Math.round(line.price * 100) * line.quantity,
    0,
  ) / 100;

export const money = (value) => `$${value.toFixed(2)}`;

/** Reads a saved cart, ignoring anything damaged or unknown. */
export function readCart(text, cakes) {
  try {
    const saved = JSON.parse(text);
    return cakes.reduce((cart, { id }) => {
      const quantity = saved?.[id];
      return Number.isInteger(quantity) ? setQuantity(cart, id, quantity) : cart;
    }, {});
  } catch {
    return {};
  }
}
