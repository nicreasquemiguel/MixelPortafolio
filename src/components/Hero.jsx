import React, { useCallback, useState } from 'react'
import miguel from '../assets/miguel.webp'
import { AiFillGithub, AiFillInstagram, AiFillLinkedin, AiOutlineFilePdf } from 'react-icons/ai'
import { useTranslation } from 'react-i18next'
import { downloadCV } from '../utils/downloadCV'
import Frame from './Frame'
import Terminal from './Terminal'
import Toast from './Toast'

const SOCIALS = [
  { name: 'GitHub', icon: AiFillGithub, url: 'https://github.com/nicreasquemiguel' },
  { name: 'LinkedIn', icon: AiFillLinkedin, url: 'https://www.linkedin.com/in/mixel/' },
  { name: 'Instagram', icon: AiFillInstagram, url: 'https://www.instagram.com/mixeldev' },
]

const Hero = () => {
  const { t, i18n } = useTranslation("global")
  const [toastVisible, setToastVisible] = useState(false)
  const hideToast = useCallback(() => setToastVisible(false), [])

  const handleDownloadCV = async () => {
    await downloadCV(i18n.language)
    setToastVisible(true)
  }

  return (
    <section className='px-6 pt-10 pb-16 mx-auto max-w-7xl' id='home' aria-labelledby='home-title'>
      <Frame name="hero" boxed={false} className="grid grid-cols-[minmax(0,1fr)] gap-12 items-center py-6 lg:grid-cols-[1.1fr_1fr] lg:gap-10 lg:px-8 lg:py-8">

        <div>
          <h1 id='home-title' className='m-0'>
            <span className='block text-lg font-medium text-paper/80 md:text-xl'>{t("hero.iam")} Miguel Pineda</span>
            <span className='block mt-3 text-4xl font-extrabold leading-[1.05] tracking-tight text-cream xs:text-5xl md:text-6xl xl:text-7xl'>
              {t("hero.role")} <span className='block text-ember'>{t("hero.roleLead")}</span>
            </span>
          </h1>
          <p className='mt-6 mb-0 max-w-[46ch] text-base leading-relaxed text-paper/80 md:text-lg'>{t("hero.pitch")}</p>

          <div className="flex flex-wrap gap-3 mt-8">
            <a href="#contact" className="btn btn-primary">{t("contact.work")}</a>
            <button onClick={handleDownloadCV} className="btn btn-ghost">
              <AiOutlineFilePdf aria-hidden="true" className="text-lg" />
              {t("hero.download")}
            </button>
          </div>

          <div className="flex gap-2 mt-6 -ml-1 text-4xl">
            {SOCIALS.map(({ name, icon: Icon, url }) => (
              <a key={name} aria-label={name} href={url} className="p-1 transition-colors duration-150 text-paper/70 hover:text-ember">
                <Icon aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* The portrait's crossed arms rest on the terminal window */}
        <div className="mx-auto w-full max-w-lg">
          <img
            className='block mx-auto w-[72%] max-w-[360px] h-auto'
            src={miguel} width="720" height="856" alt={t("hero.photo")} fetchPriority="high"
          />
          <div className="overflow-hidden relative rounded-lg border shadow-2xl bg-ink border-cream/25">
            <p className="px-4 py-2 m-0 font-mono text-xs border-b text-paper/70 border-paper/10">guest@mixel: ~</p>
            <Terminal logClassName="h-44" />
          </div>
        </div>

      </Frame>

      <Toast message={t("hero.cvToast")} visible={toastVisible} onClose={hideToast} />
    </section>
  )
}

export default Hero
