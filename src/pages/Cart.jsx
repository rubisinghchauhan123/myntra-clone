import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShieldCheck, Trash2 } from 'lucide-react';
import { CartContext } from '../context/contexts';
import { money } from '../data/products';
import '../styles/Cart.css';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity } = useContext(CartContext);
  const navigate = useNavigate();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const delivery = subtotal === 0 || subtotal >= 799 ? 0 : 79;
  const discount = cart.reduce((sum, item) => sum + (item.originalPrice - item.price) * item.quantity, 0);
  if (!cart.length) return <section className="empty-state cart-empty"><div className="empty-illustration"><span>♡</span><i>✳</i></div><span className="eyebrow">ROOM FOR SOMETHING GOOD</span><h1>Your bag is taking a little break.</h1><p>When something catches your eye, you’ll find it here.</p><Link className="button-primary" to="/products">Explore the style edit <ArrowRight size={16}/></Link></section>;
  return <section className="cart-page"><div className="cart-heading"><span className="eyebrow">YOUR PICKS, ALL IN ONE PLACE</span><h1>Shopping bag <em>({cart.reduce((sum, item) => sum + item.quantity, 0)})</em></h1><p>Good choices. Great outfits ahead.</p></div><div className="cart-layout"><div className="cart-list"><div className="cart-assurance"><ShieldCheck size={17}/> Your bag is reserved for the next 15 minutes</div>{cart.map((item) => <article className="cart-item" key={`${item.id}-${item.selectedSize}`}><Link to={`/product/${item.id}`} className="cart-item-photo"><img src={item.image} alt={item.name}/></Link><div className="cart-item-info"><div className="cart-item-top"><div><strong>{item.brand}</strong><p>{item.name}</p></div><button className="remove-item" aria-label={`Remove ${item.name}`} onClick={() => removeFromCart(item.id, item.selectedSize)}><Trash2 size={16}/></button></div><div className="item-meta"><span>Size: <b>{item.selectedSize}</b></span><span>Colour: <b>{item.color}</b></span></div><div className="cart-item-bottom"><div className="quantity-stepper"><button aria-label="Decrease quantity" onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}><Minus size={13}/></button><span>{item.quantity}</span><button aria-label="Increase quantity" onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}><Plus size={13}/></button></div><div className="line-price"><b>{money(item.price * item.quantity)}</b>{item.originalPrice > item.price && <del>{money(item.originalPrice * item.quantity)}</del>}</div></div></div></article>)}<Link className="continue-shopping" to="/products">← &nbsp; Continue shopping</Link></div>
      <aside className="cart-summary"><span className="eyebrow">THE NUMBERS</span><h2>Price details</h2><div><span>Bag total</span><b>{money(subtotal + discount)}</b></div><div><span>Bag savings</span><b className="saving">− {money(discount)}</b></div><div><span>Delivery</span><b>{delivery === 0 ? <em>FREE</em> : money(delivery)}</b></div><hr/><div className="grand-total"><span>Total amount</span><b>{money(subtotal + delivery)}</b></div><button className="checkout-button" onClick={() => navigate('/checkout')}>Continue to checkout <ArrowRight size={16}/></button><p className="secure-note"><ShieldCheck size={15}/> Safe and secure checkout</p></aside></div></section>;
}

