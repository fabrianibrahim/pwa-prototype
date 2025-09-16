import React, { useEffect, useState } from 'react';

export function App() {
  const [online, setOnline] = useState(window.navigator.onLine);
  useEffect(() => {
    const setTrue = () => setOnline(true);
    const setFalse = () => setOnline(false);
    window.addEventListener('online', setTrue);
    window.addEventListener('offline', setFalse);
    return () => {
      window.removeEventListener('online', setTrue);
      window.removeEventListener('offline', setFalse);
    };
  }, []);

  return (
    <main style={{ fontFamily: 'system-ui, sans-serif', padding: '2rem', maxWidth: 800, margin: '0 auto' }}>
      <h1>PWA Prototype</h1>
      <p>This is a minimal Progressive Web App shell.</p>
      <p>Status: <strong style={{ color: online ? 'limegreen' : 'tomato' }}>{online ? 'Online' : 'Offline'}</strong></p>
      <details>
        <summary>What is this?</summary>
        <p>This prototype demonstrates a basic offline-capable React app using a manual service worker and a web app manifest. Extend it with routing, APIs, storage, and advanced caching as needed.</p>
      </details>
    </main>
  );
}

export default App;
