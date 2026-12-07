import { useState } from 'react'
import { ArrowDown, ArrowRight } from '@phosphor-icons/react'
import { detectLang, dicts, storeLang, type Lang } from './i18n'
import { CookieBanner, LangToggle, LegalDialog, Reveal, SiteForm, useDirLang } from './lib/ui'

const SLUG = 'torvo-glass-sidebar'
const BRAND = 'TORVO'
const VARIANT = 'b'

export default function App() {
  const [lang, setLang] = useState<Lang>(() => detectLang())
  const [menu, setMenu] = useState(false)
  const [legal, setLegal] = useState<'privacy' | 'terms' | null>(null)
  useDirLang(lang)
  const t = dicts[lang]

  const toggleLang = () => {
    const next: Lang = lang === 'en' ? 'ar' : 'en'
    setLang(next)
    storeLang(next)
  }

  const anchors = ['#story', '#rows', '#cta']

  return (
    <div className={`s1 s1-${VARIANT}`}>
      <a className="skip" href="#top">
        {t.nav.skip}
      </a>

      <header className="s1-nav">
        <div className="wrap s1-nav-inner">
          <a className="s1-brand" href="#top">
            {BRAND}
          </a>
          <nav className="s1-links" aria-label={BRAND}>
            {t.nav.links.map((label, index) => (
              <a key={label} href={anchors[index]}>
                {label}
              </a>
            ))}
          </nav>
          <div className="s1-actions">
            <LangToggle lang={lang} label={t.nav.lang} onToggle={toggleLang} />
            <a className="s1-nav-cta" href="#cta">
              {t.nav.cta}
            </a>
            <button
              type="button"
              className="s1-burger"
              aria-label={menu ? t.nav.close : t.nav.menu}
              onClick={() => setMenu(!menu)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
        {menu ? (
          <div className="s1-drawer">
            {t.nav.links.map((label, index) => (
              <a key={label} href={anchors[index]} onClick={() => setMenu(false)}>
                {label}
              </a>
            ))}
            <a href="#cta" onClick={() => setMenu(false)} className="s1-drawer-cta">
              {t.nav.cta}
            </a>
          </div>
        ) : null}
      </header>

      <main id="top">
        <section className="s1-hero">
          <img className="s1-hero-img" src="/photos/hero.jpg" alt={t.hero.photoAlt} />
          <div className="s1-hero-scrim" />
          <div className="wrap s1-hero-inner">
            <span className="s1-kicker">{t.hero.kicker}</span>
            <h1 className="s1-title">{t.hero.title}</h1>
            <p className="s1-line">{t.hero.line}</p>
            <div className="s1-hero-cta">
              <a className="btn s1-btn" href="#rows">
                {t.hero.cta}
                <ArrowRight size={16} weight="bold" />
              </a>
              <a className="s1-btn-ghost" href="#story">
                {t.hero.secondary}
              </a>
            </div>
            <a className="s1-scroll" href="#story">
              <ArrowDown size={15} weight="bold" />
              {t.hero.scroll}
            </a>
          </div>
        </section>

        <section id="story" className="s1-lede">
          <div className="wrap s1-lede-inner">
            <Reveal className="s1-lede-copy">
              <h2 className="s1-lede-title">{t.lede.title}</h2>
              <p className="s1-lede-body">{t.lede.body}</p>
            </Reveal>
            <Reveal delay={80} className="s1-lede-meta">
              {t.lede.meta.map((item) => (
                <div key={item.label} className="s1-meta-row">
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        <section id="rows" className="s1-rows">
          <div className="wrap">
            <Reveal className="s1-rows-head">
              <span className="eyebrow">{t.rows.eyebrow}</span>
              <h2 className="h2">{t.rows.title}</h2>
            </Reveal>
            <div className="s1-row-list">
              {t.rows.items.map((item, index) => (
                <Reveal key={item.title} delay={index * 60} className={`s1-row ${index % 2 === 1 ? 'is-flip' : ''}`}>
                  <div className="s1-row-media">
                    <img src={`/photos/p${index + 1}.jpg`} alt={item.photoAlt} loading="lazy" />
                  </div>
                  <div className="s1-row-copy">
                    <span className="s1-row-n">{item.n}</span>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="s1-stats">
          <div className="wrap s1-stats-inner">
            {t.stats.items.map((item, index) => (
              <Reveal key={item.label} delay={index * 50} className="s1-stat">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="s1-gallery">
          <div className="wrap s1-gallery-head">
            <span className="eyebrow">{t.gallery.eyebrow}</span>
            <h2 className="h2">{t.gallery.title}</h2>
          </div>
          <div className="s1-strip">
            {t.gallery.items.map((item, index) => (
              <figure key={item.caption} className="s1-strip-item">
                <img src={`/photos/g${index + 1}.jpg`} alt={item.caption} loading="lazy" />
                <figcaption>{item.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="s1-quote">
          <div className="wrap">
            <Reveal>
              <blockquote className="s1-quote-text">{t.quote.text}</blockquote>
              <p className="s1-quote-by">
                <strong>{t.quote.attribution}</strong>
                <span>{t.quote.role}</span>
              </p>
            </Reveal>
          </div>
        </section>

        <section id="cta" className="s1-cta">
          <div className="wrap s1-cta-inner">
            <Reveal className="s1-cta-copy">
              <span className="eyebrow">{t.cta.eyebrow}</span>
              <h2 className="h2">{t.cta.title}</h2>
              <p className="lede">{t.cta.body}</p>
              <ul className="s1-cta-list">
                {t.cta.bullets.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="s1-cap">{t.cta.note}</p>
            </Reveal>
            <Reveal delay={70} className="s1-cta-form">
              <SiteForm labels={t.form} layout="stacked" />
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="s1-footer">
        <div className="wrap s1-footer-inner">
          <div className="s1-footer-brand">
            <p className="s1-brand">{BRAND}</p>
            <p className="small">{t.footer.blurb}</p>
          </div>
          {t.footer.columns.map((column) => (
            <div key={column.title} className="s1-footer-col">
              <h4>{column.title}</h4>
              {column.links.map((link) => (
                <a key={link} href="#top" className="small">
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="wrap s1-footer-base">
          <p className="small">{t.footer.copyright}</p>
          <div className="s1-legal">
            <button type="button" className="link-btn" onClick={() => setLegal('privacy')}>
              {t.footer.privacy}
            </button>
            <button type="button" className="link-btn" onClick={() => setLegal('terms')}>
              {t.footer.terms}
            </button>
          </div>
        </div>
      </footer>

      <CookieBanner
        slug={SLUG}
        text={t.footer.cookieText}
        accept={t.footer.cookieAccept}
        decline={t.footer.cookieDecline}
        privacyLabel={t.footer.privacy}
        onPrivacy={() => setLegal('privacy')}
      />
      <LegalDialog
        open={legal !== null}
        title={legal === 'terms' ? t.footer.terms : t.footer.privacy}
        body={legal === 'terms' ? t.footer.termsBody : t.footer.privacyBody}
        closeLabel={t.footer.legalClose}
        onClose={() => setLegal(null)}
      />
    </div>
  )
}
