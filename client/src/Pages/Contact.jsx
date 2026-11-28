import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const [formData, setFormData] = useState({ name:'', email:'', message:'' });
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
    if (submitStatus) setSubmitStatus(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    setSubmitStatus(null);
    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID';
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY';
      await emailjs.send(serviceId, templateId, {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        to_name: 'Mohiddin Sharieff',
      }, publicKey);
      setSubmitStatus('success');
      setFormData({ name:'', email:'', message:'' });
    } catch (error) {
      console.error('EmailJS Error:', error);
      setSubmitStatus('error');
    } finally {
      setIsLoading(false);
    }
  };

  return <section id="contact" className="section-wrap contact-section"><div className="section-inner">
    <div className="section-eyebrow reveal"><span>04 / YOUR TURN</span><i /></div>
    <div className="contact-layout">
      <div className="reveal"><p className="contact-overline">HAVE A GOOD ONE IN MIND?</p>
        <h2 className="contact-title">Let’s make<br /><span>it matter.</span></h2>
        <p className="contact-copy">Have a project, a challenge or an interesting idea? Tell me a little about it. I’d love to hear what you’re working on.</p>
        <a className="contact-email" href="mailto:fuigitiveknight@gmail.com">fuigitiveknight@gmail.com <span>↗</span></a>
        <div className="contact-socials"><a href="https://github.com/Mohishaik1" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LINKEDIN ↗</a></div>
      </div>
      <form className="contact-form reveal" onSubmit={handleSubmit}>
        <label htmlFor="name">YOUR NAME</label><input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="How should I call you?" required />
        <label htmlFor="email">EMAIL ADDRESS</label><input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" required />
        <label htmlFor="message">A LITTLE ABOUT THE PROJECT</label><textarea id="message" name="message" rows="4" value={formData.message} onChange={handleChange} placeholder="What are you looking to make happen?" required />
        {submitStatus === 'success' && <p className="form-status success">Thanks for reaching out. I’ll get back to you soon.</p>}
        {submitStatus === 'error' && <p className="form-status error">Something went wrong. Please email me directly instead.</p>}
        <button className="form-submit" type="submit" disabled={isLoading}>{isLoading ? 'SENDING…' : 'SEND YOUR MESSAGE'} <span>↗</span></button>
      </form>
    </div>
  </div></section>;
};
export default Contact;
