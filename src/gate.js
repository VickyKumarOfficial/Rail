export const fixtures = [
  { timestamp: '2026-03-08T09:15:00Z', expected: '2026-03-08' },
  { timestamp: '2026-12-31T23:15:00-02:00', expected: '2027-01-01' },
]

export const revisions = [
  {
    label: 'Original',
    code: "return date.toLocaleDateString('en-US', {\n    timeZone: 'UTC'\n  });",
    format: date => date.toLocaleDateString('en-US', { timeZone: 'UTC' }),
  },
  {
    label: 'Corrected',
    code: "return date.toISOString().slice(0, 10);",
    format: date => date.toISOString().slice(0, 10),
  },
]

export function runGate(revision) {
  return fixtures.map(({ timestamp, expected }) => {
    const actual = revision.format(new Date(timestamp))
    return { timestamp, expected, actual, passed: expected === actual }
  })
}

export const checkedRevisions = revisions.map(revision => {
  const results = runGate(revision)
  const passedCount = results.filter(result => result.passed).length
  return { ...revision, results, passedCount, passed: passedCount === results.length }
})
