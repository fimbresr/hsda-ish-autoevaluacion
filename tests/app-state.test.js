import test from 'node:test';
import assert from 'node:assert/strict';
import { serializeState } from '../src/app-state.js';

test('conserva respuestas, evidencias y datos del hospital al serializar el estado', () => {
  const state = {
    hospital: 'HSDA',
    responses: { 'E-01': 'high' },
    evidence: { 'E-01': 'Dictamen estructural vigente' },
    notes: 'Evaluación inicial',
  };
  assert.deepEqual(JSON.parse(serializeState(state)), state);
});
