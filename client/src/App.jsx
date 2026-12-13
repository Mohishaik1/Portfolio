import React, { useEffect, useRef, useState } from 'react';
import Navbar from './Components/Navbar.jsx';
import Footer from './Components/Footer.jsx';
import Home from './Pages/Home.jsx';
import Team from './Pages/Team.jsx';
import About from './Pages/About.jsx';
import Services from './Pages/Services.jsx';
import Projects from './Pages/Projects.jsx';
import Contact from './Pages/Contact.jsx';
import './Styles/Portfolio.css';
import './Styles/Motion.css';

function MotionLayer() {
  const [cursor, setCursor] = useState({ x: -100, y: -100, visible: false, active: false, clicking: false });
  const cursorRef = useRef({ x: -100, y: -100 });
  const ringRef = useRef(null);
  const frameRef = useRef(0);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return undefined;

    let ringX = -100;
    let ringY = -100;
    let targetX = -100;
    let targetY = -100;
    let clickTimer;

    const move = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      cursorRef.current = { x: targetX, y: targetY };
      setCursor((value) => ({ ...value, x: targetX, y: targetY, visible: true }));
    };
    const over = (event) => {
      const target = event.target.closest('a, button, input, textarea, [role="button"], .project-visual, .team-card');
      setCursor((value) => ({ ...value, active: Boolean(target) }));
    };
    const down = () => {
      setCursor((value) => ({ ...value, clicking: true }));
      window.clearTimeout(clickTimer);
      clickTimer = window.setTimeout(() => setCursor((value) => ({ ...value, clicking: false })), 240);
    };
    const leave = () => setCursor((value) => ({ ...value, visible: false, active: false }));

    const animateRing = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${ringX}px,${ringY}px,0) translate(-50%,-50%)`;
      frameRef.current = window.requestAnimationFrame(animateRing);
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over);
    window.addEventListener('pointerdown', down);
    document.addEventListener('pointerleave', leave);
    frameRef.current = window.requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      window.removeEventListener('pointerdown', down);
      document.removeEventListener('pointerleave', leave);
      window.cancelAnimationFrame(frameRef.current);
      window.clearTimeout(clickTimer);
    };
  }, []);

  useEffect(() => {
    let frame = 0;
    const updateDepth = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const viewport = window.innerHeight || 1;
        document.querySelectorAll('.section-wrap').forEach((section) => {
          const rect = section.getBoundingClientRect();
          const progress = (rect.top + rect.height * 0.5 - viewport * 0.5) / viewport;
          section.style.setProperty('--section-depth', `${Math.max(-18, Math.min(18, progress * -9))}px`);
        });
        document.querySelectorAll('.hero-grain, .hero-art').forEach((layer) => {
          const rect = layer.getBoundingClientRect();
          const offset = Math.max(-45, Math.min(45, (rect.top + rect.height * 0.5 - viewport * 0.5) * -0.055));
          layer.style.setProperty('--parallax-y', `${offset}px`);
        });
        frame = 0;
      });
    };
    window.addEventListener('scroll', updateDepth, { passive: true });
    window.addEventListener('resize', updateDepth);
    updateDepth();
    return () => {
      window.removeEventListener('scroll', updateDepth);
      window.removeEventListener('resize', updateDepth);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <div className={`custom-cursor ${cursor.visible ? 'cursor-visible' : ''} ${cursor.active ? 'cursor-active' : ''} ${cursor.clicking ? 'cursor-clicking' : ''}`} style={{ transform: `translate3d(${cursor.x}px,${cursor.y}px,0) translate(-50%,-50%)` }} aria-hidden="true" />
      <div ref={ringRef} className={`cursor-ring ${cursor.visible ? 'cursor-visible' : ''} ${cursor.active ? 'cursor-active' : ''} ${cursor.clicking ? 'cursor-clicking' : ''}`} aria-hidden="true" />
      <div className={`cursor-crosshair ${cursor.visible ? 'cursor-visible' : ''}`} style={{ transform: `translate3d(${cursor.x}px,${cursor.y}px,0) translate(-50%,-50%)` }} aria-hidden="true" />
    </>
  );
}

const App = () => <div className="portfolio-shell"><MotionLayer /><Navbar /><main><Home /><Team /><About /><Services /><Projects /><Contact /></main><Footer /></div>;
export default App;
