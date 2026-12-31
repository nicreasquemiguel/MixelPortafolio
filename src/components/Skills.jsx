import { IoLogoPython } from 'react-icons/io'
import { SiDjango, SiFastapi, SiDocker, SiReact, SiChatbot } from "react-icons/si";
import { MdHealthAndSafety } from "react-icons/md";
import { FaAws } from "react-icons/fa";
import { TbApi, TbHierarchy } from "react-icons/tb";
import { useTranslation } from 'react-i18next';
import Frame from './Frame';

const MAIN = [
  { id: "python", icon: IoLogoPython },
  { id: "django", icon: SiDjango },
  { id: "fastapi", icon: SiFastapi },
  { id: "apis", icon: TbApi },
  { id: "microsvcs", icon: TbHierarchy },
  { id: "standards", icon: MdHealthAndSafety },
  { id: "ai", icon: SiChatbot },
  { id: "aws", icon: FaAws },
  { id: "docker", icon: SiDocker },
  { id: "react", icon: SiReact },
]

const OTHERS = [
  { group: "backend", ids: ["databases", "redis", "celery", "pytest", "oauth", "elevenlabs"] },
  { group: "frontend", ids: ["html", "css", "javascript", "tailwind"] },
  { group: "devops", ids: ["terraform", "cicd", "github"] },
  { group: "it", ids: ["pc", "network", "security", "support", "leadership"] },
]

const Skills = () => {
  const { t } = useTranslation("global")
  return (
    <section id="skills" aria-labelledby="skills-title" className="px-6 py-16 mx-auto max-w-7xl">
      <h2 id="skills-title" className="mb-8 section-title">{t("skills.my")} {t("skills.skills")}</h2>

      <Frame name="skills" boxed={false}>
        <ul className="grid gap-px p-0 m-0 overflow-hidden list-none rounded-lg border bg-cream/10 border-cream/10 sm:grid-cols-2 lg:grid-cols-5">
          {MAIN.map(({ id, icon: Icon }) => (
            <li key={id} className="flex gap-4 items-start p-5 bg-surface lg:flex-col">
              <Icon aria-hidden="true" className="flex-shrink-0 text-3xl text-ember" />
              <div>
                <h3 className="m-0 text-base font-bold text-cream">{t(`skills.items.${id}.label`)}</h3>
                <p className="m-0 mt-1 text-sm leading-snug text-paper/75">{t(`skills.items.${id}.desc`)}</p>
              </div>
            </li>
          ))}
        </ul>

        <h3 className="mt-10 mb-4 text-lg font-bold text-cream">{t("skills.also")}</h3>
        <dl className="grid gap-x-8 gap-y-4 m-0 sm:grid-cols-2 lg:grid-cols-4">
          {OTHERS.map(({ group, ids }) => (
            <div key={group}>
              <dt className="font-mono text-sm text-ember">{t(`skills.groups.${group}`)}</dt>
              <dd className="m-0 mt-1 text-base leading-relaxed text-paper/80">{ids.map((id) => t(`skills.items.${id}.label`)).join(', ')}</dd>
            </div>
          ))}
        </dl>
      </Frame>
    </section>
  )
}

export default Skills
