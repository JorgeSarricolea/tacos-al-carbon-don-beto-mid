import { useEffect, useState } from 'react'
import './App.css'
import Featured from './projects/Featured.jsx'
import projectData from './projects/data.json'

const HAS_PROJECTS = projectData.projects.length > 0
const HAS_MENU = true

const WHATSAPP = "https://wa.me/5219992031930?text=Hola%20Tacos%20Don%20Beto%2C%20vi%20su%20p%C3%A1gina%20y%20quiero%20el%20men%C3%BA%20/%20horario."
const MAPS = "https://www.google.com/maps/place/Tacos+al+carb%C3%B3n+Don+Beto+MID/@21.0157064,-89.6862432,17z/data=!3m1!4b1!4m6!3m5!1s0x8f5675dd9dc14641:0xbf4a7c70117be891!8m2!3d21.0157064!4d-89.6862432!16s%2Fg%2F11vwvx3cxd"
const CALL = "tel:+5219992031930"
const BRAND = "Tacos Don Beto MID"
const BRAND_SUB = "Estilo Jalisco"
const ABOUT = null
const CITY = "Mérida, Yucatán"
const PHONE = "999 203 1930"
const TYPE = "Taquería estilo Jalisco"
const EMAILS = []
const LOGO = "/brief/logo.jpg"
const ADDRESS = "C. 15 Norte, Gran Santa Fe, 97314 Mérida, Yuc."
const HOURS = "Viernes y sábado 5:00 p.m. – 12:00 a.m. · Domingo 5:00 p.m. – 11:30 p.m. · Lunes a jueves cerrado"
const RATING = "4.8★ · 330 opiniones"
const INITIALS = "DB"
const HEADLINE = "Tacos al carbón, tortillas a mano."
const LEDE = "Sirloin, chorizo, lengua y más, con barra de salsas en Gran Santa Fe. Viernes a domingo por la noche."
const WHY = "Puesto limpio, porciones generosas y atención directa. Las tortillas salen del comal al momento."
const FAMILY = "service"
const URGENCY = ""
const HERO = "/brief/parrilla.jpg"
const POINTS = [
  "Tortillas hechas a mano",
  "Barra de salsas de autoservicio",
  "Servicio para eventos"
]
const SERVICES = [
  { title: "En el local", blurb: "Mesas al aire libre en C. 15 Norte, Gran Santa Fe. Los fines de semana hay fila: llega temprano." },
  { title: "Para llevar", blurb: "Pide por WhatsApp o al 999 203 1930 y recoge en el puesto." },
  { title: "Servicio para eventos", blurb: "También atienden eventos. WhatsApp 999 203 1930 o 33 3787 0962." },
  { title: "Barra de salsas", blurb: "Autoservicio con guacamole, habanero, salsas verdes y rojas, cebolla, chile y limón." }
]
const REVIEWS = [
  { text: "Pedí de sirloin, campechano y de chiles rellenos, todos muy buenos. La tortilla hecha a mano se agradece, bien servidos y de muy buen sabor.", author: "David GS · Google Maps" },
  { text: "Los mejores tacos del poniente. Deliciosos los tacos de sirloin, tripa y las salsas. Los tacos son con tortilla a mano recién preparada.", author: "Santiago Canul · Google Maps" },
  { text: "Desde que llegamos el lugar me dio muy buena impresión por lo limpio, a pesar de estar en la calle. Las personas que te atienden, incluido Don Beto, son muy amables.", author: "Tere Hernández · Google Maps" }
]
const GALLERY = [
  { src: "/brief/tacos.jpg", caption: "Tacos con guacamole y pico de gallo", year: "" },
  { src: "/brief/barra-salsas.jpg", caption: "Barra de salsas", year: "" },
  { src: "/brief/puesto-noche.jpg", caption: "El puesto de noche en Gran Santa Fe", year: "" },
  { src: "/brief/puesto.jpg", caption: "Mostrador y parrilla", year: "" },
  { src: "/brief/comal.jpg", caption: "Tortillas al comal", year: "" },
  { src: "/brief/taco-salsa.jpg", caption: "Tacos con salsa verde", year: "" },
  { src: "/brief/carbon.jpg", caption: "Carne y verduras al carbón", year: "" },
  { src: "/brief/menu-puesto.jpg", caption: "Menú del puesto", year: "" }
]
const GALLERY_LEAD = "Fotos del puesto, la parrilla y la barra de salsas."
const SERVICES_HEADING = "Cómo pedir"
const SERVICES_LEAD = "Come en el puesto, pide para llevar o arma tu evento."
const MENU_NOTE = "Precios del menú fotografiado en el puesto. Confírmalos en el local o por WhatsApp."
const MENU = [{"group": "Tacos", "items": [{"name": "Sirloin", "price": 38, "note": ""}, {"name": "Chorizo", "price": 38, "note": ""}, {"name": "Campechano", "price": 38, "note": ""}, {"name": "Cachete", "price": 38, "note": ""}, {"name": "Cabeza surtida", "price": 38, "note": ""}, {"name": "Ojo", "price": 38, "note": ""}, {"name": "Cartílago", "price": 38, "note": ""}, {"name": "Labio", "price": 45, "note": ""}, {"name": "Lengua", "price": 55, "note": ""}]}, {"group": "Con queso", "items": [{"name": "Sencilla", "price": 32, "note": ""}, {"name": "Sirloin", "price": 50, "note": ""}, {"name": "Chorizo", "price": 50, "note": ""}, {"name": "Cachete", "price": 50, "note": ""}, {"name": "Labio", "price": 55, "note": ""}, {"name": "Taco de chile relleno", "price": 55, "note": "De queso y carne a tu elección"}, {"name": "Lengua", "price": 65, "note": ""}, {"name": "Vampiro", "price": 50, "note": ""}, {"name": "Taquiqueso", "price": 95, "note": ""}]}, {"group": "Bebidas", "items": [{"name": "Agua purificada 500 ml", "price": 20, "note": ""}, {"name": "Aguas naturales 500 ml", "price": 25, "note": "Crema de coco, limón con chía, jamaica, maracuyá, pepino hierbabuena, frutos rojos, limonada rosa, naranja agria, horchata, mango"}, {"name": "Refrescos 500 ml", "price": 30, "note": ""}]}, {"group": "Postres", "items": [{"name": "Postres", "price": 35, "note": ""}]}]
const FACEBOOK = "https://www.facebook.com/p/Tacos-don-Beto-MID-61558610603821/"
const INSTAGRAM = "https://www.instagram.com/tacosdonbetomid/"
const FAQS = [
  { q: "¿Qué días abren?", a: "Viernes y sábado de 5:00 p.m. a 12:00 a.m. Domingo de 5:00 p.m. a 11:30 p.m. Lunes a jueves cerrado." },
  { q: "¿Dónde están?", a: "C. 15 Norte, Gran Santa Fe, 97314 Mérida, Yuc. El mapa de esta página abre la ruta en Google Maps." },
  { q: "¿Los precios del menú están vigentes?", a: "Son los del menú fotografiado en el puesto. Confírmalos en el local o por WhatsApp." }
]

