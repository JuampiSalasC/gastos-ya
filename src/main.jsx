
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import "./styles/styles.css";
import "./styles/navbar.css";
import "./styles/form.css";
import "./styles/expense-card.css";
import "./styles/home.css";



createRoot(document.getElementById('root')).render(
    <BrowserRouter>
      <App/>
    </BrowserRouter>
)
