export interface Wilaya {
  /** Two digits, "01" to "69". */
  code: string
  name_ar: string
  name_fr: string
  name_en: string
  /** Code of the wilaya it was created from; null for 01 to 48. */
  parent: string | null
  /** The list it first appeared in: 48, 58 or 69. */
  generation: 48 | 58 | 69
  /** Coordinates of the seat, WGS 84. */
  lat: number
  lon: number
  aliases: string[]
}
export declare const wilayas: Wilaya[]
export declare function normalize(text: string): string
export declare function toCode(value: string | number): string | null
export declare function getWilaya(query: string | number | null | undefined): Wilaya | null
export declare function legacyCode(query: string | number, max?: 58 | 48): string | null
export declare function childrenOf(query: string | number): Wilaya[]
export default wilayas
