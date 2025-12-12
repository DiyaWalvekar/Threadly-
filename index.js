import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import { Provider } from 'react-redux';
import store from './store';
import './index.css';
import { BrowserRouter as Router } from 'react-router-dom';
import 'typeface-varela-round';

// Polyfill for Node.js buffer (fixes htmlparser2 / safe-buffer errors)
import { Buffer } from 'buffer';
window.Buffer = window.Buffer || Buffer;

ReactDOM.render(
  <Router>
    <Provider store={store}>
      <App />
    </Provider>
  </Router>,
  document.getElementById('root')
);
