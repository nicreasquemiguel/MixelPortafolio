import React from 'react'
import { useTranslation } from 'react-i18next'

// `mono` renders dark single-color logos in white so they stay visible on the dark card
const ListCard = ({ logo, mono = false, title, desc, link }) => {
  const { t } = useTranslation('global')
  return (
    <div className="figma-frame p-4 flex flex-col gap-3">
      <img
        className={`h-10 object-contain self-start ${mono ? 'brightness-0 invert opacity-80' : 'grayscale opacity-90'}`}
        src={logo}
        alt=""
        loading="lazy"
      />
      <div>
        <h4 className="text-base font-semibold text-white leading-tight">{title}</h4>
        <p className="text-sm text-red-400 mt-1">{desc}</p>
      </div>
      {link && (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t('courses.view')} ${title}, ${desc}`}
          className="mt-auto flex items-center min-h-[44px] text-sm text-white/70 hover:text-white no-underline bg-white/[0.05] hover:bg-white/[0.1] border border-white/[0.08] rounded px-3 transition-colors duration-150"
        >
          {t('courses.view')}
        </a>
      )}
    </div>
  )
}

export default ListCard
