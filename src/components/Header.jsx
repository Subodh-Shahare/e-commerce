import { useCart } from '../context/CartContext';

export default function Header({ onCartOpen, onSearch }) {
  const { count } = useCart();
  return (
    <header className="header">
      <a className="brand" href="#" aria-label="Northstar home"><span className="brand-mark">N</span> northstar<span className="brand-dot">.</span></a>
      <nav className="nav"><a href="#shop">Shop</a><a href="#story">Our story</a><a href="#footer">Contact</a></nav>
      <div className="header-actions">
        <label className="search-box"><span>⌕</span><input aria-label="Search products" placeholder="Search products..." onChange={e => onSearch(e.target.value)} /></label>
        <button className="cart-button" onClick={onCartOpen} aria-label={`Open cart, ${count} items`}>Bag <span className="cart-count">{count}</span></button>
      </div>
    </header>
  );
}