import { describe, expect, it } from 'vitest'
import { isValidGithubUsername, normalizeUsername } from './github'

describe('GitHub username validation', () => {
  it.each(['octocat', 'A', 'not-shubham-1112', 'Octo-1'])('accepts valid username %s', (username) => {
    expect(isValidGithubUsername(username)).toBe(true)
  })

  it.each(['', ' ', '-octocat', 'octocat-', 'bad--name', 'octo_cat', 'a'.repeat(40)])('rejects invalid username %s', (username) => {
    expect(isValidGithubUsername(username)).toBe(false)
  })

  it('trims surrounding whitespace without rewriting the entered casing', () => {
    expect(normalizeUsername('  OctoCat  ')).toBe('OctoCat')
  })
})
