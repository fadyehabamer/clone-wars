import { useEffect, useRef } from 'react'
import type { KeyboardEvent, MouseEvent } from 'react'
import { ageOn, formatFullDate } from '../data/format'
import { portrait } from '../data/people'
import type { Player } from '../data/people'
import { playerFacts } from '../data/playerFacts'
import { useLang } from '../i18n/lang'
import './PlayerDialog.css'

interface PlayerDialogProps {
  player: Player
  onClose: () => void
  /** Move to the previous (-1) or next (1) player in the list being shown. */
  onStep: (delta: -1 | 1) => void
}

export function PlayerDialog({ player, onClose, onStep }: PlayerDialogProps) {
  const { lang, t } = useLang()
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog || dialog.open) return
    if (typeof dialog.showModal === 'function') dialog.showModal()
    else dialog.setAttribute('open', '')
  }, [])

  const close = () => {
    const dialog = ref.current
    // Closing the native dialog fires its close event, which calls onClose.
    if (dialog?.open && typeof dialog.close === 'function') dialog.close()
    else onClose()
  }

  const onBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) close()
  }

  const onKeys = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'ArrowLeft') onStep(-1)
    if (event.key === 'ArrowRight') onStep(1)
  }

  const photo = portrait(player.slug)
  const facts = playerFacts[player.slug]
  const keeper = player.position === 'Goalkeeper'
  const country = t.countries[player.country]
  const height = facts
    ? `${new Intl.NumberFormat(t.locale, { minimumFractionDigits: 2 }).format(facts.height)} m`
    : ''

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="sheet-name"
      onClose={onClose}
      onClick={onBackdrop}
      onKeyDown={onKeys}
    >
      <div className="sheet__inner">
        <div className="sheet__frame">
          {photo ? (
            <img className="sheet__photo" src={photo} alt="" width="480" height="600" />
          ) : (
            <span className="sheet__blank figures" aria-hidden="true">
              {player.number}
            </span>
          )}
        </div>

        <div className="sheet__body">
          <p className="sheet__number figures" aria-hidden="true">
            {player.number}
          </p>
          <h3 id="sheet-name" className="sheet__name">
            {player.name}
          </h3>
          <p className="sheet__role">
            {t.squad.positions[player.position]}, {country}
            {player.role && <strong>{t.squad.roles[player.role]}</strong>}
          </p>
          {!photo && <p className="sheet__missing">{t.player.noPhoto}</p>}

          {facts && (
            <>
              <dl className="sheet__facts">
                <div>
                  <dt>{t.player.born}</dt>
                  <dd>
                    {t.player.bornValue(formatFullDate(facts.born, lang), facts.birthplace, ageOn(facts.born))}
                  </dd>
                </div>
                <div>
                  <dt>{t.player.height}</dt>
                  <dd className="figures">{height}</dd>
                </div>
                <div>
                  <dt>{t.player.since}</dt>
                  <dd className="figures">{facts.since}</dd>
                </div>
                <div>
                  <dt>{t.player.from}</dt>
                  <dd>{facts.from ?? t.player.academy}</dd>
                </div>
                <div>
                  <dt>{t.player.league}</dt>
                  <dd>{t.player.leagueValue(facts.leagueMatches, facts.leagueGoals, keeper)}</dd>
                </div>
                {facts.caps !== undefined && (
                  <div>
                    <dt>{t.player.caps(country)}</dt>
                    <dd>{t.player.capsValue(facts.caps, facts.capGoals ?? 0, keeper)}</dd>
                  </div>
                )}
              </dl>
              <p className="sheet__note">{t.player.asOf(formatFullDate(facts.leagueAsOf, lang))}</p>
            </>
          )}
        </div>
      </div>

      {/* Outside the scrolling part, so Close stays in reach on a short screen. */}
      <div className="sheet__nav">
        <button type="button" className="btn btn--line btn--small" onClick={() => onStep(-1)}>
          {t.player.previous}
        </button>
        <button type="button" className="btn btn--line btn--small" onClick={() => onStep(1)}>
          {t.player.next}
        </button>
        <button type="button" className="btn btn--solid btn--small sheet__close" onClick={close}>
          {t.player.close}
        </button>
      </div>
    </dialog>
  )
}
