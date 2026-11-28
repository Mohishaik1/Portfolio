import React, { useEffect, useState } from 'react';
import Navbar from './Components/Navbar.jsx';
import Footer from './Components/Footer.jsx';
import Home from './Pages/Home.jsx';
import About from './Pages/About.jsx';
import Services from './Pages/Services.jsx';
import Projects from './Pages/Projects.jsx';
import Contact from './Pages/Contact.jsx';
import './Styles/Portfolio.css';

function MotionLayer() {
  const [cursor, setCursor] = useState({ x: -100, y: -100, visible: false });
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    const move = (event) => setCursor({ x: event.clientX, y: event.clientY, visible: true });
    const leave = () => setCursor((value) => ({ ...value, visible: false }));
    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', leave);
    return () => { window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave); };
  }, []);
  useEffect(() => {
    const targets = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { targets.forEach((item) => item.classList.add('is-visible')); return undefined; }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    targets.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
  return <div className={`custom-cursor ${cursor.visible ? 'cursor-visible' : ''}`} style={{ transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)` }} aria-hidden="true" />;
}
const App = () => <div className="portfolio-shell"><MotionLayer /><Navbar /><main><Home /><About /><Services /><Projects /><Contact /></main><Footer /></div>;
export default App;