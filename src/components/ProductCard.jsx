import { useCart } from '../context/CartContext';

const money = value => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);

export default function ProductCard({ product, onDetails }) {
  const { addToCart } = useCart();
  return (
    <article className="product-card">
      <button className="product-image-button" onClick={() => onDetails(product)} aria-label={`View ${product.name} details`}>
        <img className="product-image" src={product.image} alt={product.name} loading="lazy" />
        {product.tag && <span className="product-tag">{product.tag}</span>}
      </button>
      <div className="product-meta"><span>{product.category}</span><span>★ {product.rating}</span></div>
      <button className="product-name" onClick={() => onDetails(product)}>{product.name}</button>
      <div className="product-bottom"><div><strong>{money(product.price)}</strong>{product.oldPrice && <del>{money(product.oldPrice)}</del>}</div><button className="add-button" onClick={() => addToCart(product)} aria-label={`Add ${product.name} to bag`}>＋</button></div>
    </article>
  );
}