import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import 'antd/dist/reset.css'; // или 'antd/dist/antd.css' если не reset

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);