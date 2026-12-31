import { WIDTH, HEIGHT, circle, clamp, drawBug, roundRect } from './shared'

// Catch the beers in the mug. A bug in the beer, or three on the floor, ends it.
// Speeds are in pixels per second, so it plays the same on every screen.
const MUG = { width: 46, body: 36, height: 50, speed: 380, y: HEIGHT - 62 }
const BOTTLE = { width: 16, height: 40 }
const BUG_SIZE = 28
const MAX_SPILLS = 3
const BEERS_PER_MUG = 5

const clampMug = (x) => clamp(x, 0, WIDTH - MUG.width)

const spawn = (state, interval) => {
  if (state.score > 1 && Math.random() < 0.35) {
    state.items.push({ type: 'bug', x: Math.random() * (WIDTH - BUG_SIZE), y: -BUG_SIZE, width: BUG_SIZE, height: BUG_SIZE })
    return
  }
  // Close enough to the last beer that both can be caught
  const reach = MUG.speed * interval * 0.7
  state.lastBeerX = clamp(state.lastBeerX + (Math.random() * 2 - 1) * reach, 12, WIDTH - BOTTLE.width - 12)
  state.items.push({ type: 'beer', x: state.lastBeerX, y: -BOTTLE.height, ...BOTTLE })
}

const drawBottle = (ctx, x, y, alpha = 1) => {
  ctx.globalAlpha = alpha
  ctx.fillStyle = '#fce4b4'
  ctx.fillRect(x + 5, y, 6, 4)
  ctx.fillStyle = '#b4531c'
  ctx.fillRect(x + 5, y + 4, 6, 12)
  roundRect(ctx, x, y + 13, BOTTLE.width, BOTTLE.height - 13, 4)
  ctx.fill()
  ctx.fillStyle = '#fce4b4'
  ctx.fillRect(x, y + 21, BOTTLE.width, 10)
  ctx.fillStyle = '#f27a33'
  ctx.fillRect(x + 3, y + 25, BOTTLE.width - 6, 2)
  ctx.globalAlpha = 1
}

const drawMug = (ctx, x, level, initial) => {
  const { body, height, y } = MUG

  ctx.strokeStyle = '#f5ece2'
  ctx.lineWidth = 4
  roundRect(ctx, x + body - 2, y + 14, 11, 22, 6)
  ctx.stroke()

  ctx.fillStyle = '#3a3130'
  roundRect(ctx, x, y, body, height, 5)
  ctx.fill()

  // Fills up as beers are caught, with foam on top
  const beer = (height - 8) * level
  if (beer > 0) {
    ctx.fillStyle = '#f2a033'
    roundRect(ctx, x + 2, y + height - 2 - beer, body - 4, beer, 3)
    ctx.fill()
    ctx.fillStyle = '#fff6e0'
    roundRect(ctx, x + 2, y + height - 5 - beer, body - 4, 7, 3)
    ctx.fill()
  }

  ctx.lineWidth = 2
  roundRect(ctx, x, y, body, height, 5)
  ctx.stroke()

  ctx.fillStyle = '#fce4b4'
  circle(ctx, x + body / 2, y + height / 2 + 5, 10)
  ctx.fill()
  ctx.fillStyle = '#1a1110'
  ctx.font = 'bold 13px sans-serif'
  ctx.textAlign = 'center'
  ctx.fillText(initial, x + body / 2, y + height / 2 + 9.5)
}

const beer = {
  id: 'beer',
  emoji: '🍺',
  arrowButtons: true,

  create: () => ({
    mugX: WIDTH / 2 - MUG.width / 2,
    items: [],
    lastBeerX: WIDTH / 2,
    untilNext: 0,
    score: 0,
    spills: 0,
  }),

  point: (state, x) => { state.mugX = clampMug(x - MUG.body / 2) },

  // Returns why the game ended, if it did
  step: (state, dt, keys) => {
    if (keys.left) state.mugX -= MUG.speed * dt
    if (keys.right) state.mugX += MUG.speed * dt
    state.mugX = clampMug(state.mugX)

    const interval = Math.max(0.55, 1 - state.score * 0.012)
    state.untilNext -= dt
    if (state.untilNext <= 0) {
      state.untilNext = interval
      spawn(state, interval)
    }

    const speed = Math.min(330, 150 + state.score * 5)
    let bugInBeer = false
    state.items = state.items.filter((item) => {
      item.y += speed * dt
      const center = item.x + item.width / 2
      const overMug = center > state.mugX && center < state.mugX + MUG.body
      if (overMug && item.y + item.height > MUG.y + 6 && item.y < MUG.y + MUG.height / 2) {
        if (item.type === 'bug') { bugInBeer = true; return true }
        state.score += 1
        return false
      }
      if (item.y < HEIGHT) return true
      if (item.type === 'beer') state.spills += 1
      return false
    })

    if (bugInBeer) return 'bug'
    return state.spills >= MAX_SPILLS ? 'spilled' : null
  },

  draw: (ctx, state, { initial, labels }) => {
    ctx.fillStyle = '#181314'
    ctx.fillRect(0, 0, WIDTH, HEIGHT)
    ctx.fillStyle = 'rgba(245,236,226,0.06)'
    for (let x = 10; x < WIDTH; x += 20) {
      for (let y = 10; y < HEIGHT; y += 20) ctx.fillRect(x, y, 1.5, 1.5)
    }

    state.items.forEach((item) => {
      if (item.type === 'bug') drawBug(ctx, item.x, item.y, item.width)
      else drawBottle(ctx, item.x, item.y)
    })
    const level = state.score ? ((state.score - 1) % BEERS_PER_MUG + 1) / BEERS_PER_MUG : 0
    drawMug(ctx, state.mugX, level, initial)

    ctx.textAlign = 'left'
    ctx.fillStyle = '#f5ece2'
    ctx.font = '12px monospace'
    ctx.fillText(`${labels.score} ${state.score}`, 12, 24)
    for (let i = 0; i < MAX_SPILLS; i++) {
      drawBottle(ctx, WIDTH - 28 - i * 22, 10, i < MAX_SPILLS - state.spills ? 1 : 0.2)
    }
  },
}

export default beer
