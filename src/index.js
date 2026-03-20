import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './components/App';

const container = document.getElementById('root');
const root = ReactDOM.createRoot(container);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// So, in the end, this code creates the root DOM node in which React will render our App component. 
// Once again, the root variable represents the root DOM node that React uses to render its components, 
// and it is located inside of the div with an id of 'root'.
