import React from 'react'
import uvm from '../../assets/logos/uvm.webp'
import udg from '../../assets/logos/udg.webp'
import graduado from '../../assets/graduado.webp'
import { MdSchool } from 'react-icons/md'
import { useTranslation } from 'react-i18next'

const Studies = () => {
  const { t } = useTranslation('global')

  const studies = [
    {
      title: 'Universidad del Valle de México',
      logo: uvm,
      period: '2018 – 2023',
      degree: t('studies.engineer')
    },
    {
      title: 'Universidad de Guadalajara',
      logo: udg,
      period: '2014 – 2018',
      degree: t('studies.tech')
    }
  ]

  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-start">
      <div className="flex-shrink-0 flex justify-center md:justify-start">
        <div className="overflow-hidden rounded-lg">
          <img
            src={graduado}
            alt={t('about.graduation')}
            loading="lazy"
            className="w-full h-36 object-cover md:w-32 md:h-44 brightness-90"
          />
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {studies.map((item) => (
          <div key={item.title} className="figma-frame p-5 group">
            <div className="flex items-center gap-3">
              <img src={item.logo} alt="" loading="lazy" className="flex-shrink-0 h-8 w-8 object-contain" />
              <div className="hidden xs:flex flex-shrink-0 h-8 w-8 items-center justify-center rounded bg-red-500/10 text-red-400">
                <MdSchool className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-base font-semibold leading-snug text-white">{item.title}</h4>
                <p className="text-sm text-white/70">{item.degree}</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-white/[0.06]">
              <p className="text-sm font-medium text-red-400">{item.period}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Studies
