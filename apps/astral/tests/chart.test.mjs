import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import vm from 'node:vm'

const context = vm.createContext({})
const run = source => vm.runInContext(source, context)
for (const file of ['astro.js', 'base.js', 'content.js', 'features.js', 'forms.js']) {
  run(readFileSync(join(process.env.ASTRAL_PUBLIC_DIR || 'public', file), 'utf8'))
}

test('Gijón, 12/03/1992 at 12:30 in Europe/Madrid', () => {
  const [, lat, lon, zone] = run("cityData.find(c => c[0] === 'Gijón, España')")
  assert.equal(zone, 'Europe/Madrid')
  const { date } = context.localToUTC('1992-03-12', '12:30', zone)
  assert.equal(date.toISOString(), '1992-03-12T11:30:00.000Z')
  const charts = context.chartOptions(date, lat, lon, false)
  const signs = run('signNames')
  assert.deepEqual(Object.fromEntries(charts.map(c => [c.system, c.points[0].house])),
    { placidus: 10, equal: 9, whole: 9, porphyry: 10 })
  for (const { points, asc } of charts) {
    assert.equal(signs[points[0].sign][0], 'Piscis')
    assert.equal(signs[points[1].sign][0], 'Géminis')
    assert.equal(signs[Math.floor(asc / 30)][0], 'Cáncer')
  }
  const [unknown] = context.chartOptions(date, lat, lon, true)
  assert.equal(unknown.asc, null)
  assert.ok(unknown.points.every(p => p.house === null))
})

test('localized dates and clock changes', () => {
  assert.equal(context.parseDateText('12/03/1992', 'es'), '1992-03-12')
  assert.equal(context.parseDateText('03/12/1992', 'en'), '1992-03-12')
  assert.throws(() => context.localToUTC('2024-03-31', '02:30', 'Europe/Madrid'), /time/)
  assert.ok(context.localToUTC('2024-10-27', '02:30', 'Europe/Madrid').ambiguous)
})

test('four open tools and two previews', () => {
  assert.deepEqual({ ...run('featureAccess') }, {
    natal: 'public', horoscopes: 'public', match: 'public', numbers: 'public',
    account: 'preview', moment: 'preview'
  })
})
