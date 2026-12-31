import {useState , useRef, useEffect } from 'react'
import {AiOutlineClose, AiOutlineMenu} from 'react-icons/ai'
import LangModal from './LangModal'
import MixelTerminal from './MixelTerminal'
import useDialog from '../hooks/useDialog'
import { getSavedLanguage } from '../utils/language'
import { US, MX } from 'country-flag-icons/react/3x2'
import { useTranslation } from 'react-i18next'

const Navbar = () => {
    const [nav, setNav] = useState(false)
    const [open, setOpen] = useState(() => !getSavedLanguage())
    const [terminal, setTerminal] = useState(false)

    const ref = useRef()
    const {t, i18n} = useTranslation("global")

    const closeNav = () => setNav(false)
    useDialog(ref, nav, closeNav)

    useEffect(()=>{
        let handler = (e) =>{
            if(ref.current && !ref.current.contains(e.target)){
                setNav(false)
            }
        }
        document.addEventListener("mousedown", handler)
        return()=>{ document.removeEventListener("mousedown", handler) }
    })

  return (
    <>
      <LangModal open={open} onClose={() => setOpen(false)}/>
      {terminal && <MixelTerminal onClose={() => setTerminal(false)} />}

      {/* Backdrop */}
      {nav && (
        <div
          onClick={closeNav}
          className="fixed inset-0 z-[55] bg-black/50 backdrop-blur-sm"
        />
      )}

      {/* Mobile drawer */}
      <div
        ref={ref}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={t("nav.menu")}
        tabIndex={-1}
        // Hidden (not just off-screen) while closed, so Tab skips its links
        style={{ height: '100dvh', transition: nav ? 'transform 300ms' : 'transform 300ms, visibility 0s 300ms' }}
        className={`fixed top-0 left-0 w-[75%] max-w-xs z-[60] flex flex-col overflow-y-auto outline-none bg-[#1a1a1a]/90 backdrop-blur-xl border-r border-white/[0.08]
          ${nav ? 'translate-x-0 visible' : '-translate-x-full invisible'}`}
      >
          <div className="flex items-center justify-between px-5 h-14 border-b border-white/[0.06]">
            <button onClick={() => { closeNav(); setTerminal(true) }} aria-label={t("nav.openTerminal")} className='p-0 min-h-[44px] text-base font-bold tracking-wider bg-transparent border-none cursor-pointer primary-color'>MIXEL</button>
            <button onClick={closeNav} aria-label={t("nav.close")} className="flex justify-center items-center -mr-3 w-11 h-11 text-white/70 hover:text-white bg-transparent border-none cursor-pointer">
              <AiOutlineClose aria-hidden="true" size={20}/>
            </button>
          </div>

          <ul className='px-4 py-4 text-base list-none space-y-1 flex-1'>
              <li><a onClick={closeNav} className='nav-link block px-3 py-2.5 rounded hover:bg-white/[0.06]' href='#home'>{t("nav.home")}</a></li>
              <li><a onClick={closeNav} className='nav-link block px-3 py-2.5 rounded hover:bg-white/[0.06]' href='#about'>{t("nav.about")}</a></li>
              <li><a onClick={closeNav} className='nav-link block px-3 py-2.5 rounded hover:bg-white/[0.06]' href='#skills'>{t("nav.skills")}</a></li>
              <li><a onClick={closeNav} className='nav-link block px-3 py-2.5 rounded hover:bg-white/[0.06]' href='#experience'>{t("nav.experience")}</a></li>
              <li><a onClick={closeNav} className='nav-link block px-3 py-2.5 rounded hover:bg-white/[0.06]' href='#projects'>{t("nav.projects")}</a></li>
              <li><a onClick={closeNav} className='nav-link block px-3 py-2.5 rounded hover:bg-white/[0.06]' href='#contact'>{t("nav.contact")}</a></li>
          </ul>

          <div className='px-5 py-4 border-t border-white/[0.06]'>
            <button onClick={()=>{ closeNav(); setOpen(true) }} aria-label={t("nav.changeLanguage")} className='flex items-center p-0 w-11 h-11 text-white bg-transparent border-none cursor-pointer'>
                {i18n.language === 'en' ? <US/> : <MX/>}
            </button>
          </div>
      </div>

      {/* Top navbar */}
      <header className='fixed top-0 left-0 right-0 z-50 flex justify-between items-center h-12 px-5 bg-[#1e1e1e]/95 backdrop-blur-md border-b border-white/[0.08]'>
          <button onClick={() => setTerminal(true)} aria-label={t("nav.openTerminal")} className='p-0 min-h-[44px] text-base font-bold tracking-wider bg-transparent border-none cursor-pointer primary-color'>MIXEL</button>

          <nav aria-label={t("nav.menu")} className='hidden md:block'>
          <ul className='flex gap-1 items-center p-0 m-0 list-none'>
              <li><a className='nav-link flex items-center text-sm px-3 min-h-[44px] rounded hover:bg-white/[0.06]' href='#home'>{t("nav.home")}</a></li>
              <li><a className='nav-link flex items-center text-sm px-3 min-h-[44px] rounded hover:bg-white/[0.06]' href='#about'>{t("nav.about")}</a></li>
              <li><a className='nav-link flex items-center text-sm px-3 min-h-[44px] rounded hover:bg-white/[0.06]' href='#skills'>{t("nav.skills")}</a></li>
              <li><a className='nav-link flex items-center text-sm px-3 min-h-[44px] rounded hover:bg-white/[0.06]' href='#experience'>{t("nav.experience")}</a></li>
              <li><a className='nav-link flex items-center text-sm px-3 min-h-[44px] rounded hover:bg-white/[0.06]' href='#projects'>{t("nav.projects")}</a></li>
              <li><a className='nav-link flex items-center text-sm px-3 min-h-[44px] rounded hover:bg-white/[0.06]' href='#contact'>{t("nav.contact")}</a></li>
              <li className='ml-2 pl-2 border-l border-white/[0.1]'>
                  <button onClick={()=>setOpen(true)} aria-label={t("nav.changeLanguage")} className='flex items-center px-2 w-11 h-11 text-white bg-transparent border-none cursor-pointer'>
                      {i18n.language === 'en' ? <US/> : <MX/>}
                  </button>
              </li>
          </ul>
          </nav>

          <button onClick={()=>setNav(true)} aria-label={t("nav.openMenu")} aria-expanded={nav} aria-controls="mobile-menu" className='flex justify-center items-center -mr-3 w-11 h-11 cursor-pointer md:hidden text-white/70 bg-transparent border-none'>
              <AiOutlineMenu aria-hidden="true" size={22}/>
          </button>
      </header>
    </>
  )
}

export default Navbar
