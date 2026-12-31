// Lets the terminal open the hidden games, which live at the root of the app
export const OPEN_GAME = 'mixel:open-game'

export const openGame = (id) => window.dispatchEvent(new CustomEvent(OPEN_GAME, { detail: id }))
