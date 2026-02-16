import React from 'react';
import economicIcon from '../assets/economic.png';
import culturalIcon from '../assets/cultural.png';
import symbiosisIcon from '../assets/symbiosis.png';
import './About.css';



const aboutCards = [
  {
    title: 'Ancient Weaving Heritage',
    icon: culturalIcon,
    fontClass: 'about-main-font',
  description: 'Handloom weaving dates back to ancient civilizations, with evidence of textile production found in archaeological sites across the globe. In India, the tradition spans over 5,000 years, making it one of the world\'s oldest industries. Early looms were simple, but innovations over centuries led to the creation of intricate patterns and regional styles.'
  },
  {
    title: 'Evolution Through Ages',
    icon: culturalIcon,
    fontClass: 'about-main-font',
  description: 'The craft has been the backbone of rural economies, providing employment to millions while preserving cultural identities and traditional knowledge systems. Each era brought new weaving techniques, motifs, and dyeing methods, reflecting the social and cultural evolution of communities.'
  },
  {
    title: 'Economic Impact',
    icon: economicIcon,
    fontClass: 'about-main-font',
  description: 'Provides livelihood to over 43 million people worldwide, supporting rural economies and preserving traditional skills. The handloom sector empowers women and marginalized groups, fostering inclusive growth and community development.'
  },
  {
    title: 'Environmental Benefits',
    icon: symbiosisIcon,
    fontClass: 'about-main-font',
  description: 'Sustainable production with minimal carbon footprint, using natural materials and eco-friendly processes. Handloom textiles are biodegradable and often use plant-based dyes, making them a responsible choice for the planet.'
  },
  {
    title: 'Cultural Preservation',
    icon: culturalIcon,
    fontClass: 'about-main-font',
  description: 'Handloom crafts help preserve traditional skills, patterns, and stories passed down through generations. Festivals, rituals, and ceremonies across cultures are often marked by the use of handwoven fabrics, keeping heritage alive.'
  },
  {
    title: 'Sustainable & Ethical Fashion',
    icon: symbiosisIcon,
    fontClass: 'about-main-font',
  description: 'In today\'s fast-fashion world, handloom textiles represent a return to sustainable, ethical fashion. They offer consumers authentic, high-quality products while supporting artisan communities globally. Choosing handloom is a conscious step towards slow fashion and mindful consumption.'
  },
  {
    title: 'A Way of Life',
    icon: culturalIcon,
    fontClass: 'about-main-font',
  description: '\"Handloom is not just a craft; it\'s a way of life that connects us to our roots while paving the way for a sustainable future.\" The values of patience, creativity, and respect for nature are woven into every piece, inspiring generations.'
  },
];

const About = () => {
  return (
    <div className="about-page">
      <div className="about-container">
        <div className="about-header">
          <h1>History & Importance of Handloom Weaving</h1>
          <p className="subtitle">A journey through time exploring the rich heritage of traditional textile crafts</p>
        </div>
        <div className="about-cards-grid">
          {aboutCards.map((card, idx) => (
            <div className={`about-card ${card.fontClass}`} key={card.title}>
              <div className="about-card-icon">
                <img src={card.icon} alt={card.title} />
              </div>
              <h2>{card.title}</h2>
              <p>{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
