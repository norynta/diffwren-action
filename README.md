# Diffwren action

One short comment on each pull request about mistakes in the lines it adds:

- leaked keys (AWS, GitHub, Stripe, OpenAI, Slack, private keys, database addresses)
- SQL and shell commands built from strings, `eval`, unsafe HTML, turned-off TLS checks
- Postgres migrations that drop data, lock a table or change every row
- skipped tests, merge markers, empty catch blocks, `any`
- install scripts, unpinned and plain-HTTP packages

It runs in your own runner. Your code is not sent to us. Later pushes update the same comment.

```yaml
name: Diffwren
on: pull_request
permissions:
  contents: read
  pull-requests: write
jobs:
  review:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
        with:
          fetch-depth: 0
          persist-credentials: false
      - uses: norynta/diffwren-action@v1
```

## Settings

| Input | Default | What it does |
|---|---|---|
| `max-findings` | `5` | The most problems to list, 1 to 20 |
| `fail-on` | `none` | `critical` fails the check when a critical problem is found |
| `ai-provider`, `ai-key`, `ai-model` | off | A second check by OpenAI, Anthropic or Gemini with your own key. The diff goes from your runner straight to that company. |
| `diffwren-token` | off | Sends scores, file names, line numbers and rule names to your [Diffwren](https://diffwren.norynta.com/?utm_source=github-action) dashboard. Never code. |
| `github-token` | the job's token | Writes the comment |

Pull requests from forks get a read-only token, so there the result is in the job summary instead of a comment.

## What it does not do

These are [29 fixed rules](https://diffwren.norynta.com/rules?utm_source=github-action) on added lines. They give the same answer every time and miss anything that needs an understanding of the whole program. An empty result does not mean the change is correct. Keep your reviewers.

## Also for coding agents

Claude Code, Cursor and Codex can check a diff before they commit. Free, no key:

```
claude mcp add --transport http diffwren https://diffwren.norynta.com/mcp
```

This way the diff is sent to our server, read in memory and not stored.

## Price

The action is free. The [dashboard](https://diffwren.norynta.com/?utm_source=github-action) is free for one repository and $29 a month for up to 100, with any number of developers. Not sold in the EU and UK yet.

Made by [Norynta, Inc.](https://norynta.com) Questions: hello@norynta.com. MIT license.
