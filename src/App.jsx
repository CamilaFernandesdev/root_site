import React from 'react'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Verticals from './components/Verticals/Verticals'
import Manifesto from './components/Manifesto/Manifesto'
import Footer from './components/Footer/Footer'

function App() {
  return (
    <div className="page">
      <Header />
      <main>
        <Hero />
        <About />
        <Verticals />
        <Manifesto />
      </main>
      <Footer />
    </div>
  )
}

export default App

