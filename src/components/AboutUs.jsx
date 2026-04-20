import React from 'react';
import { BrainCircuit, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function AboutUs() {
  return (
    <section id="about" className="section-padding">
      <div className="container">
        <motion.div 
          className="about-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants} className="tagline">Innovating the Future</motion.div>
          <motion.h1 variants={itemVariants} className="hero-title">
            We are the <span className="gradient-text-primary">AI & DS</span> Tech team.
          </motion.h1>
          
          <motion.div 
            className="guidance-box glass-card"
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
          >
            <p className="guidance-text">
              Working under the guidance of <br />
              <span className="dhinakaran-sir">Dhinakaran Sir</span><br />
              within the <span className="progen-lab-large">PROGGEN Lab</span> at <br/>
              <span className="college-strong">Sri Shakthi Institute of Engineering and Technology</span>.
            </p>
          </motion.div>

          <motion.div variants={containerVariants} className="philosophy-grid">
            <motion.div 
              className="philosophy-card glass-card"
              variants={itemVariants}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <BrainCircuit className="card-icon" size={40} />
              <h3>Research Driven</h3>
              <p>We actively participate in technical events, hackathons, and high-level competitions.</p>
            </motion.div>
            <motion.div 
              className="philosophy-card glass-card"
              variants={itemVariants}
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Globe className="card-icon" size={40} />
              <h3>Global Vision</h3>
              <p>Aiming to compete alongside tech giants focusing on AI systems and automation.</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
