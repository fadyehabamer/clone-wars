import { leadStory, stories } from '../data/club'
import { formatDayMonth } from '../data/format'
import { useInView } from '../hooks/useScroll'
import { useLang } from '../i18n/lang'
import { Bands } from './Bands'
import type { Strip } from './Bands'
import './News.css'

const leadStrips: Strip[] = [
  { top: 0, height: 30, left: 0, right: 12 },
  { top: 35, height: 30, left: 7, right: 0 },
  { top: 70, height: 30, left: 0, right: 22 },
]

export function News() {
  const { lang, t, say } = useLang()
  const [leadRef, seen] = useInView<HTMLElement>()

  return (
    <section id="latest" className="section news" aria-labelledby="news-title">
      <div className="wrap">
        <div className="section__head">
          <h2 id="news-title" className="section__title">
            {t.news.title}
          </h2>
          <a className="link" href="#latest">
            {t.news.all}
          </a>
        </div>

        <div className="news__grid">
          <article className="lead" ref={leadRef}>
            <a className="lead__link" href="#latest">
              <Bands
                className="lead__photo"
                src={leadStory.image}
                srcSet={leadStory.srcSet}
                sizes="(min-width: 64rem) 52vw, 94vw"
                alt={say(leadStory.alt)}
                strips={leadStrips}
                armed
                open={seen}
              />
              <p className="story__meta">
                <span className="story__section">{say(leadStory.section)}</span>
                <time dateTime={leadStory.date}>{formatDayMonth(leadStory.date, lang)}</time>
              </p>
              <h3 className="lead__title">{say(leadStory.title)}</h3>
            </a>
            {leadStory.summary && <p className="lead__summary">{say(leadStory.summary)}</p>}
          </article>

          <ul className="news__list">
            {stories.map((story) => (
              <li key={story.id}>
                <a className="story" href="#latest">
                  <img
                    className="story__thumb"
                    src={story.image}
                    alt={say(story.alt)}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="story__text">
                    <span className="story__meta">
                      <span className="story__section">{say(story.section)}</span>
                      <time dateTime={story.date}>{formatDayMonth(story.date, lang)}</time>
                    </span>
                    <span className="story__title">{say(story.title)}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
