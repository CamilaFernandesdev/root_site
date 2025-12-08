import React from 'react'
import './Footer.css'

function Footer() {
  return (
    <footer className="site-footer" id="contato">
      <div className="footer__brand">
        <span className="logo logo--footer">ROOT</span>
        <p>Holding de inovação orgânica e humana.</p>
      </div>
      <div className="footer__info">
        <div>
          <h4>Contato</h4>
          <a href="mailto:contato@root.eco">contato@root.eco</a>
          <span>+55 11 1234-5678</span>
        </div>
        <div>
          <h4>Redes</h4>
          <a href="#" aria-label="LinkedIn ROOT">
            LinkedIn
          </a>
          <a href="#" aria-label="Instagram ROOT">
            Instagram
          </a>
          <a href="#" aria-label="Behance ROOT">
            Behance
          </a>
        </div>
      </div>
      <p className="footer__note">
        © ROOT Holding. Cultivando futuros desde 2025.
      </p>
    </footer>
  )
}

export default Footer

