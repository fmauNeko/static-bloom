/**
 * `@open-auto-focus` handler for dialogs: Reka focuses the first button, which is often a
 * destructive one. Focus the element marked `data-autofocus` instead, so Enter never drops,
 * sells or abandons anything by accident.
 */
export function focusAutofocusTarget(event: Event): void {
  const container = event.target
  if (!(container instanceof HTMLElement)) return
  const target = container.querySelector<HTMLElement>('[data-autofocus]:not(:disabled)')
  if (target === null) return
  event.preventDefault()
  target.focus()
}
