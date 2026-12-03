import { useMemo, useState } from 'react';
import { products } from './data/products';
import { CartProvider, useCart } from './context/CartContext';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';

const categories = ['All', 'Accessories', 'Electronics', 'Home', 'Fashion'];

function Store() {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('featured');
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const { addToCart } = useCart();

  const visibleProducts = useMemo(() => {
    let list = products.filter(p => (category === 'All' || p.category === category) && `${p.name} ${p.category} ${p.color}`.toLowerCase().includes(search.toLowerCase()));
    if (sort === 'low') list = [...list].sort((a,b) => a.price - b.price);
    if (sort === 'high') list = [...list].sort((a,b) => b.price - a.price);
    if (sort === 'rating') list = [...list].sort((a,b) => b.rating - a.rating);
    return list;
  }, [category, search, sort]);

  return <div className="site-shell">
    <div className="announcement">A LITTLE SOMETHING EXTRA — FREE SHIPPING ON ORDERS OVER ₹3,000</div>
    <Header onCartOpen={() => setCartOpen(true)} onSearch={setSearch} />
    <main>
      <section className="hero">
        <div className="hero-copy"><span className="eyebrow">THE EVERYDAY EDIT · 2026</span><h1>Good things.<br/><em>Better living.</em></h1><p>Thoughtfully selected essentials for the spaces you live in and the life you love.</p><a className="hero-link" href="#shop">Explore the collection <span>↘</span></a></div>
        <div className="hero-art"><img src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=1400&q=90" alt="Minimal warm-toned lifestyle interior" /><div className="hero-stamp">MADE FOR<br/>EVERY DAY <span>✳</span></div></div>
        <div className="hero-index">01 / 04</div>
      </section>
      <section className="benefits"><div><span>✳</span><p>Curated with care</p></div><div><span>↗</span><p>Made for everyday</p></div><div><span>♡</span><p>Easy, secure shopping</p></div></section>
      <section className="shop-section" id="shop">
        <div className="section-heading"><div><span className="eyebrow">FIND YOUR NEXT FAVOURITE</span><h2>The collection<span className="green-dot">.</span></h2></div><p>Useful things, beautiful details.<br/>A considered collection for you.</p></div>
        <div className="shop-toolbar"><div className="category-tabs">{categories.map(c => <button key={c} className={category === c ? 'category-tab active' : 'category-tab'} onClick={() => setCategory(c)}>{c}</button>)}</div><label className="sort-label">Sort by <select value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option></select></label></div>
        <div className="product-grid">{visibleProducts.map(product => <ProductCard key={product.id} product={product} onDetails={setSelected} />)}</div>
        {visibleProducts.length === 0 && <div className="no-results"><h3>No products found</h3><p>Try another search or category.</p><button className="text-button" onClick={() => {setSearch('');setCategory('All');}}>Clear filters</button></div>}
      </section>
      <section className="story-section" id="story"><div className="story-image"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=85" alt="Calm and considered home interior" /></div><div className="story-copy"><span className="eyebrow">A MORE CONSIDERED WAY TO SHOP</span><h2>Less, but<br/><em>meaningful.</em></h2><p>Northstar is a concept store built around the pieces that make everyday moments feel a little more special. Simple design, thoughtful details, and things made to be used.</p><a href="#shop" className="hero-link">Shop the edit <span>↗</span></a></div></section>
      <section className="newsletter"><span className="eyebrow">NOTES FROM NORTHSTAR</span><h2>Good things in your inbox.</h2><p>New arrivals, thoughtful finds, and occasional little treats.</p><form onSubmit={e => {e.preventDefault(); e.currentTarget.reset(); alert('Thanks for subscribing! (Demo)');}}><input type="email" required placeholder="Your email address" aria-label="Email address"/><button type="submit">Sign me up ↗</button></form></section>
    </main>
    <footer id="footer"><a className="brand" href="#"><span className="brand-mark">N</span> northstar<span className="brand-dot">.</span></a><p>Thoughtful essentials for everyday living.</p><span>© 2026 Northstar. Demo e-commerce project.</span></footer>

    <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} onCheckout={() => {setCartOpen(false);setCheckoutOpen(true);}} />
    <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    {selected && <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && setSelected(null)}><section className="detail-modal"><button className="icon-button modal-close" onClick={() => setSelected(null)}>✕</button><img src={selected.image} alt={selected.name}/><div className="detail-copy"><span className="eyebrow">{selected.category} · ★ {selected.rating}</span><h2>{selected.name}</h2><p>A thoughtfully selected everyday essential. Designed to look good, feel good, and fit right into your routine.</p><strong>₹{selected.price.toLocaleString('en-IN')}</strong><button className="primary-button full-button" onClick={() => {addToCart(selected);setSelected(null);setCartOpen(true);}}>Add to bag <span>＋</span></button></div></section></div>}
  </div>;
}

export default function App() {
  return <CartProvider><Store /></CartProvider>;
}