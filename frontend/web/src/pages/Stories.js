import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { db } from '../config/firebase';
import './Stories.css';

function Stories() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStories = async () => {
      try {
        const storiesQuery = query(
          collection(db, 'stories'),
          orderBy('createdAt', 'desc'),
          limit(20)
        );
        const snapshot = await getDocs(storiesQuery);
        const storiesData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setStories(storiesData);
      } catch (error) {
        console.error('Error fetching stories:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStories();
  }, []);

  if (loading) {
    return (
      <div className="stories-page">
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
            <p>Loading stories...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="stories-page">
      <div className="container">
        <div className="page-header">
          <h1>Discover Stories</h1>
          <p>Explore amazing stories from our community of writers</p>
        </div>

        <div className="stories-grid">
          {stories.length > 0 ? (
            stories.map(story => (
              <Link to={`/story/${story.id}`} key={story.id} className="story-card">
                <div className="story-cover">
                  {story.coverImage ? (
                    <img src={story.coverImage} alt={story.title} />
                  ) : (
                    <div className="cover-placeholder">í³–</div>
                  )}
                </div>
                <div className="story-content">
                  <h3 className="story-title">{story.title}</h3>
                  <p className="story-author">By {story.authorName}</p>
                  <p className="story-description">{story.description}</p>
                  <div className="story-meta">
                    <span className="genre-tag">{story.genre?.[0] || 'General'}</span>
                    <span className="read-count">{story.readCount || 0} reads</span>
                  </div>
                  {story.access === 'paid' && (
                    <div className="premium-badge">Premium</div>
                  )}
                </div>
              </Link>
            ))
          ) : (
            <div className="empty-state">
              <div className="empty-icon">í³š</div>
              <h3>No stories yet</h3>
              <p>Be the first to publish a story!</p>
              <Link to="/write" className="btn btn-primary">
                Start Writing
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Stories;
