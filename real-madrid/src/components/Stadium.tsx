import { photoSets, photos } from '../data/club'
import { entering, useScrollVar } from '../hooks/useScroll'
import { useLang } from '../i18n/lang'
import './Stadium.css'

export function Stadium() {
  const { t } = useLang()
  const figureRef = useScrollVar<HTMLElement>(entering)

  return (
    <section id="bernabeu" className="section stadium" aria-labelledby="stadium-title">
      <div className="wrap">
        <figure className="stadium__figure" ref={figureRef}>
          <img
            className="stadium__photo"
            sizes="(min-width: 90rem) 84rem, 94vw"
            srcSet={photoSets.bowl}
            src={photos.bowl}
            alt={t.stadium.photoAlt}
            width="1760"
            height="1000"
            loading="lazy"
            decoding="async"
          />
          <figcaption className="stadium__credit">
            {t.photoBy}{' '}
            <a href="https://commons.wikimedia.org/wiki/File:Estadio_Santiago_Bernabeu_(53988637843).jpg">
              Daniel from Glasgow
            </a>
            , CC BY 2.0
          </figcaption>
        </figure>

        <div className="stadium__grid">
          <h2 id="stadium-title" className="section__title">
            {t.stadium.title}
          </h2>
          <div className="stadium__body">
            <p>{t.stadium.body}</p>
            <div className="stadium__actions">
              <a className="btn btn--solid" href="#bernabeu">
                {t.stadium.book}
              </a>
              <a className="link" href="#bernabeu">
                {t.stadium.hours}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
