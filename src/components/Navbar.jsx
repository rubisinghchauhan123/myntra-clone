import { useContext, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, UserRound, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { CartContext } from '../context/contexts';
import { WishlistContext } from '../context/contexts';
import '../styles/Navbar.css';

export default function Navbar() {
  const { cartCount } = useContext(CartContext);
  const { wishlistCount } = useContext(WishlistContext);
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const selectedCategory = new URLSearchParams(location.search).get('category');
  const submit = (event) => { event.preventDefault(); navigate(`/products${query.trim() ? `?search=${encodeURIComponent(query.trim())}` : ''}`); setMenuOpen(false); };
  const links = [
    ['MEN', '/products?category=Men', 'Men'],
    ['WOMEN', '/products?category=Women', 'Women'],
    ['KIDS', '/products?category=Kids', 'Kids'],
    ['HOME & LIVING', '/products?category=Home%20%26%20Living', 'Home & Living'],
    ['BEAUTY', '/products?category=Beauty', 'Beauty'],
    ['STUDIO', '/products', null],
  ];
  const isActive = (category) => category === null
    ? location.pathname === '/products' && !selectedCategory && !new URLSearchParams(location.search).has('search')
    : location.pathname === '/products' && selectedCategory === category;

  return <><div className="promo-bar"><span>✨</span> END OF SEASON SALE <b>UP TO 70% OFF</b><span> · </span>Styles worth staying in for.</div><header className="navbar">
    <button className="mobile-menu" aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    <Link to="/" className="logo" aria-label="Myntra home"><span className="brand-mark">m</span></Link>
    <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>{links.map(([name, to, category]) => <Link key={name} to={to} className={isActive(category) ? 'active' : undefined} onClick={() => setMenuOpen(false)}>{name}{name === 'STUDIO' && <sup>NEW</sup>}</Link>)}</nav>
    <form className="search-box" onSubmit={submit}><Search size={18}/><input aria-label="Search products" placeholder="Search for products, brands and more" value={query} onChange={e => setQuery(e.target.value)}/>{query && <button type="button" aria-label="Clear search" onClick={() => setQuery('')}>×</button>}</form>
    <div className="nav-icons"><Link to="/login" aria-label="Profile"><UserRound/><span>Profile</span></Link><Link to="/wishlist" aria-label={`Wishlist, ${wishlistCount} items`}><span className="nav-icon-wrap"><Heart/><i>{wishlistCount}</i></span><span>Wishlist</span></Link><Link to="/cart" aria-label={`Bag, ${cartCount} items`}><span className="nav-icon-wrap"><ShoppingBag/><i>{cartCount}</i></span><span>Bag</span></Link></div>
  </header></>;
}

