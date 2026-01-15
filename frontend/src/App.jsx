import { useState } from 'react'
import {Route, Router, Link} from 'react-router-dom'
import './App.css'

function App() {

  return (
    <>
    <div className='container'>
      <Router>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Router>

    </div>

      
    </>
  )
}

export default App
