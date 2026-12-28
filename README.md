# Algeria's 69 wilayas

[![test](https://github.com/mustashar-dz/algeria-69-wilayas/actions/workflows/test.yml/badge.svg)](https://github.com/mustashar-dz/algeria-69-wilayas/actions/workflows/test.yml)

The 69 wilayas in Arabic and French, as JSON, CSV and a small JavaScript module with no dependencies.

![A map of Algeria that grows from 48 to 58 to 69 wilayas](preview.webp)

Algeria moved from 58 to 69 wilayas in 2026. Your form may offer all 69 while your courier, your ERP or an old database still knows 58, or even 48. This module bridges the gap: every new wilaya knows which one it came from.

```js
import { getWilaya, legacyCode, childrenOf } from 'algeria-69-wilayas'

getWilaya('بوسعادة').code        // '68'
getWilaya('bejaia').name_ar      // 'بجاية'

legacyCode('Aflou')              // '03'  for a courier with 58 wilayas
legacyCode('Touggourt', 48)      // '30'  for a system with 48

childrenOf('Djelfa')             // Aïn Ouessara (65) and Messaad (66)
```

## Install

```bash
npm install github:mustashar-dz/algeria-69-wilayas
```

Only need the data? Take [`data/wilayas.json`](data/wilayas.json) or [`data/wilayas.csv`](data/wilayas.csv). The CSV opens correctly in Excel, Arabic included.

## Fields

| Field | Meaning |
|---|---|
| `code` | Two digits, `"01"` to `"69"`. Keep it as text so the leading zero survives |
| `name_ar`, `name_fr`, `name_en` | Names |
| `parent` | Code of the wilaya it was created from, `null` for 01 to 48 |
| `generation` | The list it first appeared in: 48, 58 or 69 |
| `lat`, `lon` | Approximate coordinates of the seat |
| `aliases` | Other spellings the lookup accepts (JSON only) |

Lookup ignores accents, case, hyphens and the usual Arabic variants (أ/ا, ة/ه).

## Sources

- Codes 59 to 69 and their names: presidential decree 26-206 of 25 May 2026 (Journal officiel no. 40), which applies law 26-06 of 4 April 2026. We checked them against two press reports of the decree, [Awras](https://www.awras.com/) and [Algérie Eco](https://algerie-eco.com/2026/06/05/algerie-les-noms-et-les-numeros-des-nouvelles-wilayas-fixes/), not against the Journal officiel PDF.
- A different numbering circulated in November 2025, before the decree. If your list has Barika as 63 or Messaad as 69, it uses that draft.
- Coordinates: Wikidata (CC0), rounded.

## Not included

Communes and dairas. For those, see [geoalgeria](https://www.npmjs.com/package/geoalgeria).

Found a mistake? Open an issue with a link to the source.

<div dir="rtl">

## بالعربية

ولايات الجزائر الـ69 بالعربية والفرنسية، بصيغتي JSON وCSV، مع أداة JavaScript صغيرة. إذا كانت شركة التوصيل أو قاعدة بياناتك ما زالت تعمل بـ58 ولاية أو 48، تعطيك الدالة `legacyCode` رمز الولاية الأم المناسب.

</div>

## License

MIT. Made by [Mustashar](https://mustashar.org), Algiers.
