import React from 'react';

import Navbar from './Components/Navbar.jsx';
import Footer from './Components/Footer.jsx';
import Home from './Pages/Home.jsx';
import About from './Pages/About.jsx';
import Services from './Pages/Services.jsx';
import Projects from './Pages/Projects.jsx';
import Contact from './Pages/Contact.jsx';

const App = () => (
  <div className="portfolio-shell">
    <Navbar />
    <main>
      <Home />
      <About />
      <Services />
      <Projects />
      <Contact />
    </main>
    <Footer />
  </div>
);

export default App;
