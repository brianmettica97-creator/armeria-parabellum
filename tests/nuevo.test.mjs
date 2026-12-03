// "NUEVO" se vence solo a los NEW_BADGE_DAYS días de la fecha de ingreso.
// Correr con:  node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { ingresoVigente, NEW_BADGE_DAYS } from '../config.js';

const hoy = new Date('2026-12-02T15:00:00-03:00');

test('se muestra como nuevo dentro del plazo', () => {
  assert.equal(NEW_BADGE_DAYS, 15);
  assert.equal(ingresoVigente('2026-12-02', hoy), true);
  assert.equal(ingresoVigente('2026-11-18', hoy), true);   // día 14
});

test('se vence solo pasado el plazo', () => {
  assert.equal(ingresoVigente('2026-11-17', hoy), false);  // día 15
  assert.equal(ingresoVigente('2026-10-29', hoy), false);
});

test('usa la fecha de Argentina, no la del servidor', () => {
  // 01:00 UTC del 3/12 todavía es 2/12 en Argentina.
  assert.equal(ingresoVigente('2026-11-18', new Date('2026-12-03T01:00:00Z')), true);
});

test('sin fecha o con fecha inválida/futura no es nuevo', () => {
  for (const fecha of [null, undefined, '', '02/12/2026', '2026-12-10']) assert.equal(ingresoVigente(fecha, hoy), false, String(fecha));
});
