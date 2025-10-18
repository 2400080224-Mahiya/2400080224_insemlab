// greeting.js
import React from 'react';
import './Welcome.css';

function Welcome({ name }) {
  return (
    <div className="welcome">
      <h1>Welcome, {name}!</h1>
    </div>
  );
}

export default Welcome;
