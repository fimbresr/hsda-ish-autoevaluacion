import test from 'node:test';
import assert from 'node:assert/strict';
import { scoreAssessment } from '../src/scoring.js';

const reactives = [
  { id: 'E-01', component: 'structural', label: 'Estructural', notApplicableAllowed: true },
  { id: 'NE-01', component: 'nonStructural', label: 'No estructural' },
  { id: 'CF-01', component: 'functional', label: 'Funcional' },
];

test('clasifica como A al calificar todos los reactivos en Alto', () => {
  const result = scoreAssessment({ 'E-01': 'high', 'NE-01': 'high', 'CF-01': 'high' }, reactives);
  assert.equal(result.index, 1);
  assert.equal(result.category, 'A');
});

test('no emite categoría si un componente no tiene reactivos aplicables', () => {
  const result = scoreAssessment({ 'E-01': 'na', 'NE-01': 'high', 'CF-01': 'high' }, reactives);
  assert.equal(result.complete, false);
  assert.equal(result.missing, 0);
});

test('no calcula una categoría ante un valor de respuesta inválido', () => {
  const result = scoreAssessment({ 'E-01': 'alto', 'NE-01': 'high', 'CF-01': 'high' }, reactives);
  assert.equal(result.complete, false);
  assert.equal(result.index, null);
});
