import { createRoot } from 'react-dom/client'
import '@fortawesome/fontawesome-free/css/all.min.css'
import './index.css'
import MainContent from './component/MainContent.jsx'
import Navbar from './component/Navbar.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  //   <App />
  // </StrictMode>,
  <>
  <Navbar/>
  <MainContent/>
  </>
)
