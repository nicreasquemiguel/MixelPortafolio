import { useSyncExternalStore } from 'react'

const query = window.matchMedia('(prefers-reduced-motion: reduce)')
const subscribe = (callback) => {
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}

const useReducedMotion = () => useSyncExternalStore(subscribe, () => query.matches)

export default useReducedMotion
