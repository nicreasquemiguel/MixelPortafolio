import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import useDialog from '../hooks/useDialog'
import Terminal from './Terminal'

// Full-screen terminal, opened from the MIXEL logo
const MixelTerminal = ({ onClose }) => {
    const { t } = useTranslation('global')
    const [started, setStarted] = useState(false)
    const ref = useRef(null)
    useDialog(ref, true, onClose)

    useEffect(() => {
        if (started) return
        const handleKeyDown = (e) => {
            if (e.key !== 'Enter' || e.target.tagName === 'BUTTON') return
            e.preventDefault()
            setStarted(true)
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [started])

    return (
        <div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={t('terminal.title')}
            tabIndex={-1}
            className="flex fixed inset-0 z-[100] justify-center items-start p-4 pt-14 outline-none bg-ink md:p-10"
            onClick={started ? undefined : () => setStarted(true)}
        >
            <div className="w-full max-w-2xl">
                {started ? (
                    <Terminal autoFocus onExit={onClose} logClassName="max-h-[60vh]" />
                ) : (
                    <div className="p-4 font-mono text-sm text-paper">
                        <p>
                            <span className="text-ember">guest@mixel</span>
                            <span className="text-paper/70">:~$ </span>
                            sudo mixel
                            <span className="inline-block w-[1ch] terminal-cursor">|</span>
                        </p>
                        <p className="mt-3 text-paper/70">{t('terminal.start')}</p>
                    </div>
                )}
            </div>

            <button
                onClick={(e) => { e.stopPropagation(); onClose() }}
                aria-label={t('nav.close')}
                className="absolute top-2 right-2 w-11 h-11 text-lg leading-none text-paper/70 bg-transparent border-none hover:text-paper transition-colors"
            >
                ✕
            </button>
        </div>
    )
}

export default MixelTerminal
