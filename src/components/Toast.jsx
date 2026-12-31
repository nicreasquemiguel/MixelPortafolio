import React, { useEffect } from 'react'
import { AiOutlineFilePdf } from 'react-icons/ai'

const Toast = ({ message, visible, onClose, duration = 4000 }) => {
  useEffect(() => {
    if (!visible) return
    const timer = setTimeout(onClose, duration)
    return () => clearTimeout(timer)
  }, [visible, onClose, duration])

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-[70] max-w-xs pointer-events-none"
    >
      <div className={`figma-frame flex gap-3 items-start p-4 border-l-2 shadow-lg border-l-red-500/60 bg-[#1e1e1e]/95 backdrop-blur-md !transition-all duration-300 ${
        visible ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-4 opacity-0'
      }`}>
        <AiOutlineFilePdf aria-hidden="true" className="flex-shrink-0 mt-0.5 text-lg text-red-400" />
        <p className="text-sm leading-relaxed text-white/80">{message}</p>
      </div>
    </div>
  )
}

export default Toast
