import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { articlesAPI } from '../services/api';
import homeImage from '../assets/home1.jpg';
import artisanalIcon from '../assets/artisanal.png';
import sustainableClothingIcon from '../assets/sustainable-clothing.png';
import culturalIcon from '../assets/cultural.png';
import naturalIcon from '../assets/economic.png';
import craftsmanshipIcon from '../assets/artisanal.png';
import ethicalIcon from '../assets/symbiosis.png';
import './Home.css';
import ProductSection from '../components/Home/ProductSection';

const Home = () => {
  const [featuredArticles, setFeaturedArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeaturedArticles = async () => {
      try {
        const response = await articlesAPI.getAll({ limit: 3 });
        const articlesData = response.data.articles || response.data || [];
        setFeaturedArticles(articlesData.slice(0, 3)); 
      } catch (error) {
        console.error('Error fetching articles:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedArticles();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section 
        className="hero-section"
        style={{
          backgroundImage: `linear-gradient(rgba(30, 41, 59, 0.7), rgba(30, 41, 59, 0.5)), url(${homeImage})`
        }}
      >
        <div className="hero-content">
          <h1>Welcome to the World of Handloom & Traditional Weaving</h1>
          <p className="hero-subtitle">
            Discover the rich heritage and artistry of traditional textile crafts
          </p>
          <div className="hero-buttons">
            <Link to="/about" className="btn btn-primary">
              Learn More
            </Link>
            <Link to="/articles" className="btn btn-secondary">
              Read Articles
            </Link>
          </div>
        </div>
      </section>

  {/* Product Section */}
  <ProductSection />

  {/* Introduction Section */}
      <section className="intro-section">
        <div className="container">
          <div className="intro-content">
            <h2>Preserving Ancient Traditions</h2>
            <p>
              Handloom weaving represents one of humanity's oldest and most cherished crafts. 
              From the intricate patterns of Indian khadi to the vibrant textiles of various 
              cultures worldwide, traditional weaving techniques continue to thrive and inspire.
            </p>
          </div>
        </div>
      </section>

      {/* About/Story Section */}
      <section className="about-story-section">
        <div className="about-story-container">
          <div className="about-story-image">
            <img src={homeImage} alt="Handloom weaving" loading="lazy" />
          </div>
          <div className="about-story-content">
            <h2>Our Handloom Story</h2>
            <p>
              At Handloom Heritage, we believe every thread is a legacy. Our journey began with a vision to revive and celebrate the timeless art of handloom weaving. From the vibrant looms of Odisha to the intricate patterns of Bengal, our artisans pour their heart and soul into every creation.
            </p>
            <p>
              We are more than a marketplace—we are a movement. By connecting you directly with skilled weavers and craftspeople, we ensure that every purchase supports a family, a tradition, and a dream. Explore our curated collections and become a part of the handloom revolution.
            </p>
            <div className="about-story-highlights">
              <div>
                <img src={naturalIcon} alt="Natural Fibers" style={{width:'28px',height:'28px',marginRight:'8px',verticalAlign:'middle'}} />
                <strong>100% Natural Fibers</strong>
              </div>
              <div>
                <img src={craftsmanshipIcon} alt="Artisanal Craftsmanship" style={{width:'28px',height:'28px',marginRight:'8px',verticalAlign:'middle'}} />
                <strong>Artisanal Craftsmanship</strong>
              </div>
              <div>
                <img src={ethicalIcon} alt="Ethical & Sustainable" style={{width:'28px',height:'28px',marginRight:'8px',verticalAlign:'middle'}} />
                <strong>Ethical & Sustainable</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2>Why Handloom Matters</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <img src={artisanalIcon} alt="Artisanal Craftsmanship" style={{ width: '40px', height: '40px' }} />
              </div>
              <h3>Artisan Craftsmanship</h3>
              <p>Every thread tells a story of skilled hands and generations of knowledge.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <img src={sustainableClothingIcon} alt="Sustainable Fashion" style={{ width: '40px', height: '40px' }} />
              </div>
              <h3>Sustainable Fashion</h3>
              <p>Eco-friendly processes that respect both tradition and environment.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <img src={culturalIcon} alt="Cultural Heritage" style={{ width: '40px', height: '40px' }} />
              </div>
              <h3>Cultural Heritage</h3>
              <p>Preserving the techniques and patterns passed down through centuries.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Articles Section */}
      {!loading && featuredArticles.length > 0 && (
        <section className="featured-articles">
          <div className="container">
            <h2>Latest Articles</h2>
            <div className="articles-grid">
              {featuredArticles.map((article) => (
                <div key={article._id} className="article-card">
                  <div className="article-content">
                    <h3>{article.title}</h3>
                    <p>{article.content.substring(0, 150)}...</p>
                    <div className="article-meta">
                      <span>By {article.author}</span>
                      <span>{new Date(article.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="articles-footer">
              <Link to="/articles" className="btn btn-outline">
                View All Articles
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <span className="cta-icon" role="img" aria-label="community">🤝</span>
            <h2>Be Part of the Handloom Revolution</h2>
            <p>
              Join a vibrant community of artisans, weavers, and enthusiasts. Discover, support, and celebrate the timeless beauty of handloom and traditional crafts. Your journey starts here!
            </p>
            <Link to="/contact" className="btn btn-primary">
              Join Us Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
