
import React from 'react';
import ReactDom from 'react-dom/client';
import '../css/app.css';
import Router from './Routes';

ReactDom.createRoot(document.getElementById("app")!).render(
    <React.StrictMode>
        <Router/>
    </React.StrictMode>
)
