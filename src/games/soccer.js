import { WIDTH, HEIGHT, circle, clamp, drawBug } from './shared'
import { drawCrest, drawShirt, pickTeam } from './teams'

// Penalty shootout against a goalkeeper that is, of course, a bug. Three misses end it.
// Each game puts you in the shirt of one of the teams, picked at random.
// Speeds are in pixels per second, so it plays the same on every screen.
const GOAL = { left: 50, right: 290, top: 66, line: 158 }
const KEEPER_SIZE = 52
const KEEPER_REACH = 28
const SPOT = { x: WIDTH / 2, y: 324 }
const BALL_RADIUS = 13
const AIM_SPEED = 300
const FLIGHT = 0.55
const RESULT_TIME = { goal: 1.5, saved: 0.8, wide: 0.8 }
const MAX_MISSES = 3

const keeperSide = () => (Math.random() < 0.5
  ? GOAL.left + 22 + Math.random() * 60
  : GOAL.right - 22 - Math.random() * 60)

const moveTowards = (from, to, distance) => from + clamp(to - from, -distance, distance)

const drawPitch = (ctx) => {
  for (let i = 0; i * 46 < HEIGHT; i++) {
    ctx.fillStyle = i % 2 ? '#1d4028' : '#214a2e'
    ctx.fillRect(0, i * 46, WIDTH, 46)
  }
  ctx.fillStyle = '#181314'
  ctx.fillRect(0, 0, WIDTH, GOAL.line - 8)

  ctx.strokeStyle = 'rgba(245,236,226,0.35)'
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(0, GOAL.line)
  ctx.lineTo(WIDTH, GOAL.line)
  ctx.moveTo(18, GOAL.line)
  ctx.lineTo(18, 284)
  ctx.lineTo(WIDTH - 18, 284)
  ctx.lineTo(WIDTH - 18, GOAL.line)
  ctx.stroke()
  ctx.fillStyle = 'rgba(245,236,226,0.5)'
  circle(ctx, SPOT.x, SPOT.y + BALL_RADIUS, 3)
  ctx.fill()
}

const drawGoal = (ctx) => {
  const { left, right, top, line } = GOAL
  ctx.strokeStyle = 'rgba(245,236,226,0.16)'
  ctx.lineWidth = 1
  ctx.beginPath()
  for (let x = left + 12; x < right; x += 12) { ctx.moveTo(x, top); ctx.lineTo(x, line) }
  for (let y = top + 12; y < line; y += 12) { ctx.moveTo(left, y); ctx.lineTo(right, y) }
  ctx.stroke()

  ctx.strokeStyle = '#f5ece2'
  ctx.lineWidth = 5
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(left, line)
  ctx.lineTo(left, top)
  ctx.lineTo(right, top)
  ctx.lineTo(right, line)
  ctx.stroke()
}

const drawKeeper = (ctx, x) => {
  const y = GOAL.line - KEEPER_SIZE + 4
  drawBug(ctx, x - KEEPER_SIZE / 2, y, KEEPER_SIZE)
  // Gloves
  ctx.fillStyle = '#f27a33'
  circle(ctx, x - KEEPER_SIZE * 0.44, y + KEEPER_SIZE * 0.4, 6)
  ctx.fill()
  circle(ctx, x + KEEPER_SIZE * 0.44, y + KEEPER_SIZE * 0.4, 6)
  ctx.fill()
}

const drawBall = (ctx, x, y, radius, turn) => {
  ctx.fillStyle = '#ffffff'
  circle(ctx, x, y, radius)
  ctx.fill()
  ctx.save()
  ctx.clip()
  ctx.fillStyle = '#1a1110'
  circle(ctx, x, y, radius * 0.34)
  ctx.fill()
  for (let i = 0; i < 5; i++) {
    const angle = turn + (i * Math.PI * 2) / 5
    circle(ctx, x + Math.cos(angle) * radius * 0.95, y + Math.sin(angle) * radius * 0.95, radius * 0.3)
    ctx.fill()
  }
  ctx.restore()
}

