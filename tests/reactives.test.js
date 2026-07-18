import test from 'node:test';
import assert from 'node:assert/strict';
import { reactives } from '../data/reactives.js';

test('conserva la distribución mexicana de 145 reactivos', () => {
  assert.equal(reactives.filter((item) => item.component === 'structural').length, 13);
  assert.equal(reactives.filter((item) => item.component === 'nonStructural').length, 77);
  assert.equal(reactives.filter((item) => item.component === 'functional').length, 55);
});

test('limita No aplica al bloque de equipo médico, laboratorio y suministros', () => {
  const allowed = reactives.filter((item) => item.notApplicableAllowed);
  assert.equal(allowed.length, 12);
  assert.ok(allowed.every((item) => item.section.startsWith('3.3.4')));
});
