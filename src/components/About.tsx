import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollText } from './ScrollEffects'
import { craftTags, site } from '../data/site'

gsap.registerPlugin(ScrollTrigger)

export function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const [portraitOpen, setPortraitOpen] = useState(false)
  useLayoutEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const heading = section.querySelector('h2')!
      gsap.timeline({
        scrollTrigger: {
          trigger: heading,
          start: 'clamp(top 96%)',
          end: 'clamp(bottom 60%)',
          scrub: true,
        },
      })
        .from(section.querySelector('.eyebrow'), { opacity: 0, x: -10, duration: 0.45 })
        .from(heading, { opacity: 0, y: 18, duration: 1, ease: 'power1.out' }, 0.12)

      section.querySelectorAll('.card').forEach((card) => {
        gsap.from(card, {
          opacity: 0.4,
          duration: 0.45,
          ease: 'power1.out',
          scrollTrigger: { trigger: card, start: 'top 96%', once: true },
        })
      })
    })
    return () => media.revert()
  }, [])

  const togglePortrait = () => setPortraitOpen((open) => !open)
  return (
    <section ref={sectionRef} id="about" aria-labelledby="about-title">
      <div className="wrap">
        <p className="eyebrow">{site.about.eyebrow}</p>
        <h2 id="about-title">{site.about.title}</h2>
        <ScrollText className="lead">{site.about.lead}</ScrollText>
        <div className="bento">
          <div className="card portrait">
            <img className="portrait__photo" src="/rhod-portrait.webp" alt={site.fullName} width="900" height="900" loading="lazy" />
            <button className="portrait__toggle" type="button" onClick={togglePortrait} aria-expanded={portraitOpen} aria-controls="portrait-details">
              {portraitOpen ? 'Back to portrait' : site.about.portraitHint}
              <span aria-hidden="true">{portraitOpen ? '×' : '+'}</span>
            </button>
            <div id="portrait-details" className="portrait__overlay" aria-hidden={!portraitOpen}>
              {site.about.details.map((detail) => <span className="portrait__detail" key={detail.title}><strong>{detail.title}</strong><span>{detail.text}</span></span>)}
            </div>
          </div>
          <article className="card craft">
            <h3>Craft</h3><ScrollText>{site.about.craft}</ScrollText>
            <div className="marquee"><div className="marquee__track">{[...craftTags, ...craftTags].map((tag, index) => <span key={`${tag}-${index}`}>{tag}</span>)}</div></div>
          </article>
          <article className="card availability"><p><span className="pulse" aria-hidden="true" />Professional inquiries</p><span>{site.availability}</span></article>
          <article className="card location"><div>{site.location.city}<br />{site.location.country}</div><small>{site.location.coordinates}</small></article>
          <article className="card mindset"><h3>Mindset</h3><ScrollText>{site.about.mindset}</ScrollText><div className="chips chips--left">{site.about.hobbies.map((hobby) => <span className="chip" key={hobby}>{hobby}</span>)}</div></article>
        </div>
      </div>
    </section>
  )
}
