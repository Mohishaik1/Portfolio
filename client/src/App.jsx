import React, { useEffect, useState } from 'react';
import Navbar from './Components/Navbar.jsx';
import Footer from './Components/Footer.jsx';
import Home from './Pages/Home.jsx';
import Team from './Pages/Team.jsx';
import About from './Pages/About.jsx';
import Services from './Pages/Services.jsx';
import Projects from './Pages/Projects.jsx';
import Contact from './Pages/Contact.jsx';
import './Styles/Portfolio.css';

function MotionLayer() {
  const [cursor, setCursor] = useState({ x:-100, y:-100, visible:false, active:false });
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    const move = (event) => setCursor((value) => ({ ...value, x:event.clientX, y:event.clientY, visible:true }));
    const leave = () => setCursor((value) => ({ ...value, visible:false, active:false }));
    const over = (event) => setCursor((value) => ({ ...value, active:Boolean(event.target.closest('a, button, input, textarea')) }));
    window.addEventListener('pointermove', move, { passive:true });
    document.addEventListener('pointerover', over);
    document.addEventListener('pointerleave', leave);
    return () => { window.removeEventListener('pointermove',move); document.removeEventListener('pointerover',over); document.removeEventListener('pointerleave',leave); };
  }, []);
  useEffect(() => {
    const targets = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { targets.forEach((item) => item.classList.add('is-visible')); return undefined; }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold:.12, rootMargin:'0px 0px -35px 0px' });
    targets.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);
  return <div className={`custom-cursor ${cursor.visible?'cursor-visible':''} ${cursor.active?'cursor-active':''}`} style={{ transform:`translate3d(${cursor.x}px,${cursor.y}px,0) translate(-50%,-50%)` }} aria-hidden="true" />;
}
const App = () => <div className="portfolio-shell"><MotionLayer /><Navbar /><main><Home /><Team /><About /><Services /><Projects /><Contact /></main><Footer /></div>;
export default App;