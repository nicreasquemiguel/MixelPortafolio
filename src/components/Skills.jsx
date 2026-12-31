import { IoLogoPython, IoLogoGithub, IoLogoJavascript, IoLogoHtml5, IoLogoCss3 } from 'react-icons/io'
import { SiDjango, SiTailwindcss, SiFastapi, SiDocker, SiReact, SiChatbot, SiElevenlabs, SiTerraform, SiRedis, SiCelery, SiPytest } from "react-icons/si";
import { HiComputerDesktop } from "react-icons/hi2";
import { MdNetworkWifi3Bar, MdOutlineSecurity, MdGroups, MdLockPerson, MdHealthAndSafety } from "react-icons/md";
import { BiSupport } from "react-icons/bi";
import { FaAws, FaDatabase } from "react-icons/fa";
import { TbApi, TbHierarchy, TbInfinity } from "react-icons/tb";
import { Tooltip } from 'react-tooltip'
import 'react-tooltip/dist/react-tooltip.css'
import { useTranslation } from 'react-i18next';

const groups = [
  {
    id: "backend",
    strong: true,
    skills: [
      { id: "python",    icon: IoLogoPython },
      { id: "django",    icon: SiDjango },
      { id: "fastapi",   icon: SiFastapi },
      { id: "apis",      icon: TbApi },
      { id: "microsvcs", icon: TbHierarchy },
      { id: "databases", icon: FaDatabase },
      { id: "ai",        icon: SiChatbot },
      { id: "elevenlabs",icon: SiElevenlabs },
      { id: "redis",     icon: SiRedis },
      { id: "celery",    icon: SiCelery },
      { id: "pytest",    icon: SiPytest },
      { id: "oauth",     icon: MdLockPerson },
      { id: "standards", icon: MdHealthAndSafety },
    ]
  },
  {
    id: "frontend",
    skills: [
      { id: "html",       icon: IoLogoHtml5 },
      { id: "css",        icon: IoLogoCss3 },
      { id: "javascript", icon: IoLogoJavascript },
      { id: "react",      icon: SiReact },
      { id: "tailwind",   icon: SiTailwindcss },
    ]
  },
  {
    id: "devops",
    skills: [
      { id: "docker",    icon: SiDocker },
      { id: "aws",       icon: FaAws },
      { id: "terraform", icon: SiTerraform },
      { id: "cicd",      icon: TbInfinity },
      { id: "github",    icon: IoLogoGithub },
    ]
  },
  {
    id: "it",
    skills: [
      { id: "pc",       icon: HiComputerDesktop },
      { id: "network",  icon: MdNetworkWifi3Bar },
      { id: "security", icon: MdOutlineSecurity },
      { id: "support",  icon: BiSupport },
      { id: "leadership", icon: MdGroups },
    ]
  },
]

const SkillChip = ({ id, icon: Icon, strong }) => {
  const { t } = useTranslation("global")
  return (
    <li
      data-tooltip-id={id}
      data-tooltip-content={t(`skills.items.${id}.desc`)}
      className={`flex items-center gap-2 px-3 py-2 cursor-default group rounded-lg border transition-colors duration-150 sm:flex-col sm:justify-center sm:px-2 sm:py-4
        ${strong
          ? 'bg-red-500/[0.06] border-red-500/20 hover:border-red-500/40'
          : 'bg-[#252525] border-white/[0.08] hover:border-red-500/30'
        }`}
    >
      <Icon aria-hidden="true" className={`text-xl sm:text-3xl transition-colors duration-150 group-hover:text-red-400 ${strong ? 'text-red-400/80' : 'text-white/70'}`} />
      <span className="text-sm sm:text-xs text-white/70 group-hover:text-white transition-colors duration-150 text-center leading-tight">
        {t(`skills.items.${id}.label`)}
      </span>
      <Tooltip id={id} className="!max-w-[220px] !text-center" />
    </li>
  )
}

const Skills = () => {
  const { t } = useTranslation("global")
  return (
    <section id="skills" aria-labelledby="skills-title" className="px-6 py-16 mx-auto max-w-7xl">

      <p aria-hidden="true" className='mb-2 text-xs font-medium text-white/50 uppercase tracking-[0.2em]'>skills — frame</p>
      <div className="figma-frame p-6 md:p-8 space-y-8">
        <div className="flex items-center gap-2">
          <h2 id="skills-title" className="text-sm font-semibold text-white/70 uppercase tracking-[0.15em]">
            {t("skills.my")} {t("skills.skills")}
          </h2>
          <div className="flex-1 h-px bg-white/[0.06]"></div>
        </div>

        {groups.map((group) => (
          <div key={group.id}>
            <div className="flex items-center gap-3 mb-4">
              <h3 className="text-xs font-medium text-white/60 uppercase tracking-[0.2em]">
                {t(`skills.groups.${group.id}`)}
              </h3>
              {group.strong && (
                <span className="px-2 py-0.5 text-xs font-semibold text-red-400 border border-red-500/30 rounded-full">
                  {t("skills.strongest")}
                </span>
              )}
            </div>
            <ul className="flex flex-wrap gap-2 p-0 m-0 list-none sm:grid sm:grid-cols-4 sm:gap-4 md:grid-cols-6 lg:grid-cols-8">
              {group.skills.map((skill) => (
                <SkillChip key={skill.id} strong={group.strong} {...skill} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
