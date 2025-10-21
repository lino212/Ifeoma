import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'
import App from './App.jsx'
import SalesApp from '../../../Desktop/SalesApp.jsx'
import Header from './Header.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Home.jsx'
import Contact from './Contact.jsx'
import Footer from './Footer.jsx'
import About from './About.jsx'
import Fetch from './Fetch.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>} />
      <Route path='/about' element={<About/>} />
      <Route path='/contact' element={<Contact/>} />
      <Route path='/fetch' element={<Fetch/>} />

    
    </Routes>
    <Footer/>


    </BrowserRouter>
    
    
  </StrictMode>,
)
