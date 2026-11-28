import React from 'react';
const services = [
  { number:'01', title:'Paid media', text:'Meta Ads and Google Ads campaigns designed to reach the right audience, generate demand and improve lead quality.', tags:'META ADS · GOOGLE ADS · LEAD GENERATION' },
  { number:'02', title:'Search strategy', text:'Practical SEO built around technical foundations, useful content and stronger organic visibility.', tags:'TECHNICAL SEO · ON-PAGE · CONTENT' },
  { number:'03', title:'Analytics & tracking', text:'Measurement setups that connect marketing activity to meaningful actions and clearer decisions.', tags:'GA4 · GTM · CONVERSION TRACKING' },
  { number:'04', title:'Web experiences', text:'Responsive websites and landing pages that make it easier for visitors to take action.', tags:' React Js · WORDPRESS · LANDING PAGES · UX' },
];
const Services = () => <section id="services" className="section-wrap services-section"><div className="section-inner">
  <div className="section-eyebrow reveal"><span>02 / WHAT I DO</span><i /></div>
  <div className="services-heading-row reveal"><h2 className="section-heading">Good thinking.<br /><span className="muted-heading">Better outcomes.</span></h2><p className="services-intro">A focused set of digital capabilities, connected by one goal: making every interaction work harder for your business.</p></div>
  <div className="service-list">{services.map((service) => <article className="service-row reveal" key={service.number}><span className="service-number">{service.number}</span><h3>{service.title}</h3><div className="service-detail"><p>{service.text}</p><span>{service.tags}</span></div><span className="service-arrow">↗</span></article>)}</div>
</div></section>;
export default Services;