
import React from 'react';
import './App.css';

function App() {
  // Backend URL
  window.JALVIDYA_API_URL =
    import.meta.env.VITE_API_URL ||
    'https://jalvidya-1.onrender.com';

  return (
    <div
      style={{
        width: '100%',
        height: '100vh',
        margin: 0,
        padding: 0,
        overflow: 'hidden'
      }}
    >
      <iframe
        src="/original.html"
        title="JalVidya - Rainwater Harvesting"
        style={{
          width: '100%',
          height: '100%',
          border: 'none',
          display: 'block'
        }}
      />
    </div>
  );
}

export default App;
