import { useRef, useState } from 'react'

const CORNERS = ['-top-1 -left-1', '-top-1 -right-1', '-bottom-1 -left-1', '-bottom-1 -right-1']

// A section drawn like a Figma frame. On hover it looks selected: blue outline,
// corner handles and its real size in pixels. All of that is decoration.
const Frame = ({ name, boxed = true, className = '', children }) => {
  const boxRef = useRef(null)
  const [size, setSize] = useState('')

  const measure = () => {
    const { offsetWidth, offsetHeight } = boxRef.current
    setSize(`${offsetWidth} × ${offsetHeight}`)
  }

  return (
    <div className="frame" onMouseEnter={measure}>
      <p aria-hidden="true" className="frame-label">{name} — frame</p>
      <div ref={boxRef} className={`relative ${boxed ? 'figma-frame' : ''} ${className}`}>
        {children}
        <div aria-hidden="true" className="frame-selection">
          {CORNERS.map((corner) => <span key={corner} className={`frame-handle ${corner}`} />)}
          <span className="frame-size">{size}</span>
        </div>
      </div>
    </div>
  )
}

export default Frame
