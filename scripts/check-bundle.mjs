// Verify that the bundle actually registers its skills with DSH.
//
// DSH does not automatically scan every npm package's skills/ directory. The
// bundle patch must add an enabled skill-filesystem provider whose
// bundledSkillDir resolves from the installed package, not from the repository.
import { cp, copyFile, mkdir, mkdtemp, readFile, rm, stat } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import vm from 'node:vm'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const failures = []
const patch = await readFile(join(root, 'cordis.patch.yml'), 'utf8')

if (!patch.includes("name: '@deepseek-ai/dsh-skill-filesystem'")) {
  failures.push('cordis.patch.yml does not register @deepseek-ai/dsh-skill-filesystem')
}

if (!patch.includes('providerName: token-caveman-plugin')) {
  failures.push('cordis.patch.yml does not assign the unique providerName token-caveman-plugin')
}

const expression = /bundledSkillDir:\s*!!js\s+(.+)/.exec(patch)?.[1]?.trim()
if (!expression) {
  failures.push('cordis.patch.yml does not define an executable bundledSkillDir')
}

if (expression) {
  const scratch = await mkdtemp(join(tmpdir(), 'dsh-token-caveman-'))
  try {
    const installedPackage = join(scratch, 'node_modules', 'dsh-token-caveman')
    await mkdir(installedPackage, { recursive: true })
    await copyFile(join(root, 'package.json'), join(installedPackage, 'package.json'))
    await cp(join(root, 'skills'), join(installedPackage, 'skills'), { recursive: true })

    let bundledSkillDir
    try {
      const baseUrl = join(scratch, 'package.json')
      bundledSkillDir = new vm.Script(expression).runInNewContext({ baseUrl, process })
    } catch (error) {
      failures.push(`bundledSkillDir expression failed: ${error.message}`)
    }

    if (bundledSkillDir) {
      try {
        await stat(join(bundledSkillDir, 'caveman', 'SKILL.md'))
      } catch {
        failures.push('bundledSkillDir does not resolve to the installed skills/caveman/SKILL.md')
      }
    }
  } finally {
    await rm(scratch, { recursive: true, force: true })
  }
}

if (failures.length > 0) {
  for (const failure of failures) console.error(`FAIL ${failure}`)
  process.exit(1)
}

console.log('ok: bundle registers skill-filesystem and resolves the installed skills directory')
