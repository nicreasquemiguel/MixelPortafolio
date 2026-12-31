import React from 'react'
import tp from '../assets/screenshots/terraza-pineda.webp'
import centramed from '../assets/screenshots/centramed.webp'
import trofi from '../assets/logos/trofi.webp'
import { useTranslation } from 'react-i18next'

const Work = () => {
    const {t} = useTranslation("global")
    return (
        <section id="projects" aria-labelledby="projects-title" className='px-6 py-16 mx-auto max-w-7xl'>

            <p aria-hidden="true" className='mb-2 text-xs font-medium text-white/50 uppercase tracking-[0.2em]'>projects — frame</p>
            <div className="figma-frame p-6 md:p-8">
                <div className="flex items-center gap-2 mb-8">
                    <h2 id="projects-title" className="text-sm font-semibold text-white/70 uppercase tracking-[0.15em]">
                        {t("projects.my")} {t("projects.projects")}
                    </h2>
                    <div className="flex-1 h-px bg-white/[0.06]"></div>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">

                    <div className="figma-frame flex flex-col overflow-hidden group">
                        <div className="overflow-hidden border-b border-white/[0.06]">
                            <img className="object-cover object-[0%_40%] w-full h-44 transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100" loading="lazy" src={tp} alt="Terraza Pineda Frontend"/>
                        </div>
                        <div className="flex flex-col flex-grow p-5">
                            <p className="text-xs text-white/60 uppercase tracking-[0.15em] mb-2">Frontend</p>
                            <h3 className="text-base font-semibold text-white group-hover:text-red-400 transition-colors duration-150">Terraza Pineda</h3>
                            <p className="text-sm text-white/70 mt-1 mb-4">{t("projects.booking")} • React • Tailwind CSS</p>
                            <div className="flex gap-2 mt-auto">
                                <a href='https://terrazapineda-app.netlify.app/' className="flex flex-1 items-center justify-center min-h-[44px] px-3 text-sm text-center text-white no-underline bg-red-500/20 hover:bg-red-500/30 border border-red-500/20 hover:border-red-500/40 rounded transition-all duration-150">
                                    {t("buttons.viewlive")}
                                </a>
                                <a href='https://github.com/nicreasquemiguel/TerrazaPineda_Frontend' className="flex flex-1 items-center justify-center min-h-[44px] px-3 text-sm text-center text-white/70 hover:text-white no-underline bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] rounded transition-all duration-150">
                                    {t("buttons.github")}
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="figma-frame flex flex-col overflow-hidden group">
                        <div className="overflow-hidden border-b border-white/[0.06]">
                            <img className="object-cover object-[0%_40%] w-full h-44 transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100" loading="lazy" src={tp} alt="Terraza Pineda Backend"/>
                        </div>
                        <div className="flex flex-col flex-grow p-5">
                            <p className="text-xs text-white/60 uppercase tracking-[0.15em] mb-2">Backend</p>
                            <h3 className="text-base font-semibold text-white group-hover:text-red-400 transition-colors duration-150">Terraza Pineda</h3>
                            <p className="text-sm text-white/70 mt-1 mb-4">{t("projects.booking")} • Python • Django • DRF</p>
                            <div className="flex gap-2 mt-auto">
                                <a href='https://github.com/nicreasquemiguel/TerrazaPineda_Backend' className="flex flex-1 items-center justify-center min-h-[44px] px-3 text-sm text-center text-white/70 hover:text-white no-underline bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] rounded transition-all duration-150">
                                    {t("buttons.github")}
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="figma-frame flex flex-col overflow-hidden group">
                        <div className="overflow-hidden border-b border-white/[0.06]">
                            <img className="object-cover w-full h-44 transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100" loading="lazy" src={centramed} alt="Centramed Medical ERM"/>
                        </div>
                        <div className="flex flex-col flex-grow p-5">
                            <p className="text-xs text-white/60 uppercase tracking-[0.15em] mb-2">Fullstack</p>
                            <h3 className="text-base font-semibold text-white group-hover:text-red-400 transition-colors duration-150">Centramed</h3>
                            <p className="text-sm text-white/70 mt-1 mb-4">{t("projects.medical")} • {t("skills.items.microsvcs.label")} • Django • FastAPI</p>
                            <div className="flex gap-2 mt-auto">
                                <a href='https://www.gastroenterologydiagnosticscenter.com/' target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center min-h-[44px] px-3 text-sm text-center text-white no-underline bg-red-500/20 hover:bg-red-500/30 border border-red-500/20 hover:border-red-500/40 rounded transition-all duration-150">
                                    {t("buttons.viewlive")}
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="figma-frame flex flex-col overflow-hidden group">
                        <div className="overflow-hidden border-b border-white/[0.06]">
                            <div className="w-full h-44 bg-gradient-to-br from-[#c8b89a]/20 to-[#8a7a5a]/10 flex items-center justify-center">
                                <span className="text-xl font-light tracking-widest text-[#c8b89a] uppercase">AriBella</span>
                            </div>
                        </div>
                        <div className="flex flex-col flex-grow p-5">
                            <p className="text-xs text-white/60 uppercase tracking-[0.15em] mb-2">Frontend</p>
                            <h3 className="text-base font-semibold text-white group-hover:text-red-400 transition-colors duration-150">AribellaMedSpa</h3>
                            <p className="text-sm text-white/70 mt-1 mb-4">{t("projects.spa")} • React • Tailwind CSS</p>
                            <div className="flex gap-2 mt-auto">
                                <a href='https://aribellamedspa.com/' target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center min-h-[44px] px-3 text-sm text-center text-white no-underline bg-red-500/20 hover:bg-red-500/30 border border-red-500/20 hover:border-red-500/40 rounded transition-all duration-150">
                                    {t("buttons.viewlive")}
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="figma-frame flex flex-col overflow-hidden group border-dashed">
                        <div className="flex items-center justify-center h-44 border-b border-white/[0.06] bg-white/[0.02] relative">
                            <img src={trofi} alt="Trofi App" className="h-28 w-auto object-contain opacity-20 group-hover:opacity-30 transition-opacity duration-300 invert" loading="lazy" />
                            <span className="absolute bottom-2 right-3 text-xs text-white/60 uppercase tracking-[0.15em]">{t("projects.cooking")}</span>
                        </div>
                        <div className="flex flex-col flex-grow p-5">
                            <p className="text-xs text-white/60 uppercase tracking-[0.15em] mb-2">Fullstack</p>
                            <h3 className="text-base font-semibold text-white group-hover:text-red-400 transition-colors duration-150">Trofi App</h3>
                            <p className="text-sm text-white/70 mt-1 mb-4">{t("projects.tournaments")}</p>
                            <div className="flex gap-2 mt-auto">
                                <a href='https://www.trofi.club/' target="_blank" rel="noopener noreferrer" className="flex flex-1 items-center justify-center min-h-[44px] px-3 text-sm text-center text-white no-underline bg-red-500/20 hover:bg-red-500/30 border border-red-500/20 hover:border-red-500/40 rounded transition-all duration-150">
                                    {t("buttons.viewlive")}
                                </a>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Work
