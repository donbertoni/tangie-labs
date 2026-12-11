import test from 'node:test';
import assert from 'node:assert/strict';
import { calculate, defaults } from '../public/calculator.js';

test('cenário da temporada separa comissões e potencial sem somá-los', () => {
  const r = calculate(defaults);
  assert.equal(r.revenue, 630000);
  assert.equal(r.otaRevenue, 378000);
  assert.equal(r.commissions, 56700);
  assert.equal(r.potentialRevenue, 18000);
  assert.equal(r.directSavings, 5670);
  assert.equal(r.capacityLimited, false);
  assert.equal('totalLost' in r, false);
});

test('potencial é limitado à capacidade livre e zera com ocupação completa', () => {
  const capped = calculate({ ...defaults, rooms: 1, days: 10, occupancy: 90 });
  assert.equal(capped.potentialRevenue, 500);
  assert.equal(capped.capacityLimited, true);
  assert.equal(calculate({ ...defaults, occupancy: 100 }).potentialRevenue, 0);
});

test('zero OTAs, taxa ou consultas não cria perdas fictícias', () => {
  assert.equal(calculate({ ...defaults, otaShare: 0 }).commissions, 0);
  assert.equal(calculate({ ...defaults, commission: 0 }).commissions, 0);
  assert.equal(calculate({ ...defaults, unanswered: 0 }).potentialRevenue, 0);
  assert.equal(calculate({ ...defaults, conversion: 0 }).potentialRevenue, 0);
  assert.equal(calculate({ ...defaults, occupancy: 0 }).revenue, 0);
});

test('valores ausentes, impossíveis, infinitos ou fracionários em contagens são rejeitados', () => {
  for (const invalid of [{ rooms: 0 }, { rooms: 1.5 }, { days: 367 }, { dailyRate: -20 }, { occupancy: 101 }, { otaShare: -1 }, { commission: 101 }, { unanswered: -1 }, { conversion: NaN }, { nights: Infinity }, { dailyRate: '' }, { rooms: null }, { days: undefined }]) {
    assert.throws(() => calculate({ ...defaults, ...invalid }), RangeError);
  }
});

test('cenário anual e entradas decimais preservam a aritmética', () => {
  const r = calculate({ ...defaults, days: 365, occupancy: 50, otaShare: 50, dailyRate: 500 });
  assert.equal(r.revenue, 1825000);
  assert.equal(r.commissions, 136875);
  assert.ok(Math.abs(calculate({ ...defaults, commission: '15.5' }).commissions - 58590) < .001);
});

test('duração média aceita frações sem arredondar a oportunidade', () => {
  const r = calculate({ ...defaults, nights: '2.5' });
  assert.equal(r.values.nights, 2.5);
  assert.equal(r.potentialRevenue, 15000);
  assert.equal(r.capacityLimited, false);
  assert.equal(calculate({ ...defaults, nights: 2.5, occupancy: 100 }).potentialRevenue, 0);
});
