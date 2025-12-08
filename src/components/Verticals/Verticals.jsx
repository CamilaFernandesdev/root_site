import React from 'react'
import VerticalCard from '../VerticalCard/VerticalCard'
import './Verticals.css'

function Verticals() {
  const verticals = [
    {
      id: 'hub',
      tag: 'Agora',
      title: 'ROOT Innovation Hub',
      description:
        'Espaço fluido de criação, prototipagem e conexões. O ambiente ideal para co-criar futuros desejáveis.',
      linkText: 'Saiba mais',
      isSoon: false,
    },
    {
      id: null,
      tag: 'Agora',
      title: 'ROOTgência',
      description:
        'Agência e software house criativa que alinha tecnologia, experiência e narrativa para gerar valor real.',
      linkText: 'Explorar',
      isSoon: false,
    },
    {
      id: null,
      tag: 'Em breve',
      title: 'ROOT Ventures',
      description:
        'Plataforma de investimento para nutrir negócios que partilham nossa visão de futuro humano e sustentável.',
      linkText: 'Registrar interesse',
      isSoon: true,
    },
    {
      id: null,
      tag: 'Em breve',
      title: 'ROOT Labs',
      description:
        'Laboratório experimental para pesquisas aplicadas em interfaces naturais, IA e bio-inspiração.',
      linkText: 'Receber novidades',
      isSoon: true,
    },
  ]

  return (
    <section className="verticals" id="verticais">
      <header className="section-header">
        <h2>Nossas Verticais</h2>
        <p>
          Um ecossistema vivo que evolui com propósito. Conheça as frentes que
          cultivam inovação na ROOT.
        </p>
      </header>
      <div className="verticals__grid">
        {verticals.map((vertical, index) => (
          <VerticalCard
            key={index}
            id={vertical.id}
            tag={vertical.tag}
            title={vertical.title}
            description={vertical.description}
            linkText={vertical.linkText}
            isSoon={vertical.isSoon}
          />
        ))}
      </div>
    </section>
  )
}

export default Verticals

