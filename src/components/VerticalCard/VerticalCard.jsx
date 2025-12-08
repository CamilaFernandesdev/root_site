import React from 'react'
import './VerticalCard.css'

function VerticalCard({ tag, title, description, linkText, isSoon, id }) {
  return (
    <article className="vertical-card" id={id}>
      <span className={`vertical-card__tag ${isSoon ? '--soon' : ''}`}>
        {tag}
      </span>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="vertical-card__link">{linkText}</span>
    </article>
  )
}

export default VerticalCard

