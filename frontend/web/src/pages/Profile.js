import React from 'react';
import { useParams } from 'react-router-dom';
import './Profile.css';

function Profile() {
  const { userId } = useParams();

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-header">
          <h1>User Profile</h1>
          <p>User ID: {userId}</p>
          <p>This page will show user profile, their stories, and social features.</p>
        </div>
      </div>
    </div>
  );
}

export default Profile;
