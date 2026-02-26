import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import Home from './components/Home/Home'
import Header from './components/Header/Header'
import About from './components/About/About'

function App() {
  
  return (
    <>
      <Header/>
      <Home />
      <About />
    </>
  )
}

export default App
