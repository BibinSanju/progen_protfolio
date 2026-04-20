import React from 'react';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="glass-footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <h3>PROGGEN Lab</h3>
          <p>Sri Shakthi Institute of Engineering and Technology</p>
        </div>
        <div className="footer-socials">
          <a href="#" className="icon-btn"><Github size={20} /></a>
          <a href="#" className="icon-btn"><Linkedin size={20} /></a>
          <a href="#" className="icon-btn"><Twitter size={20} /></a>
          <a href="#" className="icon-btn"><Mail size={20} /></a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 PROGGEN Lab. Guided by Dhinakaran Sir.</p>
      </div>
    </footer>
  );
}
