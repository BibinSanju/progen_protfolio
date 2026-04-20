import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    id: 1,
    title: 'FindX',
    description: 'An AI-powered Enterprise Search System using RAG and semantic search to instantly parse documents and solve information silos with accurate, context-aware answers.',
    image: '/project-images/findx_icon.png'
  },
  {
    id: 2,
    title: 'AURA',
    description: 'A cross-platform Unified AI Resource Assistant automating tasks across Android, Windows, and IoT devices through intelligent NLP and seamless interface coordination.',
    image: '/project-images/aura_icon.png'
  },
  {
    id: 3,
    title: 'ExplainX',
    description: 'An AI-powered explanation engine that instantly analyzes complex documents or queries, generating simplified, structured, and context-aware insights automatically.',
    image: '/project-images/explainx_icon.png'
  },
  {
    id: 4,
    title: 'AutoSLM',
    description: 'Build production-ready domain SLMs faster, cheaper, and with greater control.',
    image: '/project-images/autoslm_icon.png'
  },
  {
    id: 5,
    title: 'AutoAnnotator',
    description: 'Turn unstructured inputs into model-ready annotations with enterprise speed and precision.',
    image: '/project-images/autoannotator_icon.png'
  },
  {
    id: 6,
    title: 'Positron',
    description: 'A proprietary SLM built from scratch for focused intelligence and high-efficiency deployment.',
    image: '/project-images/positron_icon.png'
  },
  {
    id: 7,
    title: 'Alpha11 Framework',
    description: 'Orchestrate assignment decisions with a framework built for industrial-scale precision.',
    image: '/project-images/alpha11_icon.png'
  },
  {
    id: 8,
    title: 'Voice Agent',
    description: 'Deploy a front-desk voice intelligence layer that answers, engages, and operates like a trained receptionist.',
    image: '/project-images/voice_agent_icon.png'
  },
  {
    id: 9,
    title: 'AI Employee',
    description: 'An autonomous AI operator that plans, builds, checks, and adapts work like a high-performance digital employee.',
    image: '/project-images/ai_employee_icon.png'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4 } }
};

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2>Our <span className="gradient-text-secondary">Projects</span></h2>
          <p>Real-world problem solving through automation and AI.</p>
        </motion.div>
        
        <motion.div 
          className="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {projects.map((proj) => (
            <motion.div 
              key={proj.id} 
              className="project-card glass-card"
              variants={cardVariants}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <div className="project-image-container">
                <img src={proj.image} alt={proj.title} className="project-image" />
              </div>
              <h3>{proj.title}</h3>
              <p>{proj.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
