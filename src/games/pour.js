import { WIDTH, HEIGHT, circle, clamp, drawBug, roundRect } from './shared'

// Hold to pour, let go before the line: the foam keeps rising for a moment.
// Levels go from 0 (empty) to 1 (the rim). Three mistakes end it.
const GLASS = { x: WIDTH / 2, bottom: 414, height: 180 }
const RIM = GLASS.bottom - GLASS.height
const MOUTH = { x: WIDTH / 2, y: 116 }
const BUG = { size: 30, y: 172, speed: 110, from: 5 }
const SETTLE_TIME = 0.7
const MAX_MISTAKES = 3
const PERFECTS_PER_CHEER = 5

const GLASSES = [
  { top: 104, base: 104, beer: '#f2a033', handle: true },
  { top: 106, base: 76, beer: '#cf6f1c' },
  { top: 98, base: 86, beer: '#b8432a', chili: true },
]

const pourRate = (state) => Math.min(1.1, 0.42 + state.served * 0.04)
const tolerance = (state) => Math.max(0.035, 0.08 - state.served * 0.003)
const topOf = (state) => state.beer + state.foam

const nextGlass = (state) => Object.assign(state, {
  phase: 'ready',
  time: 0,
  beer: 0,
  foam: 0,
  foamAtRelease: 0,
  line: 0.62 + Math.random() * 0.28,
  glass: GLASSES[state.served % GLASSES.length],
  result: null,
  cheer: false,
})

const finish = (state, result) => {
  state.phase = 'result'
  state.time = 0
  state.result = result
  if (result === 'perfect' || result === 'good') {
    state.served += 1
    state.score += result === 'perfect' ? 2 : 1
    if (result === 'perfect') {
      state.perfects += 1
      state.cheer = state.perfects % PERFECTS_PER_CHEER === 0
    }
  } else {
    state.mistakes += 1
  }
}

const glassPath = (ctx, { top, base }) => {
  ctx.beginPath()
  ctx.moveTo(GLASS.x - top / 2, RIM)
  ctx.lineTo(GLASS.x - base / 2, GLASS.bottom)
  ctx.lineTo(GLASS.x + base / 2, GLASS.bottom)
  ctx.lineTo(GLASS.x + top / 2, RIM)
}

const levelY = (level) => GLASS.bottom - level * GLASS.height

const drawBar = (ctx) => {
  ctx.fillStyle = '#181314'
  ctx.fillRect(0, 0, WIDTH, HEIGHT)
  ctx.fillStyle = 'rgba(242,122,51,0.07)'
  circle(ctx, GLASS.x, 300, 150)
  ctx.fill()
  ctx.fillStyle = '#4a2a1a'
  ctx.fillRect(0, GLASS.bottom + 3, WIDTH, HEIGHT)
  ctx.fillStyle = '#7a4527'
  ctx.fillRect(0, GLASS.bottom + 3, WIDTH, 5)
}

