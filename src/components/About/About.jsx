import React from 'react'
import './About.css'

function About() {
  return (
    <section className="about" id="sobre">
      <div className="about__container">
        <div>
          <h2>Sobre a ROOT</h2>
          <p>
            A ROOT é uma holding de inovação que conecta pessoas, ideias e
            negócios. Somos a fundação de um ecossistema criativo em
            crescimento.
          </p>
        </div>
        <div className="about__visual" role="presentation"></div>
      </div>
    </section>
  )
}

export default About

