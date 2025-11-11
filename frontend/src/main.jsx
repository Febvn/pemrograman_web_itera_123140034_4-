import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { GoogleOAuthProvider } from '@react-oauth/google';
import './index.css'

// Ganti YOUR_CLIENT_ID dengan Client ID dari Google Cloud Console Anda
const GOOGLE_CLIENT_ID = '746002128639-svp7qgk4chg6cf4jg9f2aes69islko84.apps.googleusercontent.com';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <App />
    </GoogleOAuthProvider>
  </React.StrictMode>,
)