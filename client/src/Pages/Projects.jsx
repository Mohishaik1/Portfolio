import React from 'react';
const projects = [
  { number:'01', client:'THRIVEWELL HEALTHCARE SERVICES', title:'Making home healthcare easier to discover.', category:'HEALTHCARE · PAID SOCIAL', description:'Social media management and Meta Ads support for a Hyderabad-based home healthcare service, with a focus on caregiver services and relevant enquiries.', accent:'project-lime', mark:'TW', link:'https://thrivewell-healthcare.in' },
  { number:'02', client:'INCYGYS AUTOMATIONS', title:'Campaigns built around qualified demand.', category:'AUTOMATION · PERFORMANCE', description:'Digital campaign strategy, Meta Ads management and lead-generation activity for automation products and solutions.', accent:'project-cream', mark:'IA', link:'#contact' },
  { number:'03', client:'MOHIDDIN SHARIEFF', title:'A portfolio made to keep evolving.', category:'PERSONAL BRAND · WEB', description:'A new digital home bringing together marketing strategy, selected work and the thinking behind each project.', accent:'project-grey', mark:'M.', link:'https://mohiddinsharieff.xyz' },
];
const Projects = () => <section id="projects" className="section-wrap projects-section"><div className="section-inner">
  <div className="section-eyebrow reveal"><span>03 / SELECTED WORK</span><i /></div>
  <div className="projects-heading-row reveal"><h2 className="section-heading">Work that<br /><span className="muted-heading">moves things forward.</span></h2><p className="services-intro">A selection of brands and digital work I’ve contributed to. More case studies will be added as projects are documented.</p></div>
  <div className="project-grid">{projects.map((project) => <article className="project-card reveal" key={project.number}>
    <a className={`project-visual ${project.accent}`} href={project.link} target={project.link.startsWith("http") ? "_blank" : undefined} rel={project.link.startsWith("http") ? "noreferrer" : undefined} aria-label={`Visit ${project.client}`}><span className="project-visual-top"><span>CASE / {project.number}</span><span>↗</span></span><span className="project-monogram">{project.mark}</span><span className="project-visual-bottom">{project.category}</span></a>
    <div className="project-meta"><span>{project.client}</span><span>{project.number} / 03</span></div><h3>{project.title}</h3><p>{project.description}</p><a className="project-link" href={project.link} target={project.link.startsWith("http") ? "_blank" : undefined} rel={project.link.startsWith("http") ? "noreferrer" : undefined}>Explore project <span>↗</span></a>
  </article>)}</div>
</div></section>;
export default Projects;