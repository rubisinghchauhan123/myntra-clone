import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { WishlistContext } from '../context/contexts';
import ProductCard from '../components/ProductCard';
import '../styles/Wishlist.css';

export default function Wishlist() {
  const { wishlist } = useContext(WishlistContext);
  return <section className="wishlist-page"><div className="wishlist-heading"><span className="eyebrow">THE THINGS YOU LOVE</span><h1>Your wishlist <em>({wishlist.length})</em></h1><p>A little collection of things that feel like you.</p></div>{wishlist.length ? <div className="wishlist-grid">{wishlist.map((product, index) => <ProductCard key={product.id} product={product} index={index}/>)}</div> : <div className="empty-state wishlist-empty"><div className="empty-illustration"><Heart/><i>✳</i></div><h2>Keep the good ones close.</h2><p>Tap the heart on anything you love and it’ll be saved here.</p><Link className="button-primary" to="/products">Find something lovely <ArrowRight size={16}/></Link></div>}</section>;
}

