/** Reads Hebrew text aloud with the browser's built-in voices (Web Speech API). */

export const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window

function hebrewVoice(): SpeechSynthesisVoice | undefined {
  if (!speechSupported) return undefined
  return speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().replace('_', '-').startsWith('he'))
}

/** True once the browser has a Hebrew voice. Voices load async, so ask again later if false. */
export function hasHebrewVoice() {
  return !!hebrewVoice()
}

export function onVoicesChanged(cb: () => void) {
  if (!speechSupported) return () => {}
  speechSynthesis.addEventListener('voiceschanged', cb)
  return () => speechSynthesis.removeEventListener('voiceschanged', cb)
}

export function speak(text: string) {
  if (!speechSupported) return
  speechSynthesis.cancel()
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'he-IL'
  const v = hebrewVoice()
  if (v) u.voice = v
  u.rate = 0.9
  speechSynthesis.speak(u)
}

export function stopSpeaking() {
  if (speechSupported) speechSynthesis.cancel()
}
