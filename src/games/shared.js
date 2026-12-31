export const WIDTH = 340
export const HEIGHT = 460

export const clamp = (value, min, max) => Math.max(min, Math.min(max, value))

export const roundRect = (ctx, x, y, width, height, radius) => {
  ctx.beginPath()
  ctx.roundRect(x, y, width, height, radius)
}

export const circle = (ctx, x, y, radius) => {
  ctx.beginPath()
  ctx.arc(x, y, radius, 0, Math.PI * 2)
}

export const drawBug = (ctx, x, y, size) => {
  const cx = x + size / 2
  const cy = y + size / 2

  ctx.fillStyle = '#f5ece2'
  ctx.strokeStyle = '#f5ece2'
  ctx.lineWidth = 1.5

  ctx.beginPath()
  ctx.ellipse(cx, cy, size * 0.26, size * 0.36, 0, 0, Math.PI * 2)
  ctx.fill()

  circle(ctx, cx, cy - size * 0.34, size * 0.16)
  ctx.fill()

  ctx.beginPath()
  for (let i = -1; i <= 1; i++) {
    const legY = cy + i * size * 0.18
    ctx.moveTo(cx - size * 0.2, legY)
    ctx.lineTo(cx - size * 0.42, legY + size * 0.1)
    ctx.moveTo(cx + size * 0.2, legY)
    ctx.lineTo(cx + size * 0.42, legY + size * 0.1)
  }
  ctx.moveTo(cx - size * 0.06, cy - size * 0.46)
  ctx.lineTo(cx - size * 0.16, cy - size * 0.6)
  ctx.moveTo(cx + size * 0.06, cy - size * 0.46)
  ctx.lineTo(cx + size * 0.16, cy - size * 0.6)
  ctx.stroke()
}
