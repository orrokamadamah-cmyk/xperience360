import React, { useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { mountViewer } from './viewer.js';
import './tour.css';

function ApartmentTour() {
  const tourRef = useRef(null);
  useEffect(() => mountViewer(tourRef.current), []);
  return (
    <main ref={tourRef} className="tour" aria-label="Apartment C.02 virtual tour">
      <div className="stage" id="stage">
        <img className="poster" id="poster" alt="" src="./photos/C02-01-Living-Room-360-preview.jpg" />
        <canvas id="panorama" tabIndex={0} role="region" aria-label="360° view of the living room" aria-describedby="hint"></canvas>
      </div>
      <div className="scrim" aria-hidden="true"></div>

      <header className="top">
        <div className="brand">
          <a className="icon tour-back" href="./" aria-label="Back to Xperience360" title="Back to Xperience360">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" /></svg>
          </a>
          <div><div className="brand-name">The Langdon</div><div className="apartment">Apartment C.02</div></div>
        </div>
        <div className="header-actions">
          <button className="motion" id="motion" type="button" aria-pressed="false">Use motion</button>
          <button className="icon top-control" id="fullscreen" type="button" aria-label="Enter full screen" title="Enter full screen">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/></svg>
        </button>
        </div>
      </header>

      <div className="side-controls" aria-label="View controls">
        <button className="icon" id="zoom-in" type="button" aria-label="Zoom in" title="Zoom in"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6v12M6 12h12"/></svg></button>
        <button className="icon" id="zoom-out" type="button" aria-label="Zoom out" title="Zoom out"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12"/></svg></button>
        <button className="icon" id="reset" type="button" aria-label="Reset view" title="Reset view"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11a8 8 0 1 1 2.4 6.7M4 5v6h6"/></svg></button>
      </div>

      <div className="bottom">
        <div className="room-row">
          <div className="room" aria-live="polite" aria-atomic="true">
            <div className="eyebrow"><span>360° tour</span><span className="dash"></span><span id="room-count">01 / 06</span></div>
            <h1 id="room-title">Living room</h1>
          </div>
          <p id="hint">Tap to hide controls · Drag to look around<span className="desktop-hint"> · Scroll to zoom</span></p>
          <nav className="arrows" aria-label="Previous and next room">
            <button className="icon prev" id="previous" type="button" aria-label="Previous room" title="Previous room"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg></button>
            <button className="next" id="next" type="button"><span>Next</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></button>
          </nav>
        </div>
        <nav className="rooms" id="rooms" aria-label="Choose a room"></nav>
      </div>
      <p className="status" id="status" role="status" hidden></p>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<ApartmentTour />);
