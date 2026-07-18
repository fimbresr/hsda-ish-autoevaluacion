import test from 'node:test';
import assert from 'node:assert/strict';
import { categoryFor } from '../src/scoring.js';

test('0.35 corresponde a C', () => assert.equal(categoryFor(0.35), 'C'));
test('0.36 corresponde a B', () => assert.equal(categoryFor(0.36), 'B'));
test('0.65 corresponde a B', () => assert.equal(categoryFor(0.65), 'B'));
test('0.66 corresponde a A', () => assert.equal(categoryFor(0.66), 'A'));
