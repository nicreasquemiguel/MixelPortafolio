import { useEffect, useRef } from 'react'

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea'

// Keyboard behaviour for modal UI: moves focus in, keeps Tab inside, closes on Escape,
// and gives focus back when closed. The element in `ref` needs tabIndex={-1}.
const useDialog = (ref, open, onClose) => {
  const onCloseRef = useRef(onClose)
  useEffect(() => { onCloseRef.current = onClose })

  useEffect(() => {
    if (!open) return
    const node = ref.current
    const previous = document.activeElement
    node.focus({ preventScroll: true })

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') { onCloseRef.current(); return }
      if (e.key !== 'Tab') return
      // Skip controls hidden at this screen size
      const items = [...node.querySelectorAll(FOCUSABLE)].filter((el) => el.getClientRects().length)
      const first = items[0]
      const last = items[items.length - 1]
      const active = document.activeElement
      const outside = !node.contains(active)
      if (e.shiftKey && (outside || active === node || active === first)) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && (outside || active === last)) {
        e.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      previous?.focus?.({ preventScroll: true })
    }
  }, [open, ref])
}

export default useDialog
