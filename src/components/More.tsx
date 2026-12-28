import { exploreCards } from '../data/site'
import { ScrollCards, ScrollDivider } from './ScrollEffects'

export function More() {
  const replaySocialHighlight = () => {
    const footer = document.getElementById('social-links')
    if (!footer) return

    footer.classList.remove('footer--highlight')
    void footer.offsetWidth
    footer.classList.add('footer--highlight')

    const lastSocialLink = footer.querySelector('.footer__links a:last-child')
    lastSocialLink?.addEventListener(
      'animationend',
      () => footer.classList.remove('footer--highlight'),
      { once: true },
    )
  }

  return (
    <section id="other" aria-labelledby="other-title">
      <div className="wrap">
        <h2 id="other-title">Education and honors</h2>
        <ScrollDivider />
        <ScrollCards kind="education">
          {exploreCards.map((card) => 'href' in card ? (
            <a className="more-card" href={card.href} key={card.title} onClick={replaySocialHighlight}>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
              <em>{card.action}</em>
            </a>
          ) : 'honors' in card ? (
            <article className="more-card" key={card.title}>
              <span className="more-card__status">{card.status}</span>
              <h3>{card.title}</h3>
              <dl className="academic-honors">
                {card.honors.map(([semester, award]) => (
                  <div key={semester}>
                    <dt>{semester}</dt>
                    <dd className={award === 'President’s Lister' ? 'president-honor' : undefined}>{award}</dd>
                  </div>
                ))}
              </dl>
            </article>
          ) : (
            <article className="more-card" key={card.title}>
              <span className="more-card__status">{card.status}</span>
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </ScrollCards>
      </div>
    </section>
  )
}
