import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import Header from './Header.jsx'
import Home from './Home.jsx'
import Login from './login.jsx'
import Registration from './registration.jsx'
import Catalogue from './catalogue.jsx'
import Cart from './cart.jsx'

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/Registration" element={<Registration />} />
        <Route path="/Catalogue" element={<Catalogue />} />
        <Route path="/Cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
