import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import wilayas, { childrenOf, getWilaya, legacyCode, normalize, toCode } from './index.js'

test('69 wilayas, consecutive codes, no missing field', () => {
  assert.equal(wilayas.length, 69)
  wilayas.forEach((w, i) => {
    assert.equal(w.code, String(i + 1).padStart(2, '0'))
    assert.match(w.name_ar, /^[\u0621-\u064a ]+$/)
    assert.match(w.name_fr, /^[A-ZÉ][\p{L}' ]+$/u)
    assert.ok(w.lat > 18.9 && w.lat < 37.2, `${w.code} latitude`)
    assert.ok(w.lon > -8.7 && w.lon < 12, `${w.code} longitude`)
  })
})

test('names are unique after normalisation', () => {
  for (const key of ['name_ar', 'name_fr']) assert.equal(new Set(wilayas.map(w => normalize(w[key]))).size, 69)
})

test('every wilaya after 48 has an older parent, the first 48 have none', () => {
  for (const w of wilayas) {
    if (Number(w.code) <= 48) assert.equal(w.parent, null)
    else assert.ok(Number(w.parent) <= 48, w.code)
  }
})

test('codes 59 to 69 follow decree 26-206', () => {
  assert.deepEqual(wilayas.slice(58).map(w => w.name_fr), [
    'Aflou', 'Barika', 'El Kantara', 'Bir El Ater', 'El Aricha', 'Ksar Chellala', 'Aïn Ouessara', 'Messaad',
    'Ksar El Boukhari', 'Bou Saâda', 'El Abiodh Sidi Cheikh'])
})

test('lookup accepts codes and spelling variants', () => {
  for (const q of [16, '16', 'Alger', 'ALGIERS', 'الجزائر', 'ولاية الجزائر']) assert.equal(getWilaya(q).code, '16', String(q))
  for (const q of ['bejaia', 'Béjaïa', 'بجايه']) assert.equal(getWilaya(q).code, '06')
  for (const q of ['Bousaada', 'bou-saada', 'بوسعادة']) assert.equal(getWilaya(q).code, '68')
  for (const q of ['M’Sila', 'msila', "Wilaya de M'Sila"]) assert.equal(getWilaya(q).code, '28')
  assert.equal(getWilaya("Wilaya d'Aflou").code, '59')
  for (const q of [0, 70, '', 'Paris', null, undefined]) assert.equal(getWilaya(q), null)
  assert.equal(toCode(5), '05')
  assert.equal(toCode('5a'), null)
})

test('legacy codes for 58 and 48 wilaya systems', () => {
  assert.equal(legacyCode('Aflou'), '03')
  assert.equal(legacyCode(55), '55')
  assert.equal(legacyCode(55, 48), '30')
  assert.equal(legacyCode(16, 48), '16')
  assert.equal(legacyCode(99), null)
  assert.throws(() => legacyCode(1, 60), RangeError)
  assert.deepEqual(childrenOf('Djelfa').map(w => w.code), ['65', '66'])
})

test('the CSV holds the same rows as the JSON', () => {
  const lines = readFileSync(new URL('./data/wilayas.csv', import.meta.url), 'utf8').replace(/^\ufeff/, '').trim().split(/\r?\n/)
  assert.equal(lines.length, 70)
  wilayas.forEach((w, i) => assert.ok(lines[i + 1].startsWith(`${w.code},${w.name_ar},${w.name_fr},`)))
})
