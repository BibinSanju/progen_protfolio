import React from 'react';
import Navbar from './components/Navbar';
import AboutUs from './components/AboutUs';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Footer from './components/Footer';
import Background3D from './components/Background3D';
import './index.css';

function App() {
  return (
    <>
      <Background3D />
      <Navbar />
      <main>
        <AboutUs />
        <Projects />
        <Achievements />
      </main>
      <Footer />
    </>
  );
}

export default App;
