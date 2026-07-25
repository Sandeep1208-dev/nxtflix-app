import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { WatchLaterProvider } from './context/WatchLaterContext.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <WatchLaterProvider>
        <App />
      </WatchLaterProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
