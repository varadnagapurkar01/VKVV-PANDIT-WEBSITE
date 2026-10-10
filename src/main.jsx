import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { initGlobalAnalyticsListeners } from './services/analytics';

// Initialize GA4 custom event tracking for WhatsApp clicks and Booking events
initGlobalAnalyticsListeners();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
