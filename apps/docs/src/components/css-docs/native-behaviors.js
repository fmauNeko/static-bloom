// Native behaviors for the plain-HTML component demos. The CSS classes need none of this; it only
// wires the platform features the markup relies on.
export function bindNativeBehaviors() {
  document.addEventListener('click', (event) => {
    const target = event.target
    if (!(target instanceof Element)) return

    // [data-open="#id"] opens a modal <dialog>; [data-close] closes the dialog it sits in.
    const opener = target.closest('[data-open]')
    if (opener) {
      const dialog = document.querySelector(opener.getAttribute('data-open'))
      if (dialog instanceof HTMLDialogElement && !dialog.open) dialog.showModal()
      return
    }
    const closer = target.closest('[data-close]')
    if (closer) closer.closest('dialog')?.close()
  })

  // Tab lists: click and arrow keys move selection (roving tabindex), Home and End jump.
  for (const tabs of document.querySelectorAll('[data-tabs]')) {
    const list = tabs.querySelector('[role="tablist"]')
    if (!list) continue
    const vertical = list.getAttribute('aria-orientation') === 'vertical'
    const enabledTabs = () => [...list.querySelectorAll('[role="tab"]:not(:disabled)')]

    const select = (tab, focus) => {
      for (const item of list.querySelectorAll('[role="tab"]')) {
        const selected = item === tab
        item.setAttribute('aria-selected', String(selected))
        item.tabIndex = selected ? 0 : -1
        const panel = document.getElementById(item.getAttribute('aria-controls'))
        if (panel) panel.hidden = !selected
      }
      if (focus) tab.focus()
    }

    list.addEventListener('click', (event) => {
      const tab = event.target instanceof Element ? event.target.closest('[role="tab"]') : null
      if (tab && !tab.disabled) select(tab, false)
    })

    list.addEventListener('keydown', (event) => {
      const all = enabledTabs()
      const index = all.indexOf(document.activeElement)
      if (index < 0) return
      const previousKey = vertical ? 'ArrowUp' : 'ArrowLeft'
      const nextKey = vertical ? 'ArrowDown' : 'ArrowRight'
      let target
      if (event.key === nextKey) target = all[(index + 1) % all.length]
      else if (event.key === previousKey) target = all[(index - 1 + all.length) % all.length]
      else if (event.key === 'Home') target = all[0]
      else if (event.key === 'End') target = all[all.length - 1]
      if (!target) return
      event.preventDefault()
      select(target, true)
    })
  }

  // The indeterminate state of a checkbox has no attribute; it is a DOM property.
  for (const box of document.querySelectorAll('[data-indeterminate]')) box.indeterminate = true
}
