import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import cvData from '../data/cvData'
import { centramed, projects } from '../data/projects'
import { downloadCV } from '../utils/downloadCV'
import { openGame } from '../utils/openGame'

const ALIASES = {
  ayuda: 'help',
  sobre: 'about',
  proyectos: 'projects',
  experiencia: 'experience',
  habilidades: 'skills',
  contacto: 'contact',
  futbol: 'soccer',
  'fútbol': 'soccer',
  football: 'soccer',
  juego: 'soccer',
  game: 'soccer',
  cerveza: 'beer',
  otra: 'another',
  'otra cerveza': 'another',
  'another beer': 'another',
  limpiar: 'clear',
  salir: 'exit',
}

const QUICK_COMMANDS = ['projects', 'experience', 'cv', 'help']

const Prompt = () => <span className="text-ember">guest@mixel:~$ </span>

// The shell itself, used by the hero window and by the full-screen version.
// `onExit` is only passed by the full-screen one.
const Terminal = ({ onExit, autoFocus = false, logClassName = '' }) => {
  const { t, i18n } = useTranslation('global')
  const lang = i18n.language
  const cv = cvData[lang] || cvData.en
  const [history, setHistory] = useState([])
  const [showWelcome, setShowWelcome] = useState(true)
  const [input, setInput] = useState('')
  const inputRef = useRef(null)
  const logRef = useRef(null)

  useEffect(() => {
    if (autoFocus) inputRef.current.focus({ preventScroll: true })
  }, [autoFocus])

  // Scroll the log only, never the page
  useEffect(() => {
    logRef.current.scrollTop = logRef.current.scrollHeight
  }, [history])

  const commands = {
    help: () => t('terminal.help'),
    whoami: () => 'root',
    about: () => cv.summary,
    projects: () => [centramed, ...projects].map(({ id, name, kind, live }) => (
      <span key={id} className="block">
        <a href={live} target="_blank" rel="noopener noreferrer" className="text-cream underline underline-offset-4 hover:text-ember">{name}</a>
        {' '}{t(`projects.${kind}`)}
      </span>
    )),
    experience: () => cv.experience.map(({ company, role, period }) => (
      <span key={company} className="block"><span className="text-cream">{company}</span> {role}, {period}</span>
    )),
    skills: () => cv.skills.map(({ group, items }) => (
      <span key={group} className="block"><span className="text-cream">{group}:</span> {items.join(', ')}</span>
    )),
    contact: () => <a href={`mailto:${cv.email}`} className="text-cream underline underline-offset-4 hover:text-ember">{cv.email}</a>,
    cv: () => { downloadCV(lang); return t('terminal.cv') },
    soccer: () => { onExit?.(); openGame('soccer'); return t('terminal.soccer') },
    // Not in the help on purpose; secrets.txt drops the hint
    beer: () => { onExit?.(); openGame('beer'); return t('terminal.beer') },
    another: () => { onExit?.(); openGame('pour'); return t('terminal.another') },
    sudo: () => t('terminal.sudo'),
    ls: () => 'about  projects  experience  skills  contact  cv  secrets.txt',
    'cat secrets.txt': () => t('terminal.secrets'),
  }

  const run = (raw) => {
    const typed = raw.trim()
    if (!typed) return
    const name = ALIASES[typed.toLowerCase()] || typed.toLowerCase()
    if (name === 'clear') { setHistory([]); setShowWelcome(false); return }
    if (name === 'exit' && onExit) { onExit(); return }
    const output = Object.hasOwn(commands, name) ? commands[name]() : `${t('terminal.notFound')}: ${typed}`
    setHistory((h) => [...h, { typed, output }])
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    run(input)
    setInput('')
  }

  return (
    <div className="font-mono text-sm leading-relaxed text-left">
      <div
        ref={logRef}
        onClick={(e) => { if (!e.target.closest('a')) inputRef.current.focus({ preventScroll: true }) }}
        className={`overflow-y-auto p-4 text-paper/80 ${logClassName}`}
      >
        <div role="log">
          {showWelcome && (
            <>
              <p className="m-0"><Prompt /><span className="text-paper">mixel</span></p>
              <p className="m-0">{t('terminal.welcome')}</p>
            </>
          )}
          {history.map(({ typed, output }, index) => (
            <div key={index} className="mt-1">
              <p className="m-0 text-paper"><Prompt />{typed}</p>
              <div className="whitespace-pre-wrap break-words">{output}</div>
            </div>
          ))}
        </div>
        <form onSubmit={handleSubmit} className="flex items-center mt-1">
          <span className="mr-2 text-ember whitespace-nowrap">guest@mixel:~$</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label={t('terminal.input')}
            className="flex-1 min-w-0 p-0 text-base text-paper bg-transparent border-none outline-none caret-ember sm:text-sm"
            spellCheck={false}
            autoComplete="off"
            autoCapitalize="none"
          />
        </form>
      </div>

      <div className="flex flex-wrap gap-2 p-3 border-t border-paper/10">
        {QUICK_COMMANDS.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => run(t(`terminal.commands.${name}`))}
            className="px-3 min-h-[44px] min-w-[44px] text-cream rounded border border-cream/20 transition-colors hover:border-ember hover:text-ember"
          >
            {t(`terminal.commands.${name}`)}
          </button>
        ))}
      </div>
    </div>
  )
}

export default Terminal
