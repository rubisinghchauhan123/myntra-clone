import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import '../styles/Auth.css';

export default function Signup() {
  const navigate = useNavigate();
  const submit = (event) => { event.preventDefault(); const form = new FormData(event.currentTarget); localStorage.setItem('myntra-user', JSON.stringify({ name: form.get('name'), email: form.get('email') })); navigate('/products'); };
  return <section className="auth-page"><div className="auth-image"><span>MAKE ROOM<br/>FOR <em>YOU.</em></span><small>YOUR STYLE, YOUR RULES.</small></div><div className="auth-panel"><span className="auth-icon"><Sparkles/></span><span className="eyebrow">A GOOD THING STARTS HERE</span><h1>Join the <em>good stuff.</em></h1><p>Save your favourites and keep all your finds close.</p><form onSubmit={submit}><label>Your name<input required name="name" autoComplete="name" placeholder="What should we call you?"/></label><label>Email address<input required type="email" name="email" autoComplete="email" placeholder="you@example.com"/></label><label>Create a password<input required minLength="6" type="password" name="password" autoComplete="new-password" placeholder="At least 6 characters"/></label><button className="auth-submit">Create account <ArrowRight size={16}/></button></form><p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p><Link className="auth-guest" to="/products">Continue exploring without signing in →</Link></div></section>;
}