const soccer = {
  id: 'soccer',
  emoji: '⚽',

  create: () => ({
    team: pickTeam(),
    phase: 'aim',
    time: 0,
    aimX: WIDTH / 2,
    keeperX: WIDTH / 2,
    keeperTo: keeperSide(),
    result: null,
    score: 0,
    misses: 0,
  }),

  point: (state, x) => { if (state.phase === 'aim') state.aimX = clamp(x, 20, WIDTH - 20) },

  press: (state) => {
    if (state.phase !== 'aim') return
    state.phase = 'flight'
    state.time = 0
  },

  // Returns why the game ended, if it did
  step: (state, dt, keys) => {
    state.time += dt

    if (state.phase === 'aim') {
      if (keys.left) state.aimX -= AIM_SPEED * dt
      if (keys.right) state.aimX += AIM_SPEED * dt
      state.aimX = clamp(state.aimX, 20, WIDTH - 20)
      state.keeperX = moveTowards(state.keeperX, state.keeperTo, Math.min(270, 100 + state.score * 10) * dt)
      if (state.keeperX === state.keeperTo) state.keeperTo = keeperSide()
      return null
    }

    if (state.phase === 'flight') {
      // Capped so that the far corner always stays open
      const dive = Math.min(260, 80 + state.score * 12)
      state.keeperX = moveTowards(state.keeperX, clamp(state.aimX, GOAL.left + 22, GOAL.right - 22), dive * dt)
      if (state.time < FLIGHT) return null
      const onTarget = state.aimX > GOAL.left + 8 && state.aimX < GOAL.right - 8
      if (!onTarget) state.result = 'wide'
      else state.result = Math.abs(state.aimX - state.keeperX) < KEEPER_REACH ? 'saved' : 'goal'
      if (state.result === 'goal') state.score += 1
      else state.misses += 1
      state.phase = 'result'
      state.time = 0
      return null
    }

    if (state.time < RESULT_TIME[state.result]) return null
    const { result } = state
    state.result = null
    if (state.misses >= MAX_MISSES) return result
    state.phase = 'aim'
    return null
  },

  draw: (ctx, state, { initial, labels }) => {
    drawPitch(ctx)
    drawGoal(ctx)

    const target = { x: state.aimX, y: GOAL.line - 26 }
    if (state.phase === 'aim') {
      ctx.strokeStyle = '#f27a33'
      ctx.lineWidth = 2
      ctx.setLineDash([6, 8])
      ctx.beginPath()
      ctx.moveTo(SPOT.x, SPOT.y - 20)
      ctx.lineTo(target.x, target.y + 14)
      ctx.stroke()
      ctx.setLineDash([])
    }
    drawKeeper(ctx, state.keeperX)
    if (state.phase === 'aim') {
      circle(ctx, target.x, target.y, 11)
      ctx.stroke()
      circle(ctx, target.x, target.y, 2)
      ctx.stroke()
    }

    ctx.textAlign = 'center'
    drawShirt(ctx, state.team, SPOT.x, SPOT.y + 34, initial)

    const travelled = state.phase === 'aim' ? 0 : state.phase === 'flight' ? state.time / FLIGHT : 1
    drawBall(
      ctx,
      SPOT.x + (target.x - SPOT.x) * travelled,
      SPOT.y + (target.y - SPOT.y) * travelled,
      BALL_RADIUS - 4 * travelled,
      travelled * 9,
    )

    if (state.result) {
      ctx.fillStyle = state.result === 'goal' ? '#fce4b4' : '#f27a33'
      ctx.font = 'bold 38px sans-serif'
      ctx.fillText(labels[state.result], WIDTH / 2, 228)
      if (state.result === 'goal') {
        ctx.fillStyle = '#ffffff'
        ctx.font = 'bold 22px sans-serif'
        ctx.fillText(state.team.cheer, WIDTH / 2, 262)
      }
    }

    drawCrest(ctx, state.team, WIDTH / 2, 8, 48)
    ctx.textAlign = 'left'
    ctx.fillStyle = '#f5ece2'
    ctx.font = '12px monospace'
    ctx.fillText(`${labels.score} ${state.score}`, 12, 24)
    for (let i = 0; i < MAX_MISSES; i++) {
      ctx.globalAlpha = i < MAX_MISSES - state.misses ? 1 : 0.2
      drawBall(ctx, WIDTH - 20 - i * 22, 20, 8, 0)
    }
    ctx.globalAlpha = 1
  },
}

export default soccer
