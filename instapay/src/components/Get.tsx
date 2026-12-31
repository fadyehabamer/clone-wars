import small from '../assets/photos/seafront-small.webp'
import large from '../assets/photos/seafront.webp'
import { LINKS } from '../data/content'
import { useLang } from '../i18n/lang'
import { Chevrons } from './Chevrons'
import './Get.css'

export function Get() {
  const { t } = useLang()
  const g = t.get

  return (
    <section className="get" id="get">
      <img
        className="get__photo"
        src={large}
        srcSet={`${small} 900w, ${large} 1920w`}
        sizes="100vw"
        alt=""
        loading="lazy"
        decoding="async"
      />
      <div className="get__panel">
        <Chevrons className="get__mark" />
        <h2>{g.title}</h2>
        <p>{g.lede}</p>
        <div className="get__links">
          <a className="btn" href={LINKS.ios}>
            {g.ios}
          </a>
          <a className="btn" href={LINKS.android}>
            {g.android}
          </a>
        </div>
        <p className="get__note">{g.note}</p>
      </div>
    </section>
  )
}
