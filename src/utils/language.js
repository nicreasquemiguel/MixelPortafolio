const STORAGE_KEY = 'mixel-lang'
const SUPPORTED = ['en', 'es']

// localStorage can throw (private mode, blocked cookies), so fall back to "not saved".
export const getSavedLanguage = () => {
  try {
    const lang = window.localStorage.getItem(STORAGE_KEY)
    return SUPPORTED.includes(lang) ? lang : null
  } catch {
    return null
  }
}

export const saveLanguage = (lang) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang)
  } catch {
    // Nothing to do: the visitor will just be asked again next time.
  }
}
