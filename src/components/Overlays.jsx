import { useState } from 'react';
import { FLAVOURS } from '../data/flavours';

const FREE_SHIPPING_MIN = 25;

export function CartDrawer({ open, items, onClose, onUpdateItemQty, onClearCart }) {
  const [checkedOut, setCheckedOut] = useState(false);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_MIN) * 100);
  const remaining = Math.max(0, FREE_SHIPPING_MIN - subtotal);

  const handleCheckout = () => {
    setCheckedOut(true);
    setTimeout(() => {
      onClearCart();
    }, 400);
  };

  return (
    <div className="overlay-backdrop" role="presentation" onClick={onClose}>
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Your Chillix Bag"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-head">
          <h3>Your Chillix Bag</h3>
          <button type="button" className="icon-close" onClick={onClose} aria-label="Close cart">
            ×
          </button>
        </div>

        <div className="shipping-meter">
          <p>
            {remaining === 0
              ? 'Free 2-Hour Dry-Ice Delivery unlocked!'
              : `Add $${remaining.toFixed(2)} more for free Dry-Ice Delivery`}
          </p>
          <div className="shipping-bar">
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="drawer-body">
          {checkedOut ? (
            <div className="drawer-empty">
              <p className="drawer-confirm-title">Order scheduled for cold dispatch ✓</p>
              <p>Your Chillix sticks are packed in dry ice and queued for delivery.</p>
              <button
                type="button"
                className="btn-primary-dark"
                onClick={() => {
                  setCheckedOut(false);
                  onClose();
                }}
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="drawer-empty">
              <p>Your freezer bag is currently empty.</p>
              <button type="button" className="btn-primary-dark" onClick={onClose}>
                Browse Flavours
              </button>
            </div>
          ) : (
            <ul className="cart-list">
              {items.map((item) => (
                <li key={item.key} className="cart-row">
                  <div className="cart-thumb" style={{ backgroundColor: item.backdrop }}>
                    <img src={item.img} alt={item.name} />
                  </div>
                  <div className="cart-meta">
                    <strong>{item.name}</strong>
                    {item.subtitle && <small>{item.subtitle}</small>}
                    <span>${(item.price * item.qty).toFixed(2)}</span>
                  </div>
                  <div className="qty-stepper compact">
                    <button
                      type="button"
                      onClick={() => onUpdateItemQty(item.key, -1)}
                      aria-label={`Remove one ${item.name}`}
                    >
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateItemQty(item.key, 1)}
                      aria-label={`Add one ${item.name}`}
                    >
                      +
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && !checkedOut && (
          <div className="drawer-foot">
            <div className="drawer-subtotal">
              <span>Subtotal</span>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>
            <button type="button" className="btn-primary-dark btn-full" onClick={handleCheckout}>
              Checkout · ${subtotal.toFixed(2)}
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

export function RegisterModal({ open, onClose }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [fav, setFav] = useState(FLAVOURS[0].id);
  const [done, setDone] = useState(false);

  if (!open) return null;

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@')) return;
    setDone(true);
  };

  return (
    <div className="overlay-backdrop center" role="presentation" onClick={onClose}>
      <div
        className="register-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Join Chillix Club"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="drawer-head">
          <h3>Join the Chillix Club</h3>
          <button type="button" className="icon-close" onClick={onClose} aria-label="Close modal">
            ×
          </button>
        </div>

        {done ? (
          <div className="modal-success">
            <p className="drawer-confirm-title">Welcome, {name}!</p>
            <p>
              Your 10% welcome reward <strong>CHILL10</strong> is active, and you’ll get early
              access to seasonal stick drops.
            </p>
            <button
              type="button"
              className="btn-primary-dark btn-full"
              onClick={() => {
                setDone(false);
                setName('');
                setEmail('');
                onClose();
              }}
            >
              Back to Chillix
            </button>
          </div>
        ) : (
          <form className="modal-form" onSubmit={submit}>
            <p className="section-lead">
              Get 10% off your first 6-pack and early alerts on small-batch seasonal drops.
            </p>

            <label>
              <span>First Name</span>
              <input
                type="text"
                required
                placeholder="Alex"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>

            <label>
              <span>Email Address</span>
              <input
                type="email"
                required
                placeholder="alex@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <label>
              <span>Favourite Stick</span>
              <select value={fav} onChange={(e) => setFav(e.target.value)}>
                {FLAVOURS.map((fl) => (
                  <option key={fl.id} value={fl.id}>
                    {fl.name}
                  </option>
                ))}
              </select>
            </label>

            <button type="submit" className="btn-primary-dark btn-full">
              Create Chillix Account
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
