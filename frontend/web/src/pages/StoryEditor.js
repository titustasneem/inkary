import React from 'react';
import { useParams } from 'react-router-dom';
import './StoryEditor.css';

function StoryEditor() {
  const { id } = useParams();
  const isEditing = !!id;

  return (
    <div className="story-editor-page">
      <div className="container">
        <div className="editor-header">
          <h1>{isEditing ? 'Edit Story' : 'Write New Story'}</h1>
          <p>This is where you'll create and edit your amazing stories!</p>
        </div>
      </div>
    </div>
  );
}

export default StoryEditor;
