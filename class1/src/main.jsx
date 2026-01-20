import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import './qr.css'
import QrCode from './components/QrCode'
// import UserCard from './userCard'
// import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}

    {/* <UserCard/>, */}
<QrCode/>
  </StrictMode>,
)
