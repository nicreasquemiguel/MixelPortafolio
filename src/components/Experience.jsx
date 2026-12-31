import React, { useState } from 'react'
import { MdDateRange, MdLocationOn, MdExpandMore, MdWork } from "react-icons/md";
import { useTranslation } from 'react-i18next';
import cvData from '../data/cvData';
import Frame from './Frame';

const JobMeta = ({ period, location }) => (
    <div className="flex flex-wrap gap-x-4 gap-y-2 pt-3 text-sm text-paper/60 border-t border-paper/[0.06]">
        <div className="flex gap-1.5 items-center">
            <MdDateRange aria-hidden="true" className='text-ember'/>
            <span>{period}</span>
        </div>
        <div className="flex gap-1.5 items-center">
            <MdLocationOn aria-hidden="true" className='text-ember'/>
            <span>{location}</span>
        </div>
    </div>
)

const Experience = () => {
    const { t, i18n } = useTranslation("global")
    const [expandedCards, setExpandedCards] = useState([0])
    const { experience } = cvData[i18n.language] || cvData.en

    const toggleCard = (index) => {
        if (index === 0) return
        setExpandedCards(prev =>
            prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
        )
    }

    return (
        <section id="experience" aria-labelledby="experience-title" className='px-6 py-16 mx-auto max-w-7xl'>

            <h2 id="experience-title" className="mb-8 section-title">
                {t("experience.work")} {t("experience.experience")}
            </h2>
            <Frame name="experience" boxed={false}>
                <div className="space-y-3">
                    {experience.map((exp, index) => {
                        const isExpanded = expandedCards.includes(index)
                        return (
                            <div key={exp.company} className={`figma-frame p-4 md:p-5 group ${exp.current ? 'border-l-2 border-l-ember/40' : ''}`}>
                                <div
                                    onClick={() => toggleCard(index)}
                                    className={`flex flex-wrap gap-3 justify-between items-start ${index !== 0 ? 'cursor-pointer' : ''}`}
                                >
                                    <div className="flex gap-3 items-start w-full min-w-0 sm:flex-1 sm:w-auto">
                                        <div className={`flex items-center justify-center w-8 h-8 flex-shrink-0 ${exp.current ? 'text-green-400' : 'text-paper/60'}`}>
                                            <MdWork aria-hidden="true" className="text-lg" />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <h3 className='text-base font-semibold leading-snug text-cream group-hover:text-ember transition-colors duration-150'>{exp.role}</h3>
                                            <p className='text-sm text-ember mt-0.5'>{exp.company}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-2 justify-between items-center pl-11 w-full min-h-[44px] sm:pl-0 sm:w-auto">
                                        <span className={`text-xs px-2 py-0.5 rounded border font-medium whitespace-nowrap ${
                                            exp.current
                                                ? 'bg-green-500/10 text-green-400 border-green-500/20'
                                                : 'bg-paper/[0.04] text-paper/70 border-paper/[0.08]'
                                        }`}>
                                            {t(`experience.${exp.type}`)}
                                        </span>
                                        {index !== 0 && (
                                            <button
                                                aria-expanded={isExpanded}
                                                aria-controls={`job-${index}`}
                                                aria-label={`${t("experience.responsibilities")}: ${exp.company}`}
                                                className="flex justify-center items-center p-0 w-11 h-11 text-paper/70 bg-transparent rounded border-none hover:text-cream transition-colors"
                                            >
                                                <MdExpandMore aria-hidden="true" className={`text-2xl transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
                                            </button>
                                        )}
                                    </div>
                                </div>

                                <div
                                    id={`job-${index}`}
                                    className={`grid transition-all duration-300 ease-in-out ${isExpanded ? 'grid-rows-[1fr] opacity-100 visible' : 'grid-rows-[0fr] opacity-0 invisible'}`}
                                >
                                    <div className="overflow-hidden min-h-0">
                                        <div className="mt-3 pl-3 border-l border-ember/30">
                                            <p className='text-base text-paper/70 leading-relaxed'>{exp.description}</p>
                                        </div>

                                        <div className="mt-4">
                                            <h4 className="text-xs font-semibold text-paper/60 uppercase tracking-[0.15em] mb-2">
                                                {t("experience.responsibilities")}
                                            </h4>
                                            <ul className="grid grid-cols-1 gap-2 p-0 m-0 list-none md:grid-cols-2">
                                                {exp.bullets.map((bullet) => (
                                                    <li key={bullet} className="flex gap-2 items-start text-base leading-relaxed text-paper/70">
                                                        <div className="w-1 h-1 mt-[11px] bg-ember/60 rounded-full flex-shrink-0"></div>
                                                        {bullet}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-3">
                                    <JobMeta period={exp.period} location={exp.location} />
                                </div>
                            </div>
                        )
                    })}
                </div>
            </Frame>
        </section>
    )
}

export default Experience
