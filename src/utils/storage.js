const CART_STORAGE_KEY = 'northstar-store-cart';

export function loadCartState() {
  try {
    const rawCart = localStorage.getItem(CART_STORAGE_KEY);

    if (!rawCart) {
      return [];
    }

    const parsedCart = JSON.parse(rawCart);

    if (!Array.isArray(parsedCart)) {
      return [];
    }

    return parsedCart.filter(
      (item) =>
        item &&
        typeof item.quantity === 'number' &&
        item.quantity > 0 &&
        item.product &&
        typeof item.product.id === 'number',
    );
  } catch {
    return [];
  }
}

export function saveCartState(cartItems) {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
  } catch {
    // Игнорируем ошибки localStorage, чтобы не ломать UX.
  }
}
