import fs from 'node:fs'

const input = (name) => (process.env[`INPUT_${name.toUpperCase()}`] ?? '').trim()
const stop = (message) => {
  console.log(`::error title=Diffwren::${message}`)
  process.exit(1)
}

const event = JSON.parse(fs.readFileSync(process.env.GITHUB_EVENT_PATH, 'utf8'))
if (process.env.GITHUB_EVENT_NAME !== 'pull_request' || !event.pull_request) stop('Run this action on the pull_request event.')
if (!fs.existsSync('.git')) stop('Add actions/checkout with fetch-depth: 0 before this action.')

Object.assign(process.env, {
  GITHUB_TOKEN: input('github-token'),
  BASE_REF: process.env.GITHUB_BASE_REF,
  PR_NUMBER: String(event.pull_request.number),
  PR_TITLE: event.pull_request.title,
  MAX_FINDINGS: String(Math.max(1, Math.min(20, Number(input('max-findings')) || 5))),
  FAIL_ON: input('fail-on'),
  DIFFWREN_TOKEN: input('diffwren-token'),
  INGEST_URL: 'https://diffwren.norynta.com/api/ingest',
  AI_PROVIDER: input('ai-provider'),
  AI_KEY: input('ai-key'),
  AI_MODEL: input('ai-model'),
})

try {
  await import('./diffwren.mjs')
} catch (e) {
  const text = String(e?.message ?? e)
  stop(/no merge base|unknown revision|ambiguous argument|bad revision/i.test(text) ? 'The base branch is missing. Set fetch-depth: 0 on actions/checkout.' : text.split('\n')[0])
}
