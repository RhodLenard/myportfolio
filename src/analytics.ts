const id = 'G-QJGT49SB86'
const key = 'portfolio-analytics'
export const analyticsAvailable = import.meta.env.PROD &&
  ['rhodlenard.me', 'www.rhodlenard.me'].includes(location.hostname)

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    [key: `ga-disable-${string}`]: boolean | undefined
  }
}

export function savedChoice() {
  try {
    const value = localStorage.getItem(key)
    return value === 'allow' || value === 'decline' ? value : null
  } catch {
    return null
  }
}

let enabled = false

function enable() {
  if (!analyticsAvailable || enabled) return
  enabled = true
  window[`ga-disable-${id}`] = false
  if (window.gtag) return
  const queue = window.dataLayer ??= []
  window.gtag = function () {
    // eslint-disable-next-line prefer-rest-params -- gtag distinguishes Arguments commands from arrays.
    queue.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false })
  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`
  document.head.append(script)
}

export function setChoice(choice: 'allow' | 'decline') {
  try {
    localStorage.setItem(key, choice)
  } catch {
    // The current page still respects the choice when storage is unavailable.
  }
  if (choice === 'allow') enable()
  else {
    enabled = false
    window[`ga-disable-${id}`] = true
  }
}

if (analyticsAvailable && savedChoice() === 'allow') enable()

type Action = 'project_open' | 'project_video_open' | 'project_gallery_open' |
  'cv_download_click' | 'contact_click' | 'generate_lead'

export function track(action: Action, project?: string) {
  if (enabled) window.gtag?.('event', action, project ? { project_name: project } : {})
}
