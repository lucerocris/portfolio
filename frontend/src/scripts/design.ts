/**
 * Design view (#design, #design/<app>): each app's screens as a deck of cards.
 *
 * - Drag or swipe the top card off (or click it, press ←/→, or use Prev/Next)
 *   and it goes to the back while the rest step forward.
 * - Pick an app from the list, press 1–4 or ↑/↓: the old deck wipes up and the
 *   new one is dealt in. Each app has its own hash, so back/forward work.
 * - A polite live region says which screen is on top.
 * - Only the open app's deck is displayed, so only its images load (lazy).
 * - Reduced motion: no fly-off or tilt; cards cross-fade (see design.css).
 */

type Deck = {
  slug: string
  block: HTMLElement
  deckEl: HTMLElement
  meta: HTMLElement
  link: HTMLAnchorElement
  cards: HTMLElement[]
  /** Card indexes from the top of the deck down. */
  order: number[]
}

const FLY_MS = 280
const SETTLE_MS = 520
const SPRING_MS = 400
const pad = (n: number) => String(n).padStart(2, '0')

export function initDesign(view: HTMLElement | undefined, reduce: boolean) {
  if (!view) return null

  const decks: Deck[] = [...view.querySelectorAll<HTMLElement>('.ds-app-block')].map((block) => {
    const slug = block.dataset.app!
    const cards = [...block.querySelectorAll<HTMLElement>('.ds-card')]
    return {
      slug,
      block,
      deckEl: block.querySelector<HTMLElement>('.ds-deck')!,
      meta: view.querySelector<HTMLElement>(`.ds-meta[data-app="${slug}"]`)!,
      link: view.querySelector<HTMLAnchorElement>(`.ds-app[data-app="${slug}"]`)!,
      cards,
      order: cards.map((_, i) => i),
    }
  })
  const marker = view.querySelector<HTMLElement>('.ds-marker')!
  const ticks = view.querySelector<HTMLElement>('.ds-ticks')!
  const live = view.querySelector<HTMLElement>('.ds-live')!
  let cur = 0
  let busy = false
  /** A step pressed while a card is still flying, run when it lands. */
  let queued: (() => void) | null = null
  const timers = new Map<HTMLElement, number>()
  const later = (el: HTMLElement, ms: number, fn: () => void) => {
    clearTimeout(timers.get(el))
    timers.set(el, window.setTimeout(fn, ms))
  }

  /* Put every card in its slot. `stagger` delays each slot a little. */
  function layout(d: Deck, stagger = false) {
    const n = d.cards.length
    d.order.forEach((ci, depth) => {
      const c = d.cards[ci]
      c.dataset.depth = String(Math.min(depth, 4))
      c.style.zIndex = String(n - depth)
      c.style.setProperty('--d', String(depth))
      c.style.setProperty('--delay', stagger && depth > 0 ? `${depth * 40}ms` : '0ms')
      if (depth === 0) c.setAttribute('aria-current', 'true')
      else c.removeAttribute('aria-current')
    })
  }

  /* Counter, screen name and note, ticks, live region. */
  function info(d: Deck, announce = true) {
    const at = d.order[0]
    const top = d.cards[at]
    d.meta.querySelector('.ds-at')!.textContent = pad(at + 1)
    d.meta.querySelector('.ds-title')!.textContent = top.dataset.title!
    d.meta.querySelector('.ds-note')!.textContent = top.dataset.note!
    if (!reduce) {
      d.meta.classList.remove('is-turning')
      void d.meta.offsetWidth
      d.meta.classList.add('is-turning')
    }
    ticks.innerHTML = d.cards.map((_, j) => `<span${j === at ? ' class="is-on"' : ''}></span>`).join('')
    if (announce) live.textContent = `${d.link.querySelector('.ds-name')!.textContent}, screen ${at + 1} of ${d.cards.length}: ${top.dataset.title}`
  }

  /* Next screen: the top card flies off (in `dir`) and settles at the back. */
  function next(dir = -1, dy = 0) {
    const d = decks[cur]
    const top = d.cards[d.order[0]]
    if (busy) {
      queued = () => next(dir)
      return
    }
    if (reduce) {
      d.order.push(d.order.shift()!)
      layout(d)
      info(d)
      return
    }
    busy = true
    const w = top.offsetWidth
    top.style.transition = `transform ${FLY_MS}ms cubic-bezier(0.5, 0, 0.9, 0.6)`
    top.style.transform = `translate(${dir * w * 1.2}px, ${dy + 24}px) rotate(${dir * 14}deg)`
    d.order.push(d.order.shift()!)
    info(d)
    setTimeout(() => {
      top.style.transition = ''
      top.style.transform = ''
      top.style.setProperty('--dur', `${SETTLE_MS}ms`)
      layout(d, true)
      busy = false
      const q = queued
      queued = null
      q?.()
      later(top, SETTLE_MS + 40, () => top.style.removeProperty('--dur'))
    }, FLY_MS)
  }

  /* Previous screen: the bottom card comes back onto the top from the left. */
  function prev() {
    const d = decks[cur]
    if (busy) {
      queued = prev
      return
    }
    d.order.unshift(d.order.pop()!)
    const c = d.cards[d.order[0]]
    if (!reduce) {
      c.style.transition = 'none'
      c.style.transform = `translate(${-c.offsetWidth * 1.2}px, 24px) rotate(-14deg)`
      c.style.zIndex = String(d.cards.length + 1)
      void c.offsetWidth
      c.style.transition = ''
      c.style.transform = ''
    }
    layout(d, true)
    info(d)
  }

  /* Move the marker to the open app (a square on desktop, an underline on phones). */
  function placeMarker() {
    const a = decks[cur].link
    marker.style.setProperty('--my', `${a.offsetTop + a.querySelector<HTMLElement>('.ds-name')!.offsetHeight / 2 - 4}px`)
    marker.style.setProperty('--mx', `${a.offsetLeft}px`)
    marker.style.setProperty('--mw', `${a.offsetWidth}px`)
  }

  function select(i: number, animate = true) {
    const from = decks[cur]
    const to = decks[i]
    decks.forEach((d) => {
      if (d.link === to.link) d.link.setAttribute('aria-current', 'true')
      else d.link.removeAttribute('aria-current')
    })
    queued = null
    if (i !== cur) {
      from.block.classList.remove('is-on', 'is-dealing')
      from.meta.classList.remove('is-on')
      if (animate && !reduce) {
        from.block.classList.add('is-leaving')
        later(from.block, 700, () => from.block.classList.remove('is-leaving'))
      }
      cur = i
    }
    to.block.classList.remove('is-leaving', 'is-dealing')
    to.block.classList.add('is-on')
    to.meta.classList.add('is-on')
    if (animate && !reduce) {
      void to.block.offsetWidth
      to.block.classList.add('is-dealing')
      later(to.block, 1100, () => to.block.classList.remove('is-dealing'))
    }
    layout(to)
    info(to, animate)
    placeMarker()
  }

  const go = (i: number) => {
    location.hash = `#design/${decks[(i + decks.length) % decks.length].slug}`
  }

  /* Drag and swipe on the top card. */
  for (const d of decks) {
    let drag: { id: number; card: HTMLElement; x0: number; y0: number; t0: number; dx: number; dy: number } | null = null

    d.deckEl.addEventListener('pointerdown', (e) => {
      const card = (e.target as HTMLElement).closest<HTMLElement>('.ds-card')
      if (busy || e.button !== 0 || !card || card.dataset.depth !== '0') return
      card.setPointerCapture(e.pointerId)
      clearTimeout(timers.get(card))
      card.style.transition = 'none'
      drag = { id: e.pointerId, card, x0: e.clientX, y0: e.clientY, t0: performance.now(), dx: 0, dy: 0 }
      d.deckEl.classList.add('is-dragging')
    })

    d.deckEl.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return
      drag.dx = e.clientX - drag.x0
      drag.dy = e.clientY - drag.y0
      const tilt = reduce ? 0 : Math.max(-5, Math.min(5, drag.dx * 0.05))
      drag.card.style.transform = `translate(${drag.dx}px, ${drag.dy * 0.15}px) rotate(${tilt}deg)`
    })

    const end = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return
      const { card, dx, dy, t0 } = drag
      drag = null
      d.deckEl.classList.remove('is-dragging')
      const moved = Math.abs(dx) > 6
      const speed = Math.abs(dx) / Math.max(1, performance.now() - t0)
      if (e.type === 'pointerup' && !moved) {
        // A click: next screen.
        card.style.transition = ''
        card.style.transform = ''
        next(-1)
      } else if (e.type === 'pointerup' && (Math.abs(dx) > 80 || (speed > 0.5 && Math.abs(dx) > 20))) {
        // Thrown: keep going from where the finger let go.
        card.style.transition = ''
        next(Math.sign(dx), dy * 0.15)
      } else {
        // Not far enough: spring back.
        card.style.transition = `transform ${SPRING_MS}ms var(--ease)`
        card.style.transform = ''
        later(card, SPRING_MS, () => (card.style.transition = ''))
      }
    }
    d.deckEl.addEventListener('pointerup', end)
    d.deckEl.addEventListener('pointercancel', end)
  }

  view.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((b) =>
    b.addEventListener('click', () => (b.dataset.step === '1' ? next(-1) : prev())),
  )
  addEventListener('resize', () => view.classList.contains('ds-seen') && placeMarker())

  return {
    /** The view has been opened: let its images load, read the hash. */
    shown() {
      view.classList.add('ds-seen')
      const i = decks.findIndex((d) => location.hash === `#design/${d.slug}`)
      select(i < 0 ? cur : i, false)
    },
    /** A hash change while the view is open. */
    route() {
      const i = decks.findIndex((d) => location.hash === `#design/${d.slug}`)
      if (i >= 0 && i !== cur) select(i)
    },
    /** Keys while the view is open. Returns true when it used the key. */
    key(e: KeyboardEvent) {
      const k = e.key
      if (k === 'ArrowRight') next(-1)
      else if (k === 'ArrowLeft') prev()
      else if (k === 'ArrowDown' || k === 'ArrowUp') {
        e.preventDefault()
        const inList = decks.some((d) => d.link === document.activeElement)
        go(cur + (k === 'ArrowDown' ? 1 : -1))
        if (inList) decks[(cur + (k === 'ArrowDown' ? 1 : -1) + decks.length) % decks.length].link.focus()
      } else if (/^[1-9]$/.test(k) && Number(k) <= decks.length) go(Number(k) - 1)
      else if (k === 'Escape') location.hash = '#index'
      else return false
      return true
    },
  }
}
