import React, { useState } from 'react'
import miguel from '../assets/miguel.webp'
import { AiFillGithub, AiFillInstagram, AiFillLinkedin, AiOutlineFilePdf } from 'react-icons/ai'
import { useTranslation } from 'react-i18next'
import { generateCV } from '../utils/generateCV'
import Toast from './Toast'
import TypedText from './TypedText'

const Hero = () => {
  const { t, i18n } = useTranslation("global")
  const [toastVisible, setToastVisible] = useState(false)

  const handleDownloadCV = () => {
    setToastVisible(true)
    setTimeout(() => generateCV(i18n.language), 50)
  }

  return (
    <section className='px-6 pt-12 pb-16 mx-auto max-w-7xl' id='home' aria-labelledby='home-title'>
      <p aria-hidden="true" className='mb-2 text-xs font-medium text-white/50 uppercase tracking-[0.2em]'>hero — frame</p>
      <div className='figma-frame flex flex-col gap-8 items-center justify-center p-8 md:p-16 sm:flex-row md:gap-20 min-h-[420px]'>

        <div className='flex justify-center items-center w-52 h-52 xs:w-64 xs:h-64 md:w-80 md:h-80'>
          <img className='object-cover w-full h-full rounded-full ring-2 ring-white/10' src={miguel} alt={t("hero.photo")} fetchPriority="high" />
        </div>

        <div className='flex flex-col items-center text-center sm:items-start sm:text-left'>
          <h1 id='home-title' className='m-0 text-2xl font-bold text-white md:text-4xl'>{t("hero.iam")} Miguel Pineda</h1>
          <p className='m-0 mt-1 text-base font-medium text-white/60 md:text-xl'>{t("hero.working")}</p>

          <p className='m-0 mt-4 text-4xl font-bold xs:text-5xl md:text-7xl'>
            <span className='inline-block primary-color sm:min-w-[10ch]'>
              <TypedText
                words={["Web Dev...", "IT Support", "Backend...", "Design..."]}
                still="Web Dev"
                label="Web Dev, IT Support, Backend, Design"
              />
            </span>
          </p>

          <div className="flex flex-wrap gap-3 justify-center mt-8 sm:justify-start">
            <a href="#contact" className="inline-flex gap-2 items-center px-6 py-3 text-sm font-semibold text-white rounded-lg transition-all duration-200 bg-primary-color hover:brightness-110 hover:scale-105">
              {t("contact.work")}
            </a>

            <button
              onClick={handleDownloadCV}
              className="inline-flex gap-2 items-center px-6 py-3 text-sm font-semibold text-black bg-white rounded-lg border border-white/10 transition-all duration-200 hover:brightness-95 hover:scale-105"
            >
              <AiOutlineFilePdf className="text-base" />
              {t("hero.download")}
            </button>
          </div>

          <Toast
            message={t("hero.cvToast")}
            visible={toastVisible}
            onClose={() => setToastVisible(false)}
          />

          <div className="flex gap-3 mt-6 text-4xl justify-center sm:justify-start sm:-ml-1">
            <a aria-label="GitHub" className="p-1 text-white/70 hover:text-white transition-colors duration-150" href="https://github.com/nicreasquemiguel">
              <AiFillGithub />
            </a>
            <a aria-label="Instagram" className="p-1 text-white/70 hover:text-white transition-colors duration-150" href="https://www.instagram.com/mixeldev">
              <AiFillInstagram />
            </a>
            <a aria-label="LinkedIn" className="p-1 text-white/70 hover:text-white transition-colors duration-150" href="https://www.linkedin.com/in/mixel/">
              <AiFillLinkedin />
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero
