import React from 'react';
import '../Styles/Team.css';

const members = [
  { id:'01', initials:'MS', name:'Mohiddin Sharieff', role:'Founder · BDM Agency', focus:'Performance Marketer & Software Developer', note:'Building the strategy, systems and digital experiences that move brands forward.', tags:['STRATEGY','PERFORMANCE','DEVELOPMENT'], featured:true },
  { id:'02', initials:'S', name:'Sandeep', role:'Performance Marketer', focus:'10+ years of experience', note:'Bringing a decade of hands-on performance marketing experience to every campaign.', tags:['PAID MEDIA','OPTIMISATION'] },
  { id:'03', initials:'MA', name:'Mohammad Azam', role:'Performance Marketer & Content Creator', focus:'5+ years of experience', note:'Connecting campaign performance with content that earns attention and builds trust.', tags:['PERFORMANCE','CONTENT'] },
  { id:'04', initials:'F', name:'Faheem', role:'Graphic Designer', focus:'10+ years · Adobe & AI expert', note:'Turning ideas into strong visual identities, creative systems and scroll-stopping design.', tags:['ADOBE','AI CREATIVE','DESIGN'] },
];

function TeamCard({ member }) {
  const handleMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty('--tilt-x', `${-y * 7}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${x * 8}deg`);
    event.currentTarget.style.setProperty('--parallax-x', `${x * 15}px`);
    event.currentTarget.style.setProperty('--parallax-y', `${y * 15}px`);
  };
  const handleLeave = (event) => {
    ['--tilt-x','--tilt-y','--parallax-x','--parallax-y'].forEach((property) => event.currentTarget.style.setProperty(property, '0'));
  };

  return (
    <article className={`team-card reveal ${member.featured ? 'team-card-featured' : ''}`} onPointerMove={handleMove} onPointerLeave={handleLeave}>
      <div className="team-card-top"><span>BDM / TEAM {member.id}</span><span className="team-card-index">↗</span></div>
      <div className="team-portrait" aria-hidden="true">
        <div className="team-orbit team-orbit-a" />
        <div className="team-orbit team-orbit-b" />
        <div className="team-portrait-glow" />
        <span className="team-initials">{member.initials}</span>
        <span className="team-portrait-caption">BDM AGENCY · {member.id}</span>
      </div>
      <div className="team-card-copy">
        <p className="team-role">{member.role}</p>
        <h3>{member.name}</h3>
        <p className="team-experience">{member.focus}</p>
        <p className="team-note">{member.note}</p>
        <div className="team-tags">{member.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
      </div>
    </article>
  );
}

const Team = () => (
  <section id="team" className="section-wrap team-section scroll-zoom">
    <div className="section-inner">
      <div className="section-eyebrow reveal"><span>01 / THE PEOPLE BEHIND BDM</span><i /></div>
      <div className="team-heading-row reveal">
        <div><p className="team-overline">A SMALL TEAM. BIG IDEAS.</p><h2 className="section-heading">Meet the<br /><span className="muted-heading">people behind it.</span></h2></div>
        <p className="team-intro">Different strengths. One shared mindset. We bring strategy, performance, content and design together to help brands grow.</p>
      </div>
      <div className="team-grid">{members.map((member) => <TeamCard key={member.id} member={member} />)}</div>
      <div className="team-footerline reveal"><span>STRATEGY × CREATIVE × PERFORMANCE</span><span>BUILT TO MOVE BRANDS FORWARD <b>↗</b></span></div>
    </div>
  </section>
);

export default Team;
