import React, { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import beer from '../games/beer'
import pour from '../games/pour'
import soccer from '../games/soccer'
import { HEIGHT, WIDTH } from '../games/shared'
import useDialog from '../hooks/useDialog'
import { OPEN_GAME } from '../utils/openGame'

const GAMES = { soccer, beer, pour }

const KONAMI_SEQUENCE = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'b', 'a'
]

// Keeps the canvas in proportion and shrinks it so the whole window fits on short screens
const CANVAS_BOX = {
    aspectRatio: `${WIDTH} / ${HEIGHT}`,
    width: `max(236px, min(100%, ${WIDTH}px, (100dvh - 220px) * ${WIDTH / HEIGHT}))`,
}

// Sharp on high-density screens
const SCALE = Math.min(3, window.devicePixelRatio || 1)

// Window, start screen and score screen shared by all the games
const GameDialog = ({ game, onClose }) => {
    const { t } = useTranslation('global')
    const text = (key, options) => t(`easterEgg.${game.id}.${key}`, options)
    const priorities = t('easterEgg.priorities', { returnObjects: true })
    const titles = text('titles', { returnObjects: true })

    const dialogRef = useRef(null)
    const canvasRef = useRef(null)
    const nameInputRef = useRef(null)
    const keysRef = useRef({ left: false, right: false })
    const stateRef = useRef(null)
    if (!stateRef.current) stateRef.current = game.create()

    const [status, setStatus] = useState('idle')
    const [ending, setEnding] = useState(null)
    const [score, setScore] = useState(0)
    const [best, setBest] = useState(0)
    const [ticketId, setTicketId] = useState(null)
    const [priority, setPriority] = useState(priorities[0])
    const [ticketTitle, setTicketTitle] = useState(titles[0])
    const [playerName, setPlayerName] = useState('')
    const initial = (playerName.trim()[0] || 'M').toUpperCase()

    useDialog(dialogRef, true, onClose)

    useEffect(() => {
        const id = requestAnimationFrame(() => nameInputRef.current?.focus())
        return () => cancelAnimationFrame(id)
    }, [])

    const startGame = () => {
        // The first game uses what the start screen already shows
        if (status !== 'idle') stateRef.current = game.create()
        keysRef.current = { left: false, right: false }
        setTicketId(null)
        setPriority(priorities[0])
        setStatus('playing')
    }

    const fileTicket = () => {
        setTicketId(`MIXEL-${Math.floor(100 + Math.random() * 900)}`)
        setTicketTitle(titles[Math.floor(Math.random() * titles.length)])
    }

    // Always the latest values, without restarting the loop or the listeners
    const latest = useRef({})
    useEffect(() => {
        latest.current = { startGame, view: { initial, labels: text('labels', { returnObjects: true }) } }
    })

    useEffect(() => {
        const ctx = canvasRef.current.getContext('2d')
        ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0)
        let last = null
        let frame

        const loop = (now) => {
            const state = stateRef.current
            // Capped, so coming back to a paused tab doesn't skip ahead
            const dt = Math.min(0.05, (now - (last ?? now)) / 1000)
            last = now
            const reason = status === 'playing' ? game.step(state, dt, keysRef.current) : null
            game.draw(ctx, state, latest.current.view)
            if (reason) {
                setScore(state.score)
                setBest((prev) => Math.max(prev, state.score))
                setEnding(reason)
                setStatus('over')
                return
            }
            frame = requestAnimationFrame(loop)
        }

        frame = requestAnimationFrame(loop)
        return () => cancelAnimationFrame(frame)
    }, [status, game])

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'ArrowLeft') keysRef.current.left = true
            if (e.key === 'ArrowRight') keysRef.current.right = true
            // Let the buttons and the name field handle their own Enter and Space
            if ((e.key !== 'Enter' && e.key !== ' ') || e.target.closest?.('button, input, select')) return
            e.preventDefault()
            if (e.repeat) return
            if (status === 'playing') game.press?.(stateRef.current)
            else latest.current.startGame()
        }
        const handleKeyUp = (e) => {
            if (e.key === 'ArrowLeft') keysRef.current.left = false
            if (e.key === 'ArrowRight') keysRef.current.right = false
            if (e.key === 'Enter' || e.key === ' ') release()
        }
        const release = () => game.release?.(stateRef.current)
        window.addEventListener('keydown', handleKeyDown)
        window.addEventListener('keyup', handleKeyUp)
        window.addEventListener('pointerup', release)
        window.addEventListener('pointercancel', release)
        window.addEventListener('blur', release)
        return () => {
            window.removeEventListener('keydown', handleKeyDown)
            window.removeEventListener('keyup', handleKeyUp)
            window.removeEventListener('pointerup', release)
            window.removeEventListener('pointercancel', release)
            window.removeEventListener('blur', release)
        }
    }, [status, game])

    // Mouse or finger
    const handlePointerMove = (e) => {
        if (status !== 'playing') return
        const box = e.currentTarget.getBoundingClientRect()
        game.point?.(stateRef.current, (e.clientX - box.left) * (WIDTH / box.width))
    }
    const handlePointerDown = (e) => {
        if (status !== 'playing' || e.button !== 0) return
        handlePointerMove(e)
        game.press?.(stateRef.current)
    }

    return (
        <div ref={dialogRef} role="dialog" aria-modal="true" aria-label={text('header')} tabIndex={-1} className="flex overflow-y-auto fixed inset-0 z-[100] p-4 outline-none bg-black/90">
            <div className="figma-frame p-4 m-auto md:p-5 w-full max-w-[400px]">
                <div className="flex justify-between items-center mb-3">
                    <p className="text-xs font-medium text-paper/70 uppercase tracking-[0.2em]">{text('header')}</p>
                    <button onClick={onClose} aria-label={t('nav.close')} className="w-11 h-11 flex-shrink-0 text-lg leading-none text-paper/70 bg-transparent border-none hover:text-white transition-colors">✕</button>
                </div>

                <div className="overflow-hidden relative mx-auto rounded-lg border border-paper/[0.08]" style={CANVAS_BOX}>
                    <canvas ref={canvasRef} width={WIDTH * SCALE} height={HEIGHT * SCALE} onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onContextMenu={(e) => e.preventDefault()} className="block w-full h-full select-none touch-none [-webkit-touch-callout:none]" />

                    {status !== 'playing' && (
                        <div className="flex absolute inset-0 flex-col gap-3 justify-center items-center text-center bg-black/70">
                            {status === 'over' ? (
                                <>
                                    <p className="text-sm font-semibold text-ember">{text(`over.${ending}`)}</p>
                                    <p className="text-2xl font-bold text-white">{score} {game.emoji}</p>
                                    <p className="text-xs text-paper/70">{t('easterEgg.best')}: {best}</p>

                                    {ticketId ? (
                                        <div className="w-full max-w-[220px] mx-auto p-3.5 text-left bg-white rounded-xl shadow-lg">
                                            <p className="mb-2 text-sm font-semibold text-gray-800">{ticketTitle}</p>
                                            <div className="flex gap-1.5 items-center mb-3">
                                                <span className="inline-block px-2 py-0.5 text-[10px] text-red-600 rounded-md border border-red-300">
                                                    {t('easterEgg.bugTag')}
                                                </span>
                                                <span className="flex gap-1 items-center text-[10px] text-gray-500">
                                                    <svg viewBox="0 0 16 16" fill="none" className="flex-shrink-0 w-3 h-3">
                                                        <path d="M4 6l4 4 4-4" stroke="#2684FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                                    </svg>
                                                    <select
                                                        value={priority}
                                                        aria-label={t('easterEgg.priority')}
                                                        onChange={(e) => setPriority(e.target.value)}
                                                        onClick={(e) => e.stopPropagation()}
                                                        className="text-[10px] text-gray-600 bg-transparent border-none outline-none cursor-pointer"
                                                    >
                                                        {priorities.map((p) => (
                                                            <option key={p} value={p}>{p}</option>
                                                        ))}
                                                    </select>
                                                </span>
                                            </div>
                                            <div className="flex justify-between items-center">
                                                <div className="flex gap-1.5 items-center">
                                                    <span className="flex justify-center items-center w-4 h-4 text-white bg-blue-600 rounded border border-blue-600">
                                                        <svg viewBox="0 0 16 16" fill="none" className="w-2.5 h-2.5">
                                                            <path d="M3 8l3 3 7-7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                                        </svg>
                                                    </span>
                                                    <span className="text-xs font-medium text-gray-700">{ticketId}</span>
                                                </div>
                                                <span className="flex justify-center items-center w-6 h-6 text-[10px] font-bold text-white bg-red-600 rounded-full" title={playerName.trim() || t('easterEgg.playerFallback')}>{initial}</span>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col gap-1 items-center">
                                            <p className="text-xs text-paper/70">{t('easterEgg.ticketPrompt')}</p>
                                            <button
                                                onClick={fileTicket}
                                                className="px-3 py-1 text-xs text-paper/80 rounded-md border border-paper/15 hover:border-ember/40 hover:text-white transition-colors"
                                            >
                                                {t('easterEgg.createTicket')}
                                            </button>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="flex flex-col gap-3 items-center px-6">
                                    <p className="text-sm text-paper/80">{text('instructions')}</p>
                                    <input
                                        ref={nameInputRef}
                                        type="text"
                                        value={playerName}
                                        onChange={(e) => setPlayerName(e.target.value)}
                                        onKeyDown={(e) => { if (e.key === 'Enter') startGame() }}
                                        aria-label={t('easterEgg.namePlaceholder')}
                                        placeholder={t('easterEgg.namePlaceholder')}
                                        maxLength={16}
                                        className="px-3 py-1.5 w-40 text-base text-center text-white rounded-md border outline-none bg-paper/[0.06] border-paper/15 focus:border-ember/40"
                                    />
                                </div>
                            )}
                            <button
                                onClick={startGame}
                                className="px-5 py-2 text-xs font-semibold text-ink rounded-lg bg-primary-color hover:brightness-110"
                            >
                                {status === 'over' ? t('easterEgg.playAgain') : t('easterEgg.start')}
                            </button>
                        </div>
                    )}
                </div>

                {game.arrowButtons && (
                    <div className="flex gap-2 justify-center mt-4 sm:hidden">
                        <button
                            aria-label={t('easterEgg.moveLeft')}
                            onPointerDown={() => { keysRef.current.left = true }}
                            onPointerUp={() => { keysRef.current.left = false }}
                            onPointerLeave={() => { keysRef.current.left = false }}
                            className="flex-1 py-3 text-sm text-white rounded-lg border select-none bg-paper/[0.06] border-paper/[0.08]"
                        >◀</button>
                        <button
                            aria-label={t('easterEgg.moveRight')}
                            onPointerDown={() => { keysRef.current.right = true }}
                            onPointerUp={() => { keysRef.current.right = false }}
                            onPointerLeave={() => { keysRef.current.right = false }}
                            className="flex-1 py-3 text-sm text-white rounded-lg border select-none bg-paper/[0.06] border-paper/[0.08]"
                        >▶</button>
                    </div>
                )}

                <p className="mt-3 text-xs text-center text-paper/70">{text('controlsHint')}</p>
            </div>
        </div>
    )
}

// The Konami code opens the soccer game. The terminal opens any of them.
const EasterEgg = () => {
    const [gameId, setGameId] = useState(null)
    const progressRef = useRef(0)

    useEffect(() => {
        console.log('%c\u{26BD} Psst... try the Konami Code.', 'color:#f27a33;font-weight:bold;font-size:12px;')
    }, [])

    useEffect(() => {
        const open = (e) => setGameId(e.detail)
        window.addEventListener(OPEN_GAME, open)
        return () => window.removeEventListener(OPEN_GAME, open)
    }, [])

    useEffect(() => {
        if (gameId) return
        const handleKeyDown = (e) => {
            const expected = KONAMI_SEQUENCE[progressRef.current]
            const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
            if (key === expected) {
                progressRef.current += 1
                if (progressRef.current === KONAMI_SEQUENCE.length) {
                    progressRef.current = 0
                    setGameId('soccer')
                }
            } else {
                progressRef.current = key === KONAMI_SEQUENCE[0] ? 1 : 0
            }
        }
        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [gameId])

    if (!gameId) return null
    return <GameDialog game={GAMES[gameId]} onClose={() => setGameId(null)} />
}

export default EasterEgg
