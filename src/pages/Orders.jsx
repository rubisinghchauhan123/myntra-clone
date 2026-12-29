import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, PackageCheck } from 'lucide-react';
import { money } from '../data/products';

const readOrders = () => { try { return JSON.parse(localStorage.getItem('myntra-orders') || '[]'); } catch { return []; } };

export default function Orders() {
  const [orders] = useState(readOrders);
  const [params] = useSearchParams();
  return <section className="orders-page"><span className="eyebrow">THE GOOD STUFF IS ON ITS WAY</span><h1>{params.get('placed') ? 'Order confirmed.' : 'Your orders.'}</h1><p>Here’s what’s happening with your finds.</p>{params.get('placed') && <div className="order-success"><PackageCheck/><div><b>Thanks for your order!</b><span>We’ve got it from here. Your order details are below.</span></div></div>}{orders.length ? <div className="orders-list">{orders.map((order) => <article className="order-card" key={order.id}><header><span><small>ORDER PLACED</small><b>{new Date(order.date).toLocaleDateString('en-IN', {day:'numeric',month:'short',year:'numeric'})}</b></span><span><small>ORDER NUMBER</small><b>{order.id}</b></span><span><small>TOTAL</small><b>{money(order.total)}</b></span><strong className="order-status">{order.status}</strong></header><div className="order-products">{order.items.map((item) => <div className="order-product" key={`${order.id}-${item.id}-${item.selectedSize}`}><img src={item.image} alt=""/><span><b>{item.brand}</b><small>{item.name} · Size {item.selectedSize} · Qty {item.quantity}</small></span><b>{money(item.price * item.quantity)}</b></div>)}</div><p className="order-address">Delivering to: {order.address}</p></article>)}</div> : <div className="empty-state orders-empty"><div className="empty-illustration"><PackageCheck/><i>✳</i></div><h2>No orders just yet.</h2><p>Your next good find is waiting to be discovered.</p><Link className="button-primary" to="/products">Explore styles <ArrowRight size={16}/></Link></div>}</section>;
}
