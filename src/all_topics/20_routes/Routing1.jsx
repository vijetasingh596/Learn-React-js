import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router'
import Navbar from '../../components/Navbar'
import Home from '../../pages/Home'
import Careers from '../../pages/Careers'
import About from '../../pages/About'

const Routing1 = () => {
  return (
    <div>         
         <BrowserRouter>
         <Navbar/>
         <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/about' element={<About/>}/>
            <Route path='/careers' element={<Careers/>}/>
         </Routes>
         </BrowserRouter>
    </div>
  )
}

export default Routing1