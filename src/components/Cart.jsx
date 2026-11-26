import { useEffect, useRef, useState } from 'react';
import { MAX_QUANTITY, cartLines, cartTotal, money } from '../lib/cart.js';

export default function Cart({ open, cart, cakes, onChange, onClear, onClose }) {
  const dialog = useRef(null);
  const [placed, setPlaced] = useState(false);
  const lines = cartLines(cart, cakes);

  useEffect(() => {
    if (open && !dialog.current.open) {
      setPlaced(false);
      dialog.current.showModal();
    }
    if (!open && dialog.current.open) dialog.current.close();
  }, [open]);

  const placeOrder = () => {
    setPlaced(true);
    onClear();
  };

  return (
    <dialog
      ref={dialog}
      className="cart"
      aria-labelledby="cart-title"
      onClose={onClose}
      onClick={(event) => event.target === dialog.current && onClose()}
    >
      <div className="cart-inner">
        <header>
          <h2 id="cart-title">Your cart</h2>
          <button type="button" className="close" onClick={onClose} aria-label="Close cart">
            ✕
          </button>
        </header>

        {placed && (
          <p role="status">
            Thank you for trying it out. This is a demo shop, so no order was sent and
            nothing will be charged.
          </p>
        )}
        {!placed && lines.length === 0 && <p>Your cart is empty.</p>}

        {lines.length > 0 && (
          <>
            <ul>
              {lines.map((line) => (
                <li key={line.id}>
                  <span className="line-name">{line.name}</span>
                  <span className="stepper">
                    <button
                      type="button"
                      aria-label={`One less ${line.name}`}
                      onClick={() => onChange(line.id, line.quantity - 1)}
                    >
                      −
                    </button>
                    <span>{line.quantity}</span>
                    <button
                      type="button"
                      aria-label={`One more ${line.name}`}
                      disabled={line.quantity >= MAX_QUANTITY}
                      onClick={() => onChange(line.id, line.quantity + 1)}
                    >
                      +
                    </button>
                  </span>
                  <span>{money(line.price * line.quantity)}</span>
                </li>
              ))}
            </ul>
            <p className="total">
              <span>Total</span>
              <span>{money(cartTotal(cart, cakes))}</span>
            </p>
            <button type="button" className="add" onClick={placeOrder}>
              Place demo order
            </button>
          </>
        )}
      </div>
    </dialog>
  );
}
