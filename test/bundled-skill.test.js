import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { createSkillProvider } from '../src/skills.js'

test('the release exposes the bundled research skill to both the user and the model', async () => {
  const provider = createSkillProvider()
  const skill = (await provider.list()).find(item => item.name === 'last30days')
  assert.ok(skill)
  assert.equal(skill.invocation.userInvocable, true)
  assert.equal(skill.invocation.modelInvocable, true)
  const resolved = await provider.get(skill)
  assert.equal(resolved.resourceBase.path, skill.locator)
  assert.match(resolved.content, /folio_capture/)
  assert.match(await readFile(join(skill.locator, 'LICENSE'), 'utf8'), /Matt Van Horn/)
})

test('a mismatched skill name or locator cannot resolve a bundled instruction file', async () => {
  const provider = createSkillProvider()
  const [skill] = await provider.list()
  assert.equal(await provider.get({ ...skill, name: 'no-such-skill' }), undefined)
  assert.equal(await provider.get({ ...skill, locator: '..' }), undefined)
})
