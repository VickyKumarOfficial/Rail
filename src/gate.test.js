import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fixtures, revisions, runGate } from './gate.js'

test('initial revision fails both stable date checks', () => {
  const results = runGate(revisions[0])
  assert.deepEqual(results.map(r => r.actual), ['3/8/2026', '1/1/2027'])
  assert.ok(results.every(r => !r.passed))
})

test('revised change passes including a UTC year rollover', () => {
  const results = runGate(revisions[1])
  assert.deepEqual(results.map(r => r.actual), fixtures.map(f => f.expected))
  assert.ok(results.every(r => r.passed))
})
