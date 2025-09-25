import { useState } from 'react'
import './App.css'

import { BrowserRouter as Router, Route, Routes, Link, Navigate } from 'react-router-dom';

import Detalle from './detalle'
import Favoritos from './Favoritos'
import Home from './Home'
import Informativa from './Informativa'
import Original from './Original'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Router>

        <nav className="c-menu">
          <Link to="/home">Home</Link>
          <Link to="/informativa">Informativa</Link>
          <Link to="/original">Original</Link>
          <Link to="/favoritos">Favoritos</Link>
        </nav>


      <Routes>
          <Route path="/home" element={<Home /> } />
          <Route path="/informativa" element={<Informativa /> } />
          <Route path="/original" element={<Original /> } />
          <Route path="/favoritos" element={<Favoritos /> } />
          <Route path="/detalle/:depto/:municipio" element={<Detalle /> } />
      </Routes>
    </Router>
    </>
  )
}

export default App
