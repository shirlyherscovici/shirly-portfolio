/* Visitor counting with GoatCounter (free, no cookies, no personal data, so no cookie banner is needed).
 * It stays off until CODE holds the site code chosen when the GoatCounter account was opened
 * (the part before .goatcounter.com). Every page counts, because the site moves between pages by hash. */
export const CODE = 'shirlyherscovici'

type GC = { count: (o: { path: string; title?: string }) => void }

const path = () => {
  const base = location.pathname.replace(/\/$/, '')
  const page = location.hash.replace(/^#/, '')
  return base + (page && page.startsWith('/') ? page : '/')
}

export function startCounting() {
  if (!CODE || location.hostname === 'localhost' || location.hostname === '127.0.0.1') return
  const s = document.createElement('script')
  s.async = true
  s.src = 'https://gc.zgo.at/count.js'
  s.dataset.goatcounter = `https://${CODE}.goatcounter.com/count`
  // the first view is counted here, with the hash page in the path, not by the script itself
  s.dataset.goatcounterSettings = JSON.stringify({ no_onload: true })
  s.onload = () => {
    const gc = (window as unknown as { goatcounter?: GC }).goatcounter
    if (!gc) return
    let last = ''
    const send = () => {
      const p = path()
      if (p === last) return
      last = p
      gc.count({ path: p, title: document.title })
    }
    send()
    window.addEventListener('hashchange', send)
  }
  document.head.appendChild(s)
}