const drawGlass = (ctx, state) => {
  const { glass } = state
  const top = topOf(state)

  if (glass.handle) {
    ctx.strokeStyle = '#f5ece2'
    ctx.lineWidth = 9
    roundRect(ctx, GLASS.x + glass.top / 2 - 4, RIM + 38, 36, 88, 16)
    ctx.stroke()
  }

  ctx.fillStyle = '#2b2324'
  glassPath(ctx, glass)
  ctx.fill()

  ctx.save()
  glassPath(ctx, glass)
  ctx.clip()
  ctx.fillStyle = glass.beer
  ctx.fillRect(0, levelY(state.beer), WIDTH, HEIGHT)
  ctx.fillStyle = 'rgba(255,255,255,0.35)'
  for (let i = 0; i < 9; i++) {
    const rise = (state.clock * (18 + i * 5) + i * 47) % GLASS.height
    if (rise > state.beer * GLASS.height - 6) continue
    circle(ctx, GLASS.x - 32 + ((i * 29) % 66), GLASS.bottom - rise, 1.6)
    ctx.fill()
  }
  ctx.fillStyle = '#fff6e0'
  ctx.fillRect(0, levelY(top), WIDTH, state.foam * GLASS.height)
  ctx.restore()

  ctx.strokeStyle = '#f5ece2'
  ctx.lineWidth = 3
  ctx.lineJoin = 'round'
  glassPath(ctx, glass)
  ctx.stroke()

  if (glass.chili) {
    for (let i = 0; i <= 16; i++) {
      ctx.fillStyle = i % 3 ? '#d8492b' : '#f5ece2'
      circle(ctx, GLASS.x - glass.top / 2 + (i * glass.top) / 16, RIM + (i % 2) * 3, 3)
      ctx.fill()
    }
  }

  // Foam over the rim and down the sides
  if (top > 1) {
    ctx.fillStyle = '#fff6e0'
    for (let i = 0; i < 6; i++) {
      circle(ctx, GLASS.x - glass.top / 2 + 4 + (i * (glass.top - 8)) / 5, RIM - 3, 12)
      ctx.fill()
    }
    const drip = state.phase === 'result' ? Math.min(1, state.time * 2.5) : 0.2
    roundRect(ctx, GLASS.x - glass.top / 2 - 9, RIM - 4, 12, 24 + 90 * drip, 6)
    ctx.fill()
    roundRect(ctx, GLASS.x + glass.top / 2 - 3, RIM - 4, 12, 24 + 55 * drip, 6)
    ctx.fill()
  }
}

const drawLine = (ctx, state) => {
  const { line, glass } = state
  const margin = tolerance(state) * GLASS.height
  const y = levelY(line)
  const half = glass.top / 2 + 12
  ctx.fillStyle = 'rgba(61,169,255,0.28)'
  ctx.fillRect(GLASS.x - half, y - margin, half * 2, margin * 2)
  ctx.strokeStyle = '#3da9ff'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(GLASS.x - half, y)
  ctx.lineTo(GLASS.x + half, y)
  ctx.stroke()
}

// A caguama, pinned at its mouth so the stream always starts in the same place
const drawBottle = (ctx, tilt, initial) => {
  ctx.save()
  ctx.translate(MOUTH.x, MOUTH.y)
  ctx.rotate(0.16 - tilt * 0.62)
  ctx.fillStyle = '#8a4a1c'
  ctx.beginPath()
  ctx.moveTo(4, -8)
  ctx.lineTo(44, -9)
  ctx.quadraticCurveTo(60, -25, 74, -25)
  ctx.lineTo(148, -25)
  ctx.quadraticCurveTo(156, -25, 156, -17)
  ctx.lineTo(156, 17)
  ctx.quadraticCurveTo(156, 25, 148, 25)
  ctx.lineTo(74, 25)
  ctx.quadraticCurveTo(60, 25, 44, 9)
  ctx.lineTo(4, 8)
  ctx.closePath()
  ctx.fill()
  ctx.fillStyle = '#b4672c'
  ctx.fillRect(0, -9, 7, 18)
  ctx.fillStyle = '#fce4b4'
  ctx.fillRect(82, -25, 50, 50)
  ctx.fillStyle = '#f27a33'
  ctx.fillRect(82, -25, 50, 5)
  ctx.fillRect(82, 20, 50, 5)
  ctx.fillStyle = '#1a1110'
  ctx.font = '900 26px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(initial, 107, 9)
  ctx.restore()
}

