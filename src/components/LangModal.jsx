import React from 'react'
import Modal from './Modal'
import { useTranslation } from 'react-i18next'
import { saveLanguage } from '../utils/language'

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
]

const LangModal = ({ open, onClose }) => {
  const { t, i18n } = useTranslation("global")

  // Closing without choosing keeps the current language, and we don't ask again
  const choose = (lang) => {
    i18n.changeLanguage(lang)
    saveLanguage(lang)
    onClose()
  }

  return (
    <Modal open={open} onClose={() => choose(i18n.language)} labelledBy="lang-title">
      <div className="w-56 text-center">
        <div className="mx-auto mt-6 mb-4">
          <h2 id="lang-title" className="text-lg font-black text-cream">English / Español?</h2>
          <p className="text-sm text-paper/70">{t("language.prompt")}</p>
        </div>
        <div className="flex gap-4">
          {LANGUAGES.map(({ code, label }) => (
            <button
              key={code}
              lang={code}
              onClick={() => choose(code)}
              className="w-full font-bold text-cream rounded-xl border-none h-[45px] bg-plum/60 hover:bg-plum"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </Modal>
  )
}

export default LangModal
