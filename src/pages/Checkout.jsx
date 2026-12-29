import { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import { CartContext } from '../context/contexts';
import { money } from '../data/products';

function saveOrder(form, cart, total) {
  return { id: `MYN-${Date.now().toString().slice(-8)}`, date: new Date().toISOString(), total, items: cart, address: `${form.get('name')}, ${form.get('address')}, ${form.get('city')} ${form.get('pin')}`, status: 'Confirmed' };
}

export default function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const total = subtotal + (subtotal > 0 && subtotal < 799 ? 79 : 0);
  if (!cart.length) return <section className="empty-state cart-empty"><div className="empty-illustration"><span>♡</span><i>✳</i></div><h1>Your bag is empty.</h1><p>Add a few things you love before checkout.</p><Link className="button-primary" to="/products">Explore styles <ArrowRight size={16}/></Link></section>;
  const placeOrder = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const order = saveOrder(form, cart, total);
    const orders = JSON.parse(localStorage.getItem('myntra-orders') || '[]');
    localStorage.setItem('myntra-orders', JSON.stringify([order, ...orders]));
    localStorage.setItem('myntra-user', JSON.stringify({ name: form.get('name'), email: form.get('email') }));
    clearCart();
    navigate('/orders?placed=1');
  };
  return <section className="checkout-page"><div className="checkout-heading"><span className="eyebrow">ALMOST YOURS</span><h1>Checkout <em>→</em></h1><p>One last detail and these are on their way.</p></div><form className="checkout-layout" onSubmit={placeOrder}><div className="checkout-form"><div className="checkout-step"><span>01</span><div><h2>Delivery address</h2><p>Where should we send the good stuff?</p></div></div><div className="checkout-fields"><label>Full name<input name="name" required autoComplete="name" placeholder="Your name"/></label><label>Email address<input type="email" name="email" required autoComplete="email" placeholder="you@example.com"/></label><label className="field-wide">Street address<input name="address" required autoComplete="street-address" placeholder="House / flat / street"/></label><label>City<input name="city" required autoComplete="address-level2" placeholder="City"/></label><label>PIN code<input name="pin" required inputMode="numeric" pattern="[0-9]{6}" maxLength={6} autoComplete="postal-code" placeholder="6 digit PIN"/></label><label>Phone number<input name="phone" required type="tel" inputMode="tel" pattern="[0-9+() -]{8,15}" autoComplete="tel" placeholder="For delivery updates"/></label></div><div className="checkout-step payment-step"><span>02</span><div><h2>Payment method</h2><p>Pay securely when your order arrives.</p></div></div><label className="payment-option"><input type="radio" name="payment" defaultChecked/><span><b>Cash on delivery</b><small>Pay by cash or UPI at your doorstep</small></span><span>₹</span></label><div className="checkout-secure"><ShieldCheck size={17}/> Your information is protected and secure.</div></div><aside className="checkout-summary"><span className="eyebrow">ORDER SUMMARY</span><h2>{cart.reduce((sum, item) => sum + item.quantity, 0)} items</h2>{cart.map((item) => <div className="checkout-item" key={`${item.id}-${item.selectedSize}`}><img src={item.image} alt=""/><span><b>{item.brand}</b><small>{item.name} · Size {item.selectedSize} · Qty {item.quantity}</small></span><b>{money(item.price * item.quantity)}</b></div>)}<div className="checkout-total"><span>Total payable</span><b>{money(total)}</b></div><button className="checkout-button" type="submit">Place order <ArrowRight size={16}/></button><p>By placing your order, you agree to our terms and privacy policy.</p><Link to="/cart"><ArrowLeft size={14}/> Back to bag</Link></aside></form></section>;
}

