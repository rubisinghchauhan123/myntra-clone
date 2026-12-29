import { useContext, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Check, Heart, ShieldCheck, Truck } from 'lucide-react';
import { CartContext } from '../context/contexts';
import { WishlistContext } from '../context/contexts';
import { getProduct, money, products } from '../data/products';
import ProductCard from '../components/ProductCard';
import '../styles/ProductDetails.css';

export default function ProductDetails() {
  const { id } = useParams();
  const product = getProduct(id);
  const { addToCart } = useContext(CartContext);
  const { toggleWishlist, isWishlisted } = useContext(WishlistContext);
  const navigate = useNavigate();
  const [selectedSize, setSelectedSize] = useState('');
  const [added, setAdded] = useState(false);
  if (!product) return <div className="not-found"><span>✳</span><h1>We can’t find that piece.</h1><Link to="/products">Back to the style edit</Link></div>;
  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 4);
  const handleAdd = () => { if (!selectedSize) return; addToCart(product, selectedSize); setAdded(true); window.setTimeout(() => setAdded(false), 1500); };
  const saved = isWishlisted(product.id);

  return <div className="detail-page"><div className="detail-breadcrumb"><Link to="/">Home</Link><span>/</span><Link to={`/products?category=${product.category}`}>{product.category}</Link><span>/</span><span>{product.name}</span></div><section className="detail-layout"><div className="detail-gallery"><div className="detail-main-image"><img src={product.image} alt={product.name}/><span className="detail-badge">{product.badge}</span></div><div className="detail-secondary"><img src={product.image} alt={`${product.name}, alternate view`}/><div className="detail-note"><span>✳</span><p>GOOD FIT.<br/>GREAT FEEL.</p></div></div></div><div className="detail-info"><div className="detail-brand">{product.brand}</div><h1>{product.name}</h1><div className="detail-rating"><b>★ {product.rating}</b><span>{product.reviews.toLocaleString('en-IN')} ratings</span></div><div className="detail-price"><strong>{money(product.price)}</strong><del>{money(product.originalPrice)}</del><span>({Math.round((1 - product.price / product.originalPrice) * 100)}% OFF)</span></div><small className="tax-note">Inclusive of all taxes</small><hr/><div className="size-heading"><h2>Select size</h2><button onClick={() => document.getElementById('size-guide').scrollIntoView({behavior:'smooth'})}>Size guide ↗</button></div><div className="size-options">{product.sizes.map((size) => <button key={size} className={selectedSize === size ? 'selected' : ''} onClick={() => setSelectedSize(size)}>{size}</button>)}</div>{!selectedSize && <p className="size-hint">Please select a size to continue</p>}<div className="detail-actions"><button className="add-bag-button" disabled={!selectedSize} onClick={handleAdd}>{added ? <><Check size={18}/> ADDED TO BAG</> : <>ADD TO BAG <span>→</span></>}</button><button className={`detail-wishlist ${saved ? 'saved' : ''}`} onClick={() => toggleWishlist(product)}><Heart size={17} fill={saved ? 'currentColor' : 'none'}/>{saved ? 'SAVED' : 'WISHLIST'}</button></div><div className="delivery-check"><h3>Check delivery & services</h3><div><input aria-label="Enter PIN code" placeholder="Enter PIN code" inputMode="numeric" maxLength={6}/><button onClick={(event) => { const field = event.currentTarget.previousElementSibling; field.focus(); field.classList.add('checked'); }}>Check</button></div><p>Enter PIN code to check delivery date and availability.</p></div><div className="product-perks"><p><Truck size={18}/> Fast delivery, right to your door</p><p><ShieldCheck size={18}/> Easy 30-day returns & exchanges</p></div><div className="product-description"><h3>Why you’ll love it</h3><p>{product.description}</p><p>Colour: <b>{product.color}</b></p><p>Category: <b>{product.type}</b></p></div><div className="size-guide" id="size-guide"><h3>A note on fit</h3><p>Designed for comfort. If you’re between sizes, we recommend choosing the larger one.</p></div></div></section>{related.length > 0 && <section className="related-products"><div className="section-heading"><div><span className="eyebrow">MORE TO LOVE</span><h2>Goes well <em>with.</em></h2></div><button onClick={() => navigate(`/products?category=${product.category}`)}>Explore more →</button></div><div className="related-grid">{related.map((item, index) => <ProductCard key={item.id} product={item} index={index}/>)}</div></section>}</div>;
}

