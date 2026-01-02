import React from 'react'
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Portfolio from './pages/Portfolio';
import Header from './components/Header';
import Footer from './components/Footer';
function App() {
  return (
    <div>
      <Header/>
  <div className='h-145 font-sans'>
      <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/About' element={<About/>}/>
      <Route path='/Portfolio' element={<Portfolio/>}/>
      <Route path='/Contact' element={<Contact/>}/>

      
    </Routes>
  </div>

    <Footer/>
</div>
 )
}

export default App