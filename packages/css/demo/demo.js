// Shared demo shell: header (wordmark + flavor/accent switchers + nav), persistence, and the
// data-driven blocks used by the foundations page. Pages include it as a classic deferred script,
// `<script defer src="./demo.js"></script>` (browsers refuse external module scripts on file://, so
// a module would leave the pages empty when opened straight from disk), and provide
// `<header data-demo-header></header>`; the foundations page also provides `[data-demo-swatches]`,
// `[data-demo-semantic]` and `[data-demo-token]` hooks.
;(() => {
  'use strict'

  const STORAGE_KEY = 'static-bloom:flavor'
  const FLAVORS = ['auto', 'dusk', 'midnight', 'blackout', 'daybreak']
  const ACCENTS = [
    'plasma',
    'laser',
    'ember',
    'sodium',
    'halogen',
    'acid',
    'coolant',
    'frost',
    'ion',
    'ultraviolet',
    'orchid',
    'chrome',
  ]
  const NEUTRALS = [
    'crust',
    'mantle',
    'base',
    'surface-0',
    'surface-1',
    'surface-2',
    'overlay-0',
    'overlay-1',
    'overlay-2',
    'subtext-0',
    'subtext-1',
    'text',
  ]
  const PAGES = [
    ['index.html', 'Foundations'],
    ['components-a.html', 'Components A'],
    ['components-b.html', 'Components B'],
  ]

  const html = document.documentElement
  const scheme = matchMedia('(prefers-color-scheme: light)')
  const title = (s) => s.charAt(0).toUpperCase() + s.slice(1)

  function readFlavor() {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored && FLAVORS.includes(stored) ? stored : 'auto'
  }

  function applyFlavor(choice) {
    const resolved = choice === 'auto' ? (scheme.matches ? 'daybreak' : 'midnight') : choice
    html.dataset.flavor = resolved
    html.dataset.theme = resolved === 'daybreak' ? 'light' : 'dark'
    html.dataset.flavorChoice = choice
    for (const btn of document.querySelectorAll('[data-flavor-option]')) {
      const on = btn.dataset.flavorOption === choice
      btn.setAttribute('aria-checked', String(on))
      btn.tabIndex = on ? 0 : -1
    }
    document.dispatchEvent(new CustomEvent('sb:flavor', { detail: { choice, resolved } }))
  }

  function setFlavor(choice) {
    localStorage.setItem(STORAGE_KEY, choice)
    applyFlavor(choice)
  }

  function applyAccent(accent) {
    html.dataset.accent = accent
    for (const btn of document.querySelectorAll('[data-accent-option]')) {
      const on = btn.dataset.accentOption === accent
      btn.setAttribute('aria-checked', String(on))
      btn.tabIndex = on ? 0 : -1
    }
    document.dispatchEvent(new CustomEvent('sb:accent', { detail: { accent } }))
  }

  function radioGroup(group, attr, onPick) {
    group.addEventListener('click', (e) => {
      const btn = e.target.closest(`[${attr}]`)
      if (btn) onPick(btn.getAttribute(attr))
    })
    group.addEventListener('keydown', (e) => {
      const items = [...group.querySelectorAll(`[${attr}]`)]
      const i = items.indexOf(document.activeElement)
      if (i < 0) return
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
      if (step === undefined) return
      e.preventDefault()
      const next = items[(i + step + items.length) % items.length]
      onPick(next.getAttribute(attr))
      next.focus()
    })
  }

  function renderHeader(header) {
    const current = location.pathname.split('/').pop() || 'index.html'
    header.className = 'demo-header sb-glass'
    header.innerHTML = `
    <a class="demo-wordmark sb-gradient-text sb-text-glow" href="./index.html" aria-label="Static Bloom home">STATIC BLOOM</a>
    <nav class="demo-nav" aria-label="Demo pages">
      ${PAGES.map(([href, label]) => `<a href="./${href}" ${href === current ? 'aria-current="page"' : ''}>${label}</a>`).join('')}
    </nav>
    <div class="demo-controls">
      <div class="demo-seg" role="radiogroup" aria-label="Flavor" data-flavor-group>
        ${FLAVORS.map((f) => `<button type="button" role="radio" aria-checked="false" data-flavor-option="${f}">${title(f)}</button>`).join('')}
      </div>
      <div class="demo-accents" role="radiogroup" aria-label="Accent" data-accent-group>
        ${ACCENTS.map((a) => `<button type="button" role="radio" aria-checked="false" data-accent-option="${a}" aria-label="${title(a)}" style="--_c: var(--sb-${a})"></button>`).join('')}
      </div>
    </div>`
    radioGroup(header.querySelector('[data-flavor-group]'), 'data-flavor-option', setFlavor)
    radioGroup(header.querySelector('[data-accent-group]'), 'data-accent-option', applyAccent)
  }

  // --- Foundations page blocks -------------------------------------------------------------------

  const probe = document.createElement('span')
  probe.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none'
  document.body.append(probe)

  const pixel = document.createElement('canvas').getContext('2d', { willReadFrequently: true })

  function resolveColor(cssValue) {
    probe.style.backgroundColor = cssValue
    pixel.clearRect(0, 0, 1, 1)
    pixel.fillStyle = getComputedStyle(probe).backgroundColor
    pixel.fillRect(0, 0, 1, 1)
    const [r, g, b, a] = pixel.getImageData(0, 0, 1, 1).data
    const channels = a === 255 ? [r, g, b] : [r, g, b, a]
    return `#${channels.map((n) => n.toString(16).padStart(2, '0')).join('')}`
  }

  function renderSwatches(root) {
    root.innerHTML = [...NEUTRALS, ...ACCENTS]
      .map(
        (n) => `
      <figure class="demo-swatch ${ACCENTS.includes(n) ? 'is-accent' : ''}" style="--_c: var(--sb-${n})">
        <div class="demo-swatch-chip"></div>
        <figcaption><span>${n}</span><code data-var="--sb-${n}"></code></figcaption>
      </figure>`,
      )
      .join('')
  }

  const SEMANTIC = [
    'canvas',
    'canvas-subtle',
    'canvas-sunken',
    'panel',
    'panel-hover',
    'panel-active',
    'fg',
    'fg-muted',
    'fg-subtle',
    'fg-faint',
    'fg-disabled',
    'line',
    'line-strong',
    'line-bright',
    'primary',
    'on-primary',
    'primary-soft',
    'secondary',
    'on-secondary',
    'info',
    'success',
    'warning',
    'danger',
    'ring',
    'link',
    'selection',
    'backdrop',
    'glass',
  ]

  function renderSemantic(root) {
    root.innerHTML = SEMANTIC.map(
      (n) => `
      <div class="demo-token" style="--_c: var(--sb-${n})">
        <span class="demo-token-chip"></span>
        <span>--sb-${n}</span>
        <code data-resolve="--sb-${n}"></code>
      </div>`,
    ).join('')
  }

  function refreshValues() {
    const rootStyle = getComputedStyle(html)
    for (const el of document.querySelectorAll('[data-var]')) {
      el.textContent = rootStyle.getPropertyValue(el.dataset.var).trim()
    }
    for (const el of document.querySelectorAll('[data-resolve]')) {
      el.textContent = resolveColor(`var(${el.dataset.resolve})`)
    }
    for (const el of document.querySelectorAll('[data-demo-token]')) {
      el.textContent = rootStyle.getPropertyValue(el.dataset.demoToken).trim()
    }
  }

  // --- Boot -------------------------------------------------------------------------------------

  const header = document.querySelector('[data-demo-header]')
  if (header) renderHeader(header)
  const swatches = document.querySelector('[data-demo-swatches]')
  if (swatches) renderSwatches(swatches)
  const semantic = document.querySelector('[data-demo-semantic]')
  if (semantic) renderSemantic(semantic)
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-replay]')
    if (!btn) return
    const target = document.querySelector(btn.dataset.replay)
    if (!target) return
    const anim = target.dataset.anim
    delete target.dataset.anim
    requestAnimationFrame(() => {
      target.dataset.anim = anim
    })
  })
  applyFlavor(readFlavor())
  applyAccent(html.dataset.accent || 'plasma')
  scheme.addEventListener('change', () => applyFlavor(readFlavor()))
  document.addEventListener('sb:flavor', refreshValues)
  document.addEventListener('sb:accent', refreshValues)
  refreshValues()
})()
