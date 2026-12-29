import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, UserRound } from 'lucide-react';
import '../styles/Auth.css';

export default function Login() {
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const submit = (event) => { event.preventDefault(); const form = new FormData(event.currentTarget); const user = JSON.parse(localStorage.getItem('myntra-user') || '{}'); const email = form.get('email'); if (user.email && user.email !== email) { setError('We couldn’t find that email. Create an account to get started.'); return; } localStorage.setItem('myntra-user', JSON.stringify({ ...user, email })); navigate('/orders'); };
  return <section className="auth-page"><div className="auth-image"><span>STYLE IS<br/><em>PERSONAL.</em></span><small>FIND A LITTLE MORE YOU.</small></div><div className="auth-panel"><span className="auth-icon"><UserRound/></span><span className="eyebrow">GOOD TO SEE YOU</span><h1>Welcome <em>back.</em></h1><p>Sign in to keep your style story going.</p><form onSubmit={submit}><label>Email address<input required type="email" name="email" autoComplete="email" placeholder="you@example.com"/></label><label>Password<input required minLength="4" type="password" name="password" autoComplete="current-password" placeholder="Your password"/></label>{error && <div className="auth-error">{error} <Link to="/signup">Sign up</Link></div>}<button className="auth-submit">Sign in <ArrowRight size={16}/></button></form><p className="auth-switch">New around here? <Link to="/signup">Create an account</Link></p><Link className="auth-guest" to="/products">Continue exploring without signing in →</Link></div></section>;
}
