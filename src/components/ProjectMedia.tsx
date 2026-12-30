import { useRef, useState } from 'react'
import { track } from '../analytics'

export default function ProjectMedia({ folder, slides, title }: { folder: string, slides: string[], title: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState<number | null>(null)
  function open(position: number) {
    setIndex(position)
    dialog.current?.showModal()
    track(position === -1 ? 'project_video_open' : 'project_gallery_open', title)
  }
  function move(step: number) {
    setIndex(current => current === null || current < 0 ? current : (current + step + slides.length) % slides.length)
  }
  return <>
    <button className="project__link" onClick={() => open(-1)}>Watch demo</button>
    <button className="project__link" onClick={() => open(0)}>Screenshots</button>
    <dialog ref={dialog} className="project-media" aria-label={title} onClose={() => setIndex(null)}
      onKeyDown={event => {
        if (event.key === 'ArrowRight') move(1)
        if (event.key === 'ArrowLeft') move(-1)
      }}>
      <div>
        <strong aria-live="polite">{index === null || index < 0 ? title : slides[index]}</strong>
        <button onClick={() => dialog.current?.close()}>Close ×</button>
      </div>
      {index === -1 && <video src={folder + 'tour.mp4'} autoPlay muted playsInline controls />}
      {index !== null && index >= 0 && <>
        <img src={folder + (index + 1) + '.png'} alt={slides[index]} />
        <div>
          <button onClick={() => move(-1)}>← Previous</button>
          <span>{index + 1} / {slides.length}</span>
          <button onClick={() => move(1)}>Next →</button>
        </div>
      </>}
    </dialog>
  </>
}
