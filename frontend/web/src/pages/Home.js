import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Home.css';

function Home() {
  const { currentUser } = useAuth();

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Share Your Stories with the World
          </h1>
          <p className="hero-subtitle">
            Discover amazing stories, connect with writers, and unleash your creativity 
            in our vibrant community of readers and authors.
          </p>
          <div className="hero-actions">
            {currentUser ? (
              <div className="auth-buttons">
                <Link to="/write" className="btn btn-primary btn-large">
                  Start Writing
                </Link>
                <Link to="/stories" className="btn btn-outline btn-large">
                  Explore Stories
                </Link>
              </div>
            ) : (
              <div className="auth-buttons">
                <Link to="/auth" className="btn btn-primary btn-large">
                  Join StoryHub
                </Link>
                <Link to="/stories" className="btn btn-outline btn-large">
                  Read Stories
                </Link>
              </div>
            )}
          </div>
        </div>
        <div className="hero-image">
          <div className="book-stack">
            <div className="book book-1">Ì≥ö</div>
            <div className="book book-2">Ì≥ñ</div>
            <div className="book book-3">‚ú®</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose StoryHub?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">‚úçÔ∏è</div>
              <h3>Write & Publish</h3>
              <p>Share your stories with our global community. Get feedback and build your audience.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">Ì≤∞</div>
              <h3>Earn Money</h3>
              <p>Monetize your writing with paid stories and keep 70% of your earnings.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">Ì≥±</div>
              <h3>Read Anywhere</h3>
              <p>Access your favorite stories on web and mobile. Never lose your reading progress.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">Ì±•</div>
              <h3>Connect</h3>
              <p>Follow your favorite authors, join discussions, and be part of a creative community.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Stories Preview */}
      <section className="trending-preview">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Trending Stories</h2>
            <Link to="/stories" className="see-all-link">
              See All ‚Üí
            </Link>
          </div>
          <div className="stories-grid">
            {/* Placeholder for trending stories */}
            <div className="story-card placeholder">
              <div className="story-cover"></div>
              <div className="story-info">
                <h3>Amazing stories await...</h3>
                <p>Start exploring to discover trending content</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
