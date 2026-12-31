import chivasCrest from '../assets/crests/chivas.webp'
import madridCrest from '../assets/crests/real-madrid.webp'

const RED = '#cd1031'
const NAVY = '#00264f'
const BLACK = '#111111'

// Shirt outline, centered on x = 0 with the collar at y = 0
const SHIRT = new Path2D('M-13 0 L-27 5 L-45 25 L-34 36 L-26 29 L-26 82 L26 82 L26 29 L34 36 L45 25 L27 5 L13 0 L0 12 Z')
const COLLAR = new Path2D('M-13 0 L0 12 L13 0')
const SEAMS = new Path2D('M-27 5 L-26 29 M27 5 L26 29')

const loadImage = (src) => {
  const image = new Image()
  image.src = src
  return image
}

export const TEAMS = [
  {
    name: 'Chivas',
    crest: chivasCrest,
    cheer: '¡Pistaches en salsa verde!',
    outline: NAVY,
    letter: NAVY,
    paint: (ctx) => {
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(-45, 0, 90, 82)
      ctx.fillStyle = RED
      for (let x = -48.5; x < 45; x += 15) ctx.fillRect(x, 0, 7.5, 82)
      ctx.strokeStyle = NAVY
      ctx.lineWidth = 1
      ctx.stroke(SEAMS)
      ctx.lineWidth = 9
      ctx.stroke(COLLAR)
    },
  },
  {
    name: 'Real Madrid',
    crest: madridCrest,
    cheer: '¡SIUUU!',
    outline: '#c9c9cf',
    letter: BLACK,
    paint: (ctx) => {
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(-45, 0, 90, 82)
      ctx.strokeStyle = '#d9d9de'
      ctx.lineWidth = 1
      ctx.stroke(SEAMS)
      // Three stripes from the collar down each sleeve
      ctx.strokeStyle = BLACK
      ctx.lineWidth = 1.6
      ctx.beginPath()
      for (const side of [-1, 1]) {
        for (let i = 0; i < 3; i++) {
          ctx.moveTo(side * 15, 2.5 + i * 3.2)
          ctx.lineTo(side * (26.5 - i), 6.5 + i * 3.2)
          ctx.lineTo(side * (44 - i * 2.6), 26 + i * 2.6)
        }
      }
      ctx.stroke()
      ctx.lineWidth = 4
      ctx.stroke(COLLAR)
    },
  },
]

export const pickTeam = () => {
  const team = TEAMS[Math.floor(Math.random() * TEAMS.length)]
  team.image ??= loadImage(team.crest)
  return team
}

export const drawCrest = (ctx, team, x, y, height) => {
  const { image } = team
  if (!image.complete || !image.naturalWidth) return
  const width = (height * image.naturalWidth) / image.naturalHeight
  ctx.drawImage(image, x - width / 2, y, width, height)
}

export const drawShirt = (ctx, team, x, y, initial) => {
  ctx.save()
  ctx.translate(x, y)
  ctx.lineJoin = 'round'

  ctx.save()
  ctx.clip(SHIRT)
  team.paint(ctx)
  ctx.restore()
  ctx.strokeStyle = team.outline
  ctx.lineWidth = 1.5
  ctx.stroke(SHIRT)

  drawCrest(ctx, team, 14, 17, 20)

  ctx.font = '900 32px sans-serif'
  ctx.textAlign = 'center'
  ctx.strokeStyle = '#ffffff'
  ctx.lineWidth = 7
  ctx.strokeText(initial, 0, 70)
  ctx.fillStyle = team.letter
  ctx.fillText(initial, 0, 70)
  ctx.restore()
}
