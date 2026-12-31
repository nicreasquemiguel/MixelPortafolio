import { useRef } from "react"
import { X } from "react-feather"
import { useTranslation } from "react-i18next"
import useDialog from "../hooks/useDialog"

export default function Modal({ open, onClose, labelledBy, children }) {
  const { t } = useTranslation("global")
  const ref = useRef(null)
  useDialog(ref, open, onClose)

  return (
    // backdrop
    <div
      onClick={onClose}
      className={`
        fixed inset-0 flex z-[80] justify-center items-center transition-colors
        ${open ? "visible bg-black/60 backdrop-blur-sm" : "invisible"}
      `}
    >
      {/* modal */}
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className={`
          relative bg-surface border border-paper/[0.08] rounded-xl shadow-xl p-6 outline-none transition-[transform,opacity]
          ${open ? "scale-100 opacity-100" : "scale-125 opacity-0"}
        `}
      >
        <button
          onClick={onClose}
          aria-label={t("nav.close")}
          className="absolute top-1 right-1 flex justify-center items-center w-11 h-11 rounded-lg text-paper/80 hover:bg-plum hover:text-cream"
        >
          <X aria-hidden="true" />
        </button>
        {children}
      </div>
    </div>
  )
}
