import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import '../styles/Home.css';

const tiles = [
  { title: 'The everyday edit', category: 'Men', image: 'photo-1529139574466-a303027c1d8b', label: 'Easy layers, good days' },
  { title: 'A little more you', category: 'Women', image: 'photo-1483985988355-763728e1935b', label: 'Wear your own story' },
  { title: 'Step into something', category: 'Footwear', image: 'photo-1549298916-b41d501d3772', label: 'The finishing touch' },
];

export default function Home() {
  return <div className="home-page">
    <section className="hero-banner"><div className="hero-image"/><div className="hero-shade"/><div className="hero-content"><span className="hero-kicker"><Sparkles size={14}/> THE NEW SEASON EDIT</span><h1>Dress like<br/>you <em>mean it.</em></h1><p>Good finds for wherever the day takes you.<br/>Your next favourite is right around the corner.</p><Link to="/products" className="hero-cta">Explore the edit <ArrowUpRight size={17}/></Link><div className="hero-footnote"><span>01 / 04</span><i/> Personal style, always.</div></div><div className="hero-side-note">FIND YOUR FEELING · 2025</div></section>
    <section className="benefit-strip"><div><span className="benefit-icon">↗</span><span><b>Free delivery</b><small>On orders over ₹799</small></span></div><div><span className="benefit-icon">⌁</span><span><b>Easy returns</b><small>30 days to decide</small></span></div><div><span className="benefit-icon">◇</span><span><b>Secure checkout</b><small>Shop with confidence</small></span></div><div className="benefit-scribble">A LITTLE MORE YOU, EVERY DAY <span>✳</span></div></section>
    <section className="category-section"><div className="section-heading"><div><span className="eyebrow">A GOOD PLACE TO START</span><h2>Find your <em>kind of thing.</em></h2></div><Link className="text-link" to="/products">Shop everything <ArrowRight size={16}/></Link></div><div className="category-tiles">{tiles.map((tile, i) => <Link to={`/products?category=${tile.category}`} className={`category-tile tile-${i + 1}`} key={tile.category}><img src={`https://images.unsplash.com/${tile.image}?auto=format&fit=crop&w=1000&q=85`} alt=""/><span className="tile-shade"/><span className="tile-copy"><small>{tile.label}</small><strong>{tile.title}</strong><i>Explore <ArrowRight size={14}/></i></span><span className="tile-index">0{i + 1}</span></Link>)}</div></section>
    <section className="home-products"><div className="section-heading"><div><span className="eyebrow">THE GOOD STUFF</span><h2>Made for <em>repeat wear.</em></h2><p>Pieces you’ll reach for before the coffee’s ready.</p></div><Link className="text-link" to="/products">See all styles <ArrowRight size={16}/></Link></div><div className="home-product-grid">{products.slice(0, 4).map((product, index) => <ProductCard product={product} index={index} key={product.id}/>)}</div></section>
    <section className="home-promo"><div className="promo-copy"><span>✳ THE LITTLE THINGS</span><h2>Accessories with<br/>a point of <em>view.</em></h2><p>The small details have a way of saying the most.</p><Link to="/products?category=Accessories">Find your finishing touch <ArrowRight size={16}/></Link></div><img src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85" alt="Gold tone statement earrings"/><div className="promo-caption">DETAILS, DONE YOUR WAY &nbsp; · &nbsp; 2025</div></section>
    <section className="home-last"><div><span className="eyebrow">YOUR STYLE, YOUR RULES</span><h2>Feel good in<br/><em>what you wear.</em></h2></div><Link to="/products">Find your next favourite <ArrowUpRight size={17}/></Link></section>
  </div>;
}
