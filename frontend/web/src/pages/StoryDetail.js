import React from 'react';
import { useParams } from 'react-router-dom';
import './StoryDetail.css';

function StoryDetail() {
  const { id } = useParams();

  return (
    <div className="story-detail-page">
      <div className="container">
        <div className="story-header">
          <h1>Story Details</h1>
          <p>Story ID: {id}</p>
          <p>This page will show detailed story information, chapters, and reading interface.</p>
        </div>
      </div>
    </div>
  );
}

export default StoryDetail;
