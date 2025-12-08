import React from 'react'
import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="hero__content">
        <p className="eyebrow">Japandi Tech</p>
        <h1>A raiz da inovação.</h1>
        <p className="subtitle">
          Criamos conexões entre tecnologia, design e propósito.
        </p>
        <a className="button" href="#verticais">
          Explorar Verticais
        </a>
      </div>
      <div className="hero__visual" role="presentation"></div>
    </section>
  )
}

export default Hero