const pour = {
  id: 'pour',
  emoji: '🍻',

  create: () => nextGlass({
    score: 0, served: 0, perfects: 0, mistakes: 0, clock: 0, tilt: 0, bugX: -60, bugTo: 1,
  }),

  press: (state) => {
    if (state.phase !== 'ready') return
    state.phase = 'pour'
    state.time = 0
  },

  release: (state) => {
    if (state.phase !== 'pour') return
    // A quick accidental tap doesn't count as a pour
    if (state.beer < 0.08) { state.phase = 'ready'; return }
    state.phase = 'settle'
    state.time = 0
    state.foamAtRelease = state.foam
  },

  // Returns why the game ended, if it did
  step: (state, dt) => {
    state.time += dt
    state.clock += dt
    state.tilt = clamp(state.tilt + (state.phase === 'pour' ? 7 : -5) * dt, 0, 1)

    if (state.served >= BUG.from) {
      state.bugX += state.bugTo * BUG.speed * dt
      if (state.bugX > WIDTH + 60) state.bugTo = -1
      if (state.bugX < -60) state.bugTo = 1
    }

    if (state.phase === 'pour') {
      state.beer += pourRate(state) * dt
      state.foam = Math.min(0.08, state.beer * 0.3)
      if (Math.abs(state.bugX - MOUTH.x) < 16) { finish(state, 'bug'); return null }
      if (topOf(state) > 1.04) pour.release(state)
      return null
    }

    if (state.phase === 'settle') {
      // Faster pours make more foam
      const swell = 0.05 + pourRate(state) * 0.1
      const progress = Math.min(1, state.time / SETTLE_TIME)
      state.foam = state.foamAtRelease + swell * (1 - (1 - progress) ** 2)
      if (progress < 1) return null
      const off = topOf(state) - state.line
      const margin = tolerance(state)
      if (off > margin) finish(state, 'over')
      else if (off < -margin) finish(state, 'under')
      else finish(state, Math.abs(off) < margin * 0.4 ? 'perfect' : 'good')
      return null
    }

    if (state.phase === 'result' && state.time > (state.cheer ? 2 : 1.1)) {
      const { result } = state
      if (state.mistakes < MAX_MISTAKES) nextGlass(state)
      else {
        state.result = null
        return result
      }
    }
    return null
  },

  draw: (ctx, state, { initial, labels }) => {
    drawBar(ctx)

    if (state.phase === 'pour') {
      const surface = Math.min(GLASS.bottom, levelY(topOf(state)) + 2)
      ctx.fillStyle = state.glass.beer
      ctx.fillRect(MOUTH.x - 4, MOUTH.y, 8, surface - MOUTH.y)
    }
    drawGlass(ctx, state)
    // The stream passes in front of the back of the glass
    if (state.phase === 'pour' && topOf(state) < 1) {
      ctx.fillStyle = state.glass.beer
      ctx.fillRect(MOUTH.x - 4, RIM - 2, 8, levelY(topOf(state)) - RIM + 4)
    }
    drawLine(ctx, state)
    drawBottle(ctx, state.tilt, initial)

    if (state.result === 'bug') drawBug(ctx, GLASS.x - BUG.size / 2, levelY(topOf(state)) - BUG.size * 0.7, BUG.size)
    else if (state.served >= BUG.from) drawBug(ctx, state.bugX - BUG.size / 2, BUG.y + Math.sin(state.clock * 6) * 5, BUG.size)

    if (state.result) {
      const won = state.result === 'perfect' || state.result === 'good'
      ctx.textAlign = 'center'
      ctx.lineJoin = 'round'
      ctx.strokeStyle = '#181314'
      ctx.lineWidth = 8
      ctx.fillStyle = won ? '#fce4b4' : '#f27a33'
      ctx.font = 'bold 34px sans-serif'
      ctx.strokeText(labels[state.result], WIDTH / 2, 190)
      ctx.fillText(labels[state.result], WIDTH / 2, 190)
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 18px sans-serif'
      const note = state.cheer ? '¡Pistaches en salsa verde!' : labels.notes[state.result]
      ctx.strokeText(note, WIDTH / 2, 216)
      ctx.fillText(note, WIDTH / 2, 216)
    }

    ctx.textAlign = 'left'
    ctx.fillStyle = '#f5ece2'
    ctx.font = '12px monospace'
    ctx.fillText(`${labels.score} ${state.score}`, 12, 24)
    for (let i = 0; i < MAX_MISTAKES; i++) {
      ctx.globalAlpha = i < MAX_MISTAKES - state.mistakes ? 1 : 0.2
      ctx.fillStyle = '#f2a033'
      ctx.fillRect(13 + i * 22, 40, 13, 14)
      ctx.fillStyle = '#fff6e0'
      ctx.fillRect(12 + i * 22, 35, 15, 6)
    }
    ctx.globalAlpha = 1
  },
}

export default pour
