import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const events = [
  {
    id: 1,
    title: 'Anvaya Summit',
    date: '2026',
    description: 'Participation and innovations showcased at the Anvaya Summit.',
    images: [
      '/event-photos/Event - Anvaya Summit/IMG-20260123-WA0036.jpg',
      '/event-photos/Event - Anvaya Summit/IMG-20260123-WA0103.jpg',
      '/event-photos/Event - Anvaya Summit/IMG-20260123-WA0135.jpg',
      '/event-photos/Event - Anvaya Summit/IMG-20260123-WA0142.jpg'
    ]
  },
  {
    id: 2,
    title: 'GCT Tech Event',
    date: 'February 2026',
    description: 'Tech event highlighting frontier technologies at GCT.',
    images: [
      '/event-photos/Event - GCT/20260220_153417.jpg',
      '/event-photos/Event - GCT/20260220_170129.jpg',
      '/event-photos/Event - GCT/WhatsApp Image 2026-04-06 at 2.24.30 PM.jpeg',
      '/event-photos/Event - GCT/WhatsApp Image 2026-04-06 at 2.29.19 PM.jpeg'
    ]
  },
  {
    id: 3,
    title: 'GDG Pre Devfest',
    date: '2026',
    description: 'Engaging with the tech community at the GDG Pre Devfest.',
    images: [
      '/event-photos/Event - GDG  Pre devfest/WhatsApp Image 2026-04-06 at 2.19.26 PM.jpeg',
      '/event-photos/Event - GDG  Pre devfest/WhatsApp Image 2026-04-06 at 2.18.09 PM.jpeg'
    ]
  },
  {
    id: 4,
    title: 'GDG Devfest',
    date: 'November 2025',
    description: 'Showcasing our projects and participating in technical workshops at GDG Devfest.',
    images: [
      '/event-photos/Event - GDG Devfest/20251108_103240.jpg',
      '/event-photos/Event - GDG Devfest/IMG-20251108-WA0141.jpg',
      '/event-photos/Event - GDG Devfest/IMG-20251108-WA0149.jpg',
      '/event-photos/Event - GDG Devfest/IMG-20251108-WA0183.jpg',
      '/event-photos/Event - GDG Devfest/IMG-20251108-WA0249.jpg',
      '/event-photos/Event - GDG Devfest/IMG-20251108-WA0269.jpg'
    ]
  },
  {
    id: 5,
    title: 'GEN AI Hackathon',
    date: 'December 2025',
    description: 'Developed advanced AI solutions during the Generative AI hackathon.',
    images: [
      '/event-photos/Event - GEN AI hackathon/20251220_165911.jpg',
      '/event-photos/Event - GEN AI hackathon/20251220_173356.jpg',
      '/event-photos/Event - GEN AI hackathon/IMG-20251220-WA0007.jpg',
      '/event-photos/Event - GEN AI hackathon/IMG-20251220-WA0009.jpg'
    ]
  },
  {
    id: 6,
    title: 'Sarvam Hackathon',
    date: '2026',
    description: 'Collaborative problem solving and innovation at the Sarvam Hackathon.',
    images: [
      '/event-photos/Event - Sarvam Hackathon/WhatsApp Image 2026-04-06 at 2.19.10 PM.jpeg',
      '/event-photos/Event - Sarvam Hackathon/WhatsApp Image 2026-04-06 at 2.21.51 PM (1).jpeg',
      '/event-photos/Event - Sarvam Hackathon/WhatsApp Image 2026-04-06 at 2.21.51 PM.jpeg'
    ]
  },
  {
    id: 7,
    title: 'SREC Utsava',
    date: 'January 2026',
    description: 'Active participation and presenting competitive ideas at SREC Utsava.',
    images: [
      '/event-photos/Event - SREC Utsava/IMG-20260131-WA0024.jpg',
      '/event-photos/Event - SREC Utsava/IMG-20260131-WA0118.jpg',
      '/event-photos/Event - SREC Utsava/WhatsApp Image 2026-04-06 at 2.30.01 PM.jpeg'
    ]
  },
  {
    id: 8,
    title: 'Tech Summit',
    date: 'October 2025',
    description: 'A massive gathering outlining future technologies.',
    images: [
      '/event-photos/Event - Summit/20251010_160941.jpg',
      '/event-photos/Event - Summit/IMG-20251010-WA0018.jpg',
      '/event-photos/Event - Summit/IMG-20251010-WA0026.jpg',
      '/event-photos/Event - Summit/IMG-20251010-WA0029.jpg',
      '/event-photos/Event - Summit/IMG-20251010-WA0063.jpg',
      '/event-photos/Event - Summit/IMG-20251010-WA0067.jpg'
    ]
  }
];

function EventGallery({ images }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  // Default placeholder images
  const displayImages = images.length > 0 ? images : [null, null];

  const next = () => setCurrentIndex((prev) => (prev + 1) % displayImages.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + displayImages.length) % displayImages.length);

  return (
    <div className="gallery-container">
      <button className="gallery-nav prev" onClick={prev}>
        <ChevronLeft size={24} />
      </button>
      <div className="gallery-track" style={{ transform: `translateX(calc(-${currentIndex * 60}% + 20%))` }}>
        {displayImages.map((img, idx) => {
          const isActive = idx === currentIndex;
          return (
            <div 
              key={idx} 
              className={`gallery-slide ${isActive ? 'active' : ''}`}
              onClick={() => setCurrentIndex(idx)}
            >
              {img ? (
                <img src={img} alt="Event" className="gallery-img" />
              ) : (
                <div className="img-placeholder">Upload Image Here</div>
              )}
            </div>
          );
        })}
      </div>
      <button className="gallery-nav next" onClick={next}>
        <ChevronRight size={24} />
      </button>
    </div>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="section-padding">
      <div className="container">
        <div className="section-header">
          <h2>Recent <span className="gradient-text-accent">Achievements</span></h2>
          <p>Showcasing our innovations on larger platforms.</p>
        </div>

        <div className="achievements-timeline">
          {events.map((event, idx) => (
            <motion.div 
              key={event.id} 
              className="event-box glass-card achievement-card"
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="event-header">
                <h3>{event.title}</h3>
                <span className="event-date">{event.date}</span>
              </div>
              <EventGallery images={event.images} />
              <div className="event-description">
                <p>{event.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
