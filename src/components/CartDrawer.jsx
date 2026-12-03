import { useCart } from '../context/CartContext';

const money = value => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

export default function CartDrawer({ open, onClose, onCheckout }) {
  const { items, updateQuantity, removeFromCart, subtotal } = useCart();
  if (!open) return null;
  const shipping = subtotal >= 3000 || subtotal === 0 ? 0 : 99;
  return (
    <div className="drawer-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
      <aside className="cart-drawer" aria-label="Shopping bag">
        <div className="drawer-head"><div><span className="eyebrow">YOUR SELECTION</span><h2>Your bag</h2></div><button className="icon-button" onClick={onClose} aria-label="Close bag">✕</button></div>
        {items.length === 0 ? <div className="empty-cart"><div className="empty-icon">◇</div><h3>Your bag is waiting</h3><p>Add something lovely from the collection.</p><button className="primary-button" onClick={onClose}>Continue shopping</button></div> :
          <>
            <div className="cart-items">{items.map(item => <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="cart-item-info"><strong>{item.name}</strong><span>{money(item.price)}</span><div className="quantity"><button onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Decrease quantity">−</button><span>{item.quantity}</span><button onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity">＋</button></div></div>
              <button className="remove-button" onClick={() => removeFromCart(item.id)}>Remove</button>
            </div>)}</div>
            <div className="cart-summary"><div><span>Subtotal</span><strong>{money(subtotal)}</strong></div><div><span>Shipping</span><strong>{shipping === 0 ? 'Free' : money(shipping)}</strong></div><p>Shipping is free on orders above ₹3,000.</p><div className="total-line"><span>Total</span><strong>{money(subtotal + shipping)}</strong></div><button className="primary-button full-button" onClick={onCheckout}>Continue to checkout <span>→</span></button><small>Secure checkout · Demo store</small></div>
          </>
        }
      </aside>
    </div>
  );
}