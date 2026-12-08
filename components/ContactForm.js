'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Icon from './Icons';
import { site } from '@/lib/content';

const interests = ['Branding', 'Digital Marketing', 'Brand Activation', 'Website', 'Mobile App', 'E-Commerce', 'Cloud & Email'];

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', company: '', message: '' });
  const [picked, setPicked] = useState([]);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const toggle = (i) => setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));

  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!form.name.trim()) er.name = 'Please enter your name';
    if (!/\S+@\S+\.\S+/.test(form.email)) er.email = 'Please enter a valid email';
    if (form.message.trim().length < 10) er.message = 'Tell us a little more (10+ characters)';
    setErrors(er);
    if (Object.keys(er).length) return;

    // No backend yet: open the visitor's email app with the enquiry pre-filled.
    const body = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\nCompany: ${form.company}\nInterested in: ${picked.join(', ') || '-'}\n\n${form.message}`;
    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent('New project enquiry from ' + form.name)}&body=${encodeURIComponent(body)}`;
    setSent(true);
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
            <p className="muted">Your email app should open with your enquiry ready to send. We look forward to creating something remarkable together.</p>
            <button className="btn btn-ghost btn-sm" style={{ marginTop: 24 }} onClick={() => setSent(false)}>Send another message</button>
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
            <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Send Message <Icon name="send" size={18} className="arrow" />
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
