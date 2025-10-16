// React 18 imports
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Create root element using React 18's createRoot API
// This replaces the legacy ReactDOM.render() method
const root = ReactDOM.createRoot(document.getElementById('root'));

// Render the main App component into the DOM
root.render(<App />);