import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { CartContext } from '../context/contexts';
import { WishlistContext } from '../context/contexts';
import { money } from '../data/products';

export default function ProductCard({ product, index = 0 }) {
  const { addToCart } = useContext(CartContext);
  const { toggleWishlist, isWishlisted } = useContext(WishlistContext);
  const [added, setAdded] = useState(false);
  const saved = isWishlisted(product.id);
  const handleAdd = () => { addToCart(product); setAdded(true); window.setTimeout(() => setAdded(false), 1400); };
  return <article className="product-card">
    <div className="product-visual"><Link to={`/product/${product.id}`} className="product-image-link"><img src={product.image} alt={product.name} loading={index > 7 ? 'lazy' : 'eager'}/></Link>
      {product.badge && <span className="product-badge">{product.badge}</span>}
      <button className={`wishlist-toggle ${saved ? 'saved' : ''}`} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'} onClick={() => toggleWishlist(product)}><Heart size={17} fill={saved ? 'currentColor' : 'none'}/></button>
      <div className="product-rating"><Star size={12} fill="currentColor"/> {product.rating} <span>·</span> {product.reviews.toLocaleString('en-IN')}</div>
      <button className={`quick-add ${added ? 'added' : ''}`} onClick={handleAdd}><ShoppingBag size={15}/>{added ? 'Added to bag' : 'Add to bag'}</button>
    </div>
    <Link to={`/product/${product.id}`} className="product-copy"><strong>{product.brand}</strong><span className="product-name">{product.name}</span><span className="product-price"><b>{money(product.price)}</b><del>{money(product.originalPrice)}</del><em>{Math.round((1 - product.price / product.originalPrice) * 100)}% OFF</em></span></Link>
  </article>;
}

