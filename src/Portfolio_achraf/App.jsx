import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { projects, skills, education, GITHUB, LINKEDIN, MAIL, WHATSAPP } from './data'
import cv from './CV_Achraf.pdf'
import './portfolio.css'

const images = import.meta.glob('./Img/*', { eager: true, import: 'default' })

const links = [['projets', 'Projets'], ['competences', 'Compétences'], ['formation', 'Formation'], ['contact', 'Contact']]

function Img({ name, alt }) {
  const [failed, setFailed] = useState(false)
  const src = images[`./Img/${name}`]
  if (!src || failed) return <div className="noimg" role="img" aria-label={alt}>{alt}</div>
  return <img src={src} alt={alt} onError={() => setFailed(true)} />
}

function Nav() {
  const [open, setOpen] = useState(false)
  return (
    <header className="nav">
      <a href="#top" className="logo">Achraf.</a>
      <button className="burger" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      <nav className={open ? 'open' : ''}>
        {links.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
    </header>
  )
}

function Work() {
  const [filter, setFilter] = useState(null)
  const shown = filter ? projects.filter(p => p.tech.includes(filter)) : projects
  const used = [...new Set(projects.flatMap(p => p.tech))]
  return (
    <section id="projets">
      <h2>Mes projets</h2>
      <div className="filters">
        {[null, ...used].map(t => (
          <button key={t ?? 'all'} aria-pressed={filter === t} onClick={() => setFilter(t)}>{t ?? 'Tous'}</button>
        ))}
      </div>
      <div className="projects">
        {shown.map(p => (
          <article key={p.title}>
            <div className="shot"><Img name={p.img} alt={p.title} /></div>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
            <p className="tech">{p.tech.join(', ')}</p>
            <a href={p.link} target="_blank" rel="noreferrer">Voir le code</a>
          </article>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  const [status, setStatus] = useState('idle')
  const send = async e => {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      await emailjs.sendForm('service_achraf', 'template_achraf', form, { publicKey: 'Ah-cnil99u77tXanh' })
      form.reset()
      setStatus('sent')
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }
  return (
    <section id="contact" className="band">
      <div>
        <h2>Vous cherchez un stagiaire Full-Stack ?</h2>
        <p>Écrivez-moi, je cherche un stage de 2ème année.</p>
        <p><a href={`mailto:${MAIL}`}>{MAIL}</a><br />
          <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>{' '}
          <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a></p>
      </div>
      <form onSubmit={send}>
        <label>Nom complet<input name="name" required /></label>
        <label>Email<input name="email" type="email" required /></label>
        <label>Message<textarea name="message" rows="4" required /></label>
        <button className="btn" disabled={status === 'sending'}>{status === 'sending' ? 'Envoi en cours' : 'Envoyer le message'}</button>
        <p role="status">
          {status === 'sent' && 'Message envoyé, merci !'}
          {status === 'error' && `Le message n’est pas parti. Écrivez directement à ${MAIL}.`}
        </p>
      </form>
    </section>
  )
}

function WhatsApp() {
  const [open, setOpen] = useState(false)
  const options = [
    ['Proposer un stage', 'nous aimerions vous proposer un stage en Développement Full Stack.'],
    ['Projet freelance', 'j’ai un projet web à vous confier.'],
    ['Opportunité d’emploi', 'nous souhaitons échanger au sujet d’une opportunité professionnelle.'],
    ['Échange professionnel', 'je souhaite échanger avec vous.'],
  ]
  return (
    <div className="wa">
      {open && <div className="wa-box">
        {options.map(([label, msg]) => (
          <a key={label} target="_blank" rel="noreferrer"
            href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Bonjour Achraf, ' + msg)}`}>{label}</a>
        ))}
      </div>}
      <button className="btn" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Fermer' : 'WhatsApp'}</button>
    </div>
  )
}

export default function App() {
  return (
    <>
      <Nav />
      <main id="top">
        <section className="hero">
          <div>
            <h1>Achraf Ait Bouiderran</h1>
            <p className="lead">Développeur Full-Stack à Meknès. Je construis des applications web, du design à la base de données.</p>
            <a className="btn" href={cv} download="CV_Achraf.pdf">Télécharger mon CV</a>
            <a className="btn ghost" href="#projets">Voir mes projets</a>
          </div>
          <div className="arch"><Img name="achraf.png" alt="Achraf Ait Bouiderran" /></div>
        </section>
        <div className="zellige" aria-hidden="true" />
        <Work />
        <section id="competences">
          <h2>Ce que je sais utiliser</h2>
          {Object.entries(skills).map(([group, list]) => (
            <div className="row" key={group}>
              <h3>{group}</h3>
              <ul>{list.map(s => <li key={s}>{s}</li>)}</ul>
            </div>
          ))}
        </section>
        <section id="formation">
          <h2>Formation</h2>
          {education.map(([year, title, place]) => (
            <div className="row" key={year + title}>
              <p>{year}</p>
              <div><h3>{title}</h3><p>{place}</p></div>
            </div>
          ))}
          <p>Langues : arabe et amazighe (maternelles), français (intermédiaire), anglais (débutant).</p>
        </section>
        <Contact />
      </main>
      <footer>© 2026 Achraf Ait Bouiderran</footer>
      <WhatsApp />
    </>
  )
}
