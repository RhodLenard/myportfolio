import { StackedProjects } from './ScrollEffects'
import { projects } from '../data/projects'
import ProjectMedia from './ProjectMedia'
import { track } from '../analytics'

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="wrap">
        <header data-scroll-reveal>
          <p className="eyebrow">Portfolio</p><h2 id="projects-title">Featured projects</h2><p className="lead">Applications for libraries, clinics, and campus teams, alongside a public website for an accounting consultancy.</p>
        </header>
        <StackedProjects>
          {projects.map((project, index) => {
            const trackOpen = () => track('project_open', project.title)
            const initials = project.title.split(' ').map((word) => word[0]).join('')
            return <article className="project" key={project.title}>
              <div className="project__copy">
                <span className="project__number">{String(index + 1).padStart(2, '0')} · {project.type}</span>
                <h3>{project.title}</h3><p>{project.description}</p>
                <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                {project.link && <div className="project-actions">
                  <a className="project__link" href={project.link} onClick={trackOpen} target="_blank" rel="noreferrer">{project.linkLabel} <span aria-hidden="true">→</span></a>
                  {project.media && <ProjectMedia {...project.media} title={project.title} />}
                </div>}
              </div>
              {project.media ? (
                <a className="project__preview project__preview--live" href={project.link} onClick={trackOpen} target="_blank" rel="noreferrer">
                  <img loading="lazy" src={project.media.folder + project.media.cover + '.png'} alt={`Open ${project.title} demo`} />
                </a>
              ) : project.livePreview ? (
                <a className="project__preview project__preview--live" href={project.link} onClick={trackOpen} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live site`}>
                  <iframe src={project.livePreview} title={`Live preview of ${project.title}`} loading="lazy" tabIndex={-1} sandbox="allow-scripts allow-same-origin" />
                </a>
              ) : (
                <div className="project__preview" style={{ background: `linear-gradient(135deg, ${project.colors[0]}, ${project.colors[1]})` }} aria-hidden="true"><span>{initials}</span></div>
              )}
            </article>
          })}
        </StackedProjects>
      </div>
    </section>
  )
}
