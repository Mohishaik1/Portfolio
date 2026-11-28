import React, { useEffect } from 'react';
import '../Styles/Home.css';

const ArrowUpRight = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M5 15 15 5M6 5h9v9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Home = () => {
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.16 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const art = document.querySelector('.hero-art');
    if (!art || !window.matchMedia('(pointer: fine)').matches) return undefined;
    const move = (event) => {
      const rect = art.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      art.style.setProperty('--tilt-x', `${-y * 5}deg`);
      art.style.setProperty('--tilt-y', `${x * 7}deg`);
    };
    const reset = () => { art.style.setProperty('--tilt-x', '0deg'); art.style.setProperty('--tilt-y', '0deg'); };
    art.addEventListener('pointermove', move);
    art.addEventListener('pointerleave', reset);
    return () => { art.removeEventListener('pointermove', move); art.removeEventListener('pointerleave', reset); };
  }, []);

  return (
    <section className="home-hero" id="home">
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-wrap">
        <div className="hero-copy">
          <div className="hero-kicker">
            <span className="status-dot" />
            <span>INDEPENDENT DIGITAL MARKETER</span>
            <span className="kicker-line" />
            <span className="kicker-location">HYDERABAD, IN</span>
          </div>

          <h1 className="hero-title">
            I make digital<br />
            <span className="title-outline">work</span> <span className="title-accent">work</span><span className="title-period">.</span>
          </h1>

          <p className="hero-description">
            I'm <strong>Mohiddin Sharieff</strong> — a digital marketer focused on
            building thoughtful strategies, meaningful experiences and measurable
            growth for ambitious brands.
          </p>

          <div className="hero-actions">
            <a className="button-primary" href="#projects">
              Explore my work <ArrowUpRight />
            </a>
            <a className="button-text" href="#contact">
              Let’s talk <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="hero-footnote">
            <span>STRATEGY</span><i /> <span>CREATIVITY</span><i /> <span>PERFORMANCE</span>
          </div>
        </div>

        <div className="hero-art" aria-label="Abstract motion graphic representing connected digital growth">
          <div className="art-topline">
            <span>THINK CLEAR. MOVE BOLD.</span>
            <span>01 / 05</span>
          </div>
          <div className="orbit-stage">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="orbit-core">
              <span className="core-mark">M<span>.</span></span>
              <span className="core-caption">DIGITAL<br />MINDSET</span>
            </div>
            <span className="orbit-node node-one" />
            <span className="orbit-node node-two" />
            <span className="orbit-node node-three" />
            <span className="orbit-node node-four" />
            <span className="orbit-label label-one">INSIGHT</span>
            <span className="orbit-label label-two">IMPACT</span>
          </div>
          <div className="art-bottomline">
            <span>IDEAS INTO ACTION</span>
            <span className="art-spark">✳</span>
            <span>SCROLL TO EXPLORE</span>
          </div>
        </div>

        <a className="scroll-cue" href="#about" aria-label="Scroll to about section">
          <span className="scroll-cue-line" />
          <span>SCROLL TO DISCOVER</span>
        </a>
      </div>

      <div className="hero-index" aria-hidden="true">MS — 2026</div>
    </section>
  );
};

export default Home;
