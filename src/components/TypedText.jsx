import { useSyncExternalStore } from 'react'
import { TypeAnimation } from 'react-type-animation'

const query = window.matchMedia('(prefers-reduced-motion: reduce)')
const subscribe = (callback) => {
  query.addEventListener('change', callback)
  return () => query.removeEventListener('change', callback)
}

// Looping typed text. Screen readers get `label` once instead of every keystroke,
// and visitors who prefer reduced motion see `still` without the animation.
const TypedText = ({ words, still, label, cursor = true }) => {
  const reducedMotion = useSyncExternalStore(subscribe, () => query.matches)

  return (
    <>
      <span className="sr-only">{label}</span>
      <span aria-hidden="true">
        {reducedMotion ? still : (
          <TypeAnimation
            sequence={words.flatMap((word) => [word, 1000])}
            wrapper="span"
            speed={50}
            cursor={cursor}
            repeat={Infinity}
          />
        )}
      </span>
    </>
  )
}

export default TypedText
