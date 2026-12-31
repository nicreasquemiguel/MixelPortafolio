// The PDF library is large, so only load it when someone asks for the CV
export const downloadCV = async (lang) => {
  const { generateCV } = await import('./generateCV')
  generateCV(lang)
}
