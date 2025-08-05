import React, { useState, useEffect } from 'react';
import './Styles.css';

const App = () => {
  const [inputUrl, setInputUrl] = useState('');
  const [customSlug, setCustomSlug] = useState('');
  const [urlHistory, setUrlHistory] = useState([]);
  const [copiedIndex, setCopiedIndex] = useState(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('advancedUrlHistory')) || [];
    setUrlHistory(stored);
  }, []);

  const isValidUrl = (url) => {
    try {
      new URL(url);
      return true;
    } catch (_) {
      return false;
    }
  };

  const generateSlug = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    return Array.from({ length: 6 }, () => chars.charAt(Math.floor(Math.random() * chars.length))).join('');
  };

  const handleShorten = () => {
    if (!inputUrl.trim()) {
      alert('Please enter a URL.');
      return;
    }

    if (!isValidUrl(inputUrl)) {
      alert('Invalid URL format.');
      return;
    }

    const slug = customSlug.trim() || generateSlug();
    const shortUrl = `https://sho.rt/${slug}`;

    const newEntry = { original: inputUrl, short: shortUrl };
    const updatedHistory = [newEntry, ...urlHistory];

    setUrlHistory(updatedHistory);
    localStorage.setItem('advancedUrlHistory', JSON.stringify(updatedHistory));
    setInputUrl('');
    setCustomSlug('');
  };

  const handleCopy = (shortUrl, index) => {
    navigator.clipboard.writeText(shortUrl);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  return (
    <div className="main-container">
      <h1 className="title">Smart URL Shortener</h1>

      <div className="input-area">
        <input
          type="text"
          placeholder="Enter a long URL..."
          value={inputUrl}
          onChange={(e) => setInputUrl(e.target.value)}
        />
        <input
          type="text"
          placeholder="Optional custom slug"
          value={customSlug}
          onChange={(e) => setCustomSlug(e.target.value)}
        />
        <button onClick={handleShorten}>Shorten</button>
      </div>

      {urlHistory.length > 0 && <h2>Shortened URLs</h2>}

      <div className="url-history">
        {urlHistory.map((entry, index) => (
          <div className="url-entry" key={index}>
            <p><strong>Original:</strong> <a href={entry.original} target="_blank" rel="noreferrer">{entry.original}</a></p>
            <p>
              <strong>Short:</strong>
              <a href={entry.original} target="_blank" rel="noreferrer">{entry.short}</a>
              <button onClick={() => handleCopy(entry.short, index)}>
                {copiedIndex === index ? ' Copied' : ' Copy'}
              </button>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
