import React from 'react'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Moviedetail from './pages/Moviedetail'

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/home' element={<Home />} />
        <Route path ='/movie/:id'element={<Moviedetail />}/>
      </Routes>
    </>
  )
}

export default App
