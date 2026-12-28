import { skillGroups } from '../data/skills'
import { ScrollCards, ScrollDivider } from './ScrollEffects'

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title">
      <div className="wrap">
        <p className="eyebrow">Capabilities</p>
        <h2 id="skills-title">Full-stack development skills</h2>
        <p className="lead">The tools and techniques behind my featured projects.</p>
        <ScrollDivider />
        <ScrollCards kind="skills">
          {skillGroups.map((group) => (
            <article className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <p>{group.description}</p>
              <div className="skills">
                {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </article>
          ))}
        </ScrollCards>
      </div>
    </section>
  )
}
