import wilayas from './data/wilayas.json' with { type: 'json' }

const byCode = new Map(wilayas.map(w => [w.code, w]))

/** Folds spelling differences: Arabic hamza, ta marbuta, diacritics; French accents, case, punctuation. */
export function normalize(text) {
  return String(text)
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .toLowerCase()
    .replace(/[’'`\-.\s]+/g, '')
    .replace(/^(ولايه|wilayade|wilayad|wilaya)/, '')
}

const byName = new Map()
for (const w of wilayas) {
  for (const name of [w.name_ar, w.name_fr, w.name_en, ...w.aliases]) byName.set(normalize(name), w)
}

/** Turns 5, "5" or "05" into "05"; returns null for anything outside 1-69. */
export function toCode(value) {
  const s = String(value).trim()
  if (!/^\d{1,2}$/.test(s)) return null
  const code = s.padStart(2, '0')
  return byCode.has(code) ? code : null
}

/** Finds a wilaya by code (number or string) or by name in Arabic, French or English. */
export function getWilaya(query) {
  if (query === null || query === undefined) return null
  const code = toCode(query)
  return code ? byCode.get(code) : byName.get(normalize(query)) ?? null
}

/** The code to send to a system that only knows the older list of 58 or 48 wilayas. */
export function legacyCode(query, max = 58) {
  if (max !== 58 && max !== 48) throw new RangeError('max must be 58 or 48')
  let w = getWilaya(query)
  while (w && Number(w.code) > max) w = byCode.get(w.parent)
  return w ? w.code : null
}

/** The wilayas created out of the given one. */
export function childrenOf(query) {
  const w = getWilaya(query)
  return w ? wilayas.filter(x => x.parent === w.code) : []
}

export { wilayas }
export default wilayas
