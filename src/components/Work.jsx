import React from 'react'
import { useTranslation } from 'react-i18next'
import cvData from '../data/cvData'
import { centramed, projects } from '../data/projects'
import CentramedDiagram from './CentramedDiagram'
import Frame from './Frame'

const External = ({ href, className, label, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={`btn ${className}`}>{children}</a>
)

const Featured = () => {
  const { t, i18n } = useTranslation("global")
  const { experience } = cvData[i18n.language] || cvData.en
  const job = experience.find(({ company }) => company === 'Centra Med')
  return (
    <div className="border-y band border-cream/10">
      <div className="px-6 py-14 mx-auto max-w-7xl md:py-20">
        <Frame name="centramed" boxed={false} className="lg:p-8">
          <div className="grid gap-6 items-end mb-12 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="m-0 font-mono text-sm text-ember">{t("centramed.role")}, {job.period}</p>
              <h3 className="m-0 mt-3 text-4xl font-extrabold tracking-tight text-cream md:text-6xl">{centramed.name}</h3>
              <p className="m-0 mt-4 max-w-[60ch] text-base leading-relaxed text-paper/80 md:text-lg">{job.description}</p>
            </div>
            <div>
              <External href={centramed.live} className="btn-primary" label={`${t("buttons.viewlive")}: ${centramed.name}`}>{t("buttons.viewlive")}</External>
            </div>
          </div>
          <CentramedDiagram />
        </Frame>
      </div>
    </div>
  )
}

const ProjectVisual = ({ project, t }) => {
  if (project.image) {
    return <img className="object-cover object-[0%_40%] w-full h-52 md:h-full" loading="lazy" src={project.image} alt={`${project.name}, ${t(`projects.${project.kind}`)}`} />
  }
  if (project.logo) {
    return (
      <div className="flex relative justify-center items-center h-44 bg-plum/40">
        <img src={project.logo} alt="" className="object-contain w-auto h-24 invert opacity-70" loading="lazy" />
        {project.inProgress && <span className="absolute right-3 bottom-2 font-mono text-xs text-cream">{t("projects.cooking")}</span>}
      </div>
    )
  }
  return (
    <div className="flex justify-center items-center h-44 bg-gradient-to-br from-[#c8b89a]/25 to-[#8a7a5a]/10">
      <span className="text-xl font-light tracking-widest uppercase text-[#d9c9ab]">AriBella</span>
    </div>
  )
}

const ProjectCard = ({ project }) => {
  const { t } = useTranslation("global")
  const { name, kind, stack, live, code = [], image } = project
  return (
    <article className={`figma-frame flex overflow-hidden flex-col ${image ? 'md:col-span-2 md:grid md:grid-cols-[1.25fr_1fr]' : ''}`}>
      <ProjectVisual project={project} t={t} />
      <div className={`flex flex-col flex-grow p-5 ${image ? 'md:p-8' : ''}`}>
        <h3 className={`m-0 font-bold text-cream ${image ? 'text-2xl md:text-3xl' : 'text-xl'}`}>{name}</h3>
        <p className="m-0 mt-2 text-base text-paper/80">{t(`projects.${kind}`)}</p>
        {stack.length > 0 && <p className="m-0 mt-2 font-mono text-sm text-paper/70">{stack.join(', ')}</p>}
        <div className="flex flex-wrap gap-2 pt-6 mt-auto">
          <External href={live} className={`btn-primary flex-1 ${code.length ? 'basis-full sm:basis-0' : ''}`} label={`${t("buttons.viewlive")}: ${name}`}>{t("buttons.viewlive")}</External>
          {code.map(({ part, url }) => (
            <External key={part} href={url} className="flex-1 btn-ghost whitespace-nowrap" label={`${t("buttons.github")}: ${name} ${part}`}>{part}</External>
          ))}
        </div>
      </div>
    </article>
  )
}

const Work = () => {
  const { t } = useTranslation("global")
  return (
    <section id="projects" aria-labelledby="projects-title" className="pt-8">
      <div className="px-6 mx-auto max-w-7xl">
        <h2 id="projects-title" className="mb-8 section-title">{t("projects.my")} {t("projects.projects")}</h2>
      </div>
      <Featured />
      <div className="px-6 py-14 mx-auto max-w-7xl">
        <Frame name="projects" boxed={false} className="grid gap-4 md:grid-cols-2">
          {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
        </Frame>
      </div>
    </section>
  )
}

export default Work
