# step-by-step

A skill for Claude and OpenAI Codex that explains anything **one short step at a time** instead of all at once.

- Starts only with the command: `/step-by-step` in Claude, `$step-by-step` in Codex. Writing "step by step" without it gets a normal answer.
- Plans the whole answer, then shows one step per message with a *Step 1 of N* line.
- You reply **Next step**, **Explain it better** or **I don't get it**, as many times as you need. The Claude desktop app shows these as buttons; Cowork and Claude chat use a card.
- Adapts to your level, answers questions in the middle, and picks up where you left off when you ask "where were we?".
- Any subject, any language.

## Install

The repository is a plugin marketplace, so installed plugins update on their own.

- **Claude Cowork / Claude Desktop:** Customize → Plugins → Add marketplace → `pablo64martin/step-by-step`, install `step-by-step` and turn on *Sync automatically*.
- **Claude Code:**

  ```
  /plugin install step-by-step --marketplace pablo64martin/step-by-step
  ```

- **OpenAI Codex:** add the marketplace, then install `step-by-step` from `/plugins`.

  ```
  codex plugin marketplace add pablo64martin/step-by-step
  ```

  Or install only the skill, then restart Codex:

  ```
  $skill-installer install https://github.com/pablo64martin/step-by-step/tree/main/plugins/step-by-step/skills/step-by-step
  ```

- **claude.ai:** download `step-by-step.zip` from the [latest release](https://github.com/pablo64martin/step-by-step/releases/latest) and upload it in Customize → Skills → + → Upload a skill. Repeat with each new release to update.

## Contents

- `.claude-plugin/`, `.agents/plugins/` – marketplaces for Claude and Codex
- `plugins/step-by-step/` – the plugin
  - `skills/step-by-step/SKILL.md` – the instructions
  - `skills/step-by-step/references/` – examples, card mode and labels in other languages
  - `skills/step-by-step/evals/` – 34 test cases for `claude plugin eval`
- `step-by-step.skill` – packaged skill for manual upload
