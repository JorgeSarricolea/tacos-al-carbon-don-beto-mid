import data from './data.json'

export default function MenuPage() {
  const { site, menu, note } = data
  return (
    <div className={`page family-${site.family} menu-page`}>
      <div className="atmosphere" aria-hidden="true" />
      <header className="top">
        <a className="brand" href="/">
          {site.logo ? (
            <img className="mark mark-logo" src={site.logo} alt={`Logo ${site.brand}`} width="40" height="40" />
          ) : (
            <span className="mark">{site.initials}</span>
          )}
          <span>{site.brand}</span>
        </a>
        <nav className="nav" aria-label="Principal">
          <a href="/">Inicio</a>
          <a href="/#zona">Cómo llegar</a>
        </nav>
        <a className="btn btn-accent btn-sm" href={site.whatsapp} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
      </header>
      <main>
        <section className="section menu-hero">
          <p className="kicker">{site.type} · {site.city}</p>
          <h1>Menú</h1>
          <p className="section-lead">{note}</p>
        </section>
        {menu.map((group) => (
          <section className="section menu-group" key={group.group}>
            <h2>{group.group}</h2>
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
          </section>
        ))}
      </main>
      <footer className="foot">
        <div>
          <strong style={{ color: 'var(--fg)' }}>{site.brand}</strong>
          <div>{site.hours}</div>
        </div>
        <div className="cta-row">
          <a className="btn btn-accent btn-sm" href={site.whatsapp} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a className="btn btn-ghost btn-sm" href={site.call}>
            {site.phone}
          </a>
        </div>
      </footer>
    </div>
  )
}
