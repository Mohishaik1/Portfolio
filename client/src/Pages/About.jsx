import React from 'react';
const strengths = [
  ['01', 'Performance marketing', 'Campaign planning, paid social and lead generation built around business goals.'],
  ['02', 'Search & visibility', 'SEO, content and search strategy that help the right people discover a brand.'],
  ['03', 'Measurement', 'GA4, Google Tag Manager and conversion tracking to make decisions with clarity.'],
];
const About = () => <section id="about" className="section-wrap about-section"><div className="section-inner">
  <div className="section-eyebrow reveal"><span>01 / A LITTLE ABOUT ME</span><i /></div>
  <div className="about-grid"><div className="reveal">
    <h2 className="section-heading">Curiosity first.<br /><span className="muted-heading">Strategy always.</span></h2>
    <p className="about-lead">I’m Mohiddin — a digital marketer who enjoys turning complex business goals into clear, practical digital strategies.</p>
    <p className="body-copy">My work brings together performance marketing, search, content and analytics. I care about the details behind a campaign just as much as the outcome: the audience, the message, the landing experience and what the data tells us next.</p>
    <a className="inline-link" href="#contact">A project in mind? Let’s talk <span>↗</span></a>
  </div><div className="strength-list reveal">{strengths.map(([number,title,description]) => <article className="strength-item" key={number}><span className="strength-number">{number}</span><div><h3>{title}</h3><p>{description}</p></div><span className="strength-arrow">↗</span></article>)}</div></div>
  <div className="about-bottomline reveal"><span>BA · POLITICAL SCIENCE & ADMINISTRATION</span><span>GITAM UNIVERSITY · 2021</span></div>
</div></section>;
export default About;