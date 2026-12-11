'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from './Icons';

const interests = ['Branding', 'Digital Marketing', 'Brand Activation', 'Website', 'Mobile App', 'E-Commerce', 'Cloud & Email'];

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', message: '' });
  const [picked, setPicked] = useState([]);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const toggle = (i) => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!form.name.trim()) er.name = 'Please enter your name';
    if (!/\S+@\S+\.\S+/.test(form.email)) er.email = 'Please enter a valid email';
    if (form.message.trim().length < 10) er.message = 'Tell us a little more (10+ characters)';
    setErrors(er);
    setServerError('');
    if (Object.keys(er).length) return;

    setSending(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, interests: picked, website: honeypot }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setSent(true);
      } else if (data.errors) {
        setErrors(data.errors);
      } else {
        setServerError(data.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setServerError('Network error. Please check your connection and try again.');
    } finally {
      setSending(false);
    }
  };

  const Field = ({ k, label, type = 'text', area, ...rest }) => (
    <div className={`field ${errors[k] ? 'invalid' : ''}`}>
      <label htmlFor={k}>{label}</label>
      {area ? <textarea id={k} value={form[k]} onChange={set(k)} {...rest} /> : <input id={k} type={type} value={form[k]} onChange={set(k)} {...rest} />}
      {errors[k] && <span className="err">{errors[k]}</span>}
    </div>
  );

  return (
    <div className="form">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div key="ok" className="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
            <motion.div className="ic" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.1 }}>
              <Icon name="check" size={34} />
            </motion.div>
            <h3 style={{ fontSize: 28, marginBottom: 10 }}>Thank you, {form.name.split(' ')[0]}!</h3>
            <p className="muted">Your message has been sent. Our team will get back to you shortly. We look forward to creating something remarkable together.</p>
            <button className="btn btn-ghost btn-sm" style={{ marginTop: 24 }} onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', company: '', message: '' }); setPicked([]); }}>Send another message</button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <h3 style={{ fontSize: 26, marginBottom: 6 }}>Tell us about your project</h3>
            <p className="muted" style={{ marginBottom: 26 }}>Every successful project begins with a conversation.</p>
            <div className="form-row">
              {Field({ k: 'name', label: 'Full name *', placeholder: 'Your name', autoComplete: 'name' })}
              {Field({ k: 'email', label: 'Email *', type: 'email', placeholder: 'you@company.com', autoComplete: 'email' })}
            </div>
            <div className="form-row">
              {Field({ k: 'phone', label: 'Phone', type: 'tel', placeholder: 'Phone number', autoComplete: 'tel' })}
              {Field({ k: 'company', label: 'Company', placeholder: 'Company name', autoComplete: 'organization' })}
            </div>
            <div className="field">
              <label>I'm interested in</label>
              <div className="interest">
                {interests.map((i) => (
                  <button type="button" key={i} className={picked.includes(i) ? 'on' : ''} aria-pressed={picked.includes(i)} onClick={() => toggle(i)}>
                    {i}
                  </button>
                ))}
              </div>
            </div>
            {Field({ k: 'message', label: 'Project details *', area: true, placeholder: 'Tell us about your goals, timeline and budget…' })}
            <input type="text" name="website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }} />
            {serverError && <p className="err" role="alert" style={{ color: '#fca5a5', marginBottom: 14 }}>{serverError}</p>}
            <button type="submit" className="btn btn-primary" disabled={sending} style={{ width: '100%', justifyContent: 'center', opacity: sending ? 0.7 : 1 }}>
              {sending ? 'Sending…' : <>Send Message <Icon name="send" size={18} className="arrow" /></>}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