const serviceViews = {
  urgent: (
    <div className="service-rows">
      {SERVICES.map((s, i) => (
        <article className="service-row reveal" key={s.title}>
          <span className="n">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <h3>{s.title}</h3>
            <p>{s.blurb}</p>
          </div>
        </article>
      ))}
    </div>
  ),
  emergency: (
    <div className="service-chips">
      {SERVICES.map((s) => (
        <span className="service-chip reveal" key={s.title}>{s.title}</span>
      ))}
    </div>
  ),
  project: (
    <ul className="checklist">
      {SERVICES.map((s) => (
        <li className="reveal" key={s.title}>
          <div>
            <h3>{s.title}</h3>
            <p>{s.blurb}</p>
          </div>
        </li>
      ))}
    </ul>
  ),
  service: (
    <ul className="checklist">
      {SERVICES.map((s) => (
        <li className="reveal" key={s.title}>
          <div>
            <h3>{s.title}</h3>
            <p>{s.blurb}</p>
          </div>
        </li>
      ))}
    </ul>
  ),
}

export default function App() {
  const [galleryLimit, setGalleryLimit] = useState(18)
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -8% 0px' },
    )
    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [])

  const servicesView = serviceViews[FAMILY] || serviceViews.service

  return (
    <div className={`page family-${FAMILY}`}>
      <div className="atmosphere" aria-hidden="true" />
      <header className="top">
        <a className="brand" href="#inicio">
          {LOGO ? (
            <img className="mark mark-logo" src={LOGO} alt={`Logo ${BRAND}`} width="40" height="40" />
          ) : (
            <span className="mark">{INITIALS}</span>
          )}
          <span>{BRAND}</span>
        </a>
        <nav className="nav" aria-label="Principal">
          {HAS_PROJECTS ? <a href="/proyectos/">Proyectos</a> : null}
          {HAS_MENU ? <a href="#menu">Menú</a> : null}
          <a href="#servicios">{SERVICES_HEADING}</a>
          {ABOUT ? <a href="#quienes-somos">Nosotros</a> : null}
          <a href="#zona">Zona</a>
          <a href="#reseñas">Reseñas</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="btn btn-accent btn-sm" href={WHATSAPP} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
      </header>

      {URGENCY ? (
        <div className="urgency">
          {URGENCY} {PHONE}
        </div>
      ) : null}

      <main>
        <section className="hero" id="inicio">
          <div className="hero-media">
            <img src={HERO} alt={`${BRAND} — ${TYPE} en ${CITY}`} width="1600" height="900" />
            <div className="hero-scrim" aria-hidden="true" />
          </div>
          <div className="hero-copy">
            <p className="kicker">{TYPE} · {CITY}</p>
            <p className={`brand-hero${BRAND.length > 28 ? ' brand-long' : ''}`}>{BRAND}</p>
            {BRAND_SUB ? <p className="brand-sub">{BRAND_SUB}</p> : null}
            <h1 className="headline">{HEADLINE}</h1>
            <p className="lede">{LEDE}</p>
            <div className="meta">
              {RATING ? <span>{RATING}</span> : null}
              <span>{PHONE}</span>
            </div>
            <div className="cta-row">
              <a className="btn btn-accent" href={WHATSAPP} target="_blank" rel="noreferrer">
                {FAMILY === 'emergency' ? 'WhatsApp ahora' : 'WhatsApp'}
              </a>
              <a className="btn btn-ghost" href={CALL}>
                Llamar
              </a>
              <a className="btn btn-ghost" href={MAPS} target="_blank" rel="noreferrer">
                Ver en Maps
              </a>
              {HAS_MENU ? (
                <a className="btn btn-ghost" href="/menu/">
                  Ver menú
                </a>
              ) : null}
            </div>
          </div>
        </section>

        {HAS_MENU ? (
        <section className="section" id="menu">
          <h2 className="reveal">Menú</h2>
          <p className="section-lead reveal">{MENU_NOTE}</p>
          {MENU.map((group) => (
            <div className="menu-group reveal" key={group.group}>
              <h3>{group.group}</h3>
              <ul className="menu-list">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <div className="menu-row">
                      <span className="menu-name">{item.name}</span>
                      <span className="menu-dots" aria-hidden="true" />
                      {item.price != null ? <span className="menu-price">${item.price}</span> : null}
                    </div>
                    {item.note ? <p className="menu-note">{item.note}</p> : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="cta-row" style={{ marginTop: '1.2rem' }}>
            <a className="btn btn-accent" href="/menu/">Abrir menú completo</a>
          </div>
        </section>
        ) : null}

        <section className="section" id="servicios">
          <h2 className="reveal">{SERVICES_HEADING}</h2>
          <p className="section-lead reveal">{SERVICES_LEAD}</p>
          {servicesView}
        </section>

        <section className="section" id="por-que">
          <h2 className="reveal">Por qué nosotros</h2>
          <p className="section-lead reveal">{WHY}</p>
          <div className="points">
            {POINTS.map((p) => (
              <div className="point reveal" key={p}>
                <strong>{p}</strong>
              </div>
            ))}
          </div>
        </section>

        {ABOUT ? (
        <section className="section about" id="quienes-somos">
          <h2 className="reveal">{ABOUT.title || 'Quiénes somos'}</h2>
          <div className="about-text">
            <p className="reveal"><strong>Misión.</strong> {ABOUT.mision}</p>
            <p className="reveal"><strong>Visión.</strong> {ABOUT.vision}</p>
          </div>
          <h3 className="reveal">Objeto social</h3>
          {(ABOUT.groups || []).map((g) => (
            <div className="about-group reveal" key={g.title}>
              <h4>{g.title}</h4>
              <ul>
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
        ) : null}

        <section className="section" id="reseñas">
          <h2 className="reveal">Reseñas</h2>
          <p className="section-lead reveal">
            {RATING ? `En Google Maps: ${RATING}.` : 'Revisa opiniones en Google Maps y escríbenos.'}
          </p>
          <div className="reviews">
            {REVIEWS.map((r, i) => (
              <blockquote className="review reveal" key={i}>
                <p>“{r.text}”</p>
                <span>— {r.author}</span>
              </blockquote>
            ))}
          </div>
        </section>

        {HAS_PROJECTS ? <Featured /> : (
        <section className="section" id="galeria">
          <h2 className="reveal">Galería</h2>
          <p className="section-lead reveal">{GALLERY_LEAD}</p>
          {GALLERY.length ? (
            <>
              <div className="gallery">
                {GALLERY.slice(0, galleryLimit).map((item) => (
                  <figure className="gallery-item" key={item.src}>
                    <img src={item.src} alt={item.caption || ''} width="800" height="600" loading="lazy" />
                    {item.caption ? <figcaption>{item.caption}</figcaption> : null}
                  </figure>
                ))}
              </div>
              {GALLERY.length > galleryLimit ? (
                <div className="gallery-more">
                  <button
                    type="button"
                    className="btn btn-accent"
                    onClick={() => setGalleryLimit((n) => Math.min(n + 24, GALLERY.length))}
                  >
                    Ver más proyectos ({GALLERY.length - galleryLimit} restantes)
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => setGalleryLimit(GALLERY.length)}
                  >
                    Ver todos ({GALLERY.length})
                  </button>
                </div>
              ) : null}
            </>
          ) : (
            <p className="gallery-empty reveal">Más fotos pronto — escríbenos por WhatsApp.</p>
          )}
        </section>
        )}

        <section className="section" id="zona">
          <h2 className="reveal">Zona y horario</h2>
          <div className="split">
            <div className="map-card reveal">
              <h3>Dónde</h3>
              <p>{ADDRESS}</p>
              <a className="btn btn-accent" href={MAPS} target="_blank" rel="noreferrer">
                Abrir en Google Maps
              </a>
            </div>
            <div className="hours-card reveal">
              <h3>Horario</h3>
              <p>{HOURS}</p>
              {EMAILS.map((email) => (
                <p key={email}>
                  <a href={`mailto:${email}`}>{email}</a>
                </p>
              ))}
              <div className="cta-row">
                <a className="btn btn-accent" href={WHATSAPP} target="_blank" rel="noreferrer">
                  Confirmar por WhatsApp
                </a>
                <a className="btn btn-ghost" href={CALL}>
                  Llamar
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section faq" id="faq">
          <h2 className="reveal">FAQ</h2>
          <p className="section-lead reveal">Preguntas frecuentes antes de escribirnos.</p>
          {FAQS.map((f) => (
            <details className="reveal" key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </section>
      </main>

      <footer className="foot">
        <div>
          <strong style={{ color: 'var(--fg)' }}>{BRAND}</strong>
          <div>{TYPE} · {CITY}</div>
          {FACEBOOK ? <div><a href={FACEBOOK} target="_blank" rel="noreferrer">Facebook</a></div> : null}
          {INSTAGRAM ? <div><a href={INSTAGRAM} target="_blank" rel="noreferrer">Instagram</a></div> : null}
        </div>
        <div className="cta-row">
          <a className="btn btn-accent btn-sm" href={WHATSAPP} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a className="btn btn-ghost btn-sm" href={CALL}>
            {PHONE}
          </a>
        </div>
      </footer>
    </div>
  )
}
