import React from 'react'
import './Header.css'

function Header() {
  return (
    <header className="site-header">
      <div className="logo" aria-label="ROOT Holding">
        ROOT
      </div>
      <nav className="main-nav" aria-label="Menu principal">
        <a href="#sobre">Sobre</a>
        <a href="#verticais">Verticais</a>
        <a href="#hub">Hub</a>
        <a href="#contato">Contato</a>
      </nav>
    </header>
  )
}

export default Header

