import { useState } from 'react';
import { useCart } from '../context/CartContext';

const money = value => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

export default function CheckoutModal({ open, onClose }) {
  const { items, subtotal, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);
  if (!open) return null;
  const submit = e => { e.preventDefault(); setPlaced(true); clearCart(); };
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <section className="checkout-modal">
      <button className="icon-button modal-close" onClick={onClose} aria-label="Close checkout">✕</button>
      {placed ? <div className="success-state"><div className="success-icon">✓</div><span className="eyebrow">ORDER CONFIRMED</span><h2>Thank you for shopping.</h2><p>Your demo order has been placed successfully. No payment was collected.</p><button className="primary-button" onClick={() => { setPlaced(false); onClose(); }}>Back to store</button></div> :
      <><span className="eyebrow">ALMOST YOURS</span><h2>Checkout</h2><p className="checkout-note">This is a simulated checkout for the project demo.</p><form onSubmit={submit} className="checkout-form">
        <label>Full name<input required placeholder="Your name" /></label><label>Email address<input required type="email" placeholder="you@example.com" /></label><label>Delivery address<textarea required rows="3" placeholder="Street, city, PIN code" /></label>
        <div className="checkout-total"><span>Order total</span><strong>{money(subtotal + (subtotal >= 3000 || subtotal === 0 ? 0 : 99))}</strong></div>
        <button className="primary-button full-button" disabled={!items.length}>Place demo order <span>→</span></button>
      </form></>}
    </section>
  </div>;
}