import React from 'react'
import './Manifesto.css'

function Manifesto() {
  const phrases = [
    'Menos ruído, mais propósito.',
    'Inovação é ritmo, não velocidade.',
    'Crescer começa pelas raízes.',
  ]

  return (
    <section className="manifesto" aria-label="Manifesto ROOT">
      <ul>
        {phrases.map((phrase, index) => (
          <li key={index}>{phrase}</li>
        ))}
      </ul>
    </section>
  )
}

export default Manifesto

