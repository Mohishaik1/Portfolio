import React from 'react';
const Footer = () => <footer className="site-footer"><div className="footer-inner">
  <a className="footer-brand" href="#home">M<span>.</span></a><p>Thoughtful marketing. Meaningful momentum.</p>
  <div className="footer-links"><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href="https://github.com/Mohishaik1" target="_blank" rel="noreferrer">GITHUB ↗</a><a href="mailto:fuigitiveknight@gmail.com">EMAIL ↗</a></div>
  <span className="footer-copy">© {new Date().getFullYear()} MOHIDDIN SHARIEFF</span>
</div></footer>;
export default Footer;