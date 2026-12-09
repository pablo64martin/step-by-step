# step-by-step

A skill for Claude and OpenAI Codex that walks the user through any explanation, solution or plan **one small step at a time** instead of all at once.

- Plans the whole answer first, then shows only step 1 with a small *Step 1 of N* line.
- Airy written steps: short blocks, lists and **bold**, plus quotes, small titles, code blocks, emoji or a small table only when they help. No diagrams or widgets.
- Each step ends with a short **Next step?** line (**Last step?** just before the end, always in the language of the request), which the Claude desktop app turns into a reply button. The person replies **Next step**, **Explain it better** (the same step, a bit longer) or **I don't get it** (a much simpler, calmer version, as many times as needed, each time from a new angle). After a question in the middle, the line adds a second option adapted to the question, such as **Next step, or still don't get it?** or **Next step, or still not working?**. Where the app can show visuals (Cowork, Claude chat), one card holds every step with white buttons.
- Questions in the middle get a short answer without advancing; the last step ends with a brief summary.
- After talking about something else, "where were we?" (in any language) picks the walkthrough back up at the next step.
- Works for any subject, level and language. Instructions are in English; Claude answers in the user's language.

## Install

This repository is a plugin marketplace with one plugin, `step-by-step`, that bundles the skill. Installed this way, updates arrive on their own when the repository changes.

- **Claude Cowork / Claude Desktop:** Customize → Plugins → Add marketplace → `pablo64martin/step-by-step`, install `step-by-step`, and turn on *Sync automatically*.
- **Claude Code:**

  ```
  /plugin install step-by-step --marketplace pablo64martin/step-by-step
  ```

- **OpenAI Codex (plugin):** add the marketplace, then install `step-by-step` from `/plugins` inside Codex and start a new session.

  ```
  codex plugin marketplace add pablo64martin/step-by-step
  ```

- **OpenAI Codex (skill only):** inside Codex, ask the built-in installer, then restart Codex.

  ```
  $skill-installer install https://github.com/pablo64martin/step-by-step/tree/main/plugins/step-by-step/skills/step-by-step
  ```

  Or copy the folder `plugins/step-by-step/skills/step-by-step` to `~/.agents/skills/` (on Windows, `%USERPROFILE%\.agents\skills\`). In Codex, call it with `$step-by-step` or let it trigger on its own. Codex has no quick-reply buttons: type **Next step**, **Explain it better** or **I don't get it**.

- **claude.ai (manual upload):** Customize → Skills → + → Create skill → Upload a skill, and choose `step-by-step.zip` from the [latest release](https://github.com/pablo64martin/step-by-step/releases/latest) (or `step-by-step.skill` from this repo, renamed to `.zip`). This copy doesn't update itself: download the new zip from a later release to update it.

## Contents

- `.claude-plugin/marketplace.json` – the marketplace for Claude
- `.agents/plugins/marketplace.json` – the marketplace for Codex
- `plugins/step-by-step/.claude-plugin/plugin.json` and `.codex-plugin/plugin.json` – the plugin, for Claude and for Codex
- `plugins/step-by-step/skills/step-by-step/SKILL.md` – the skill's instructions
- `plugins/step-by-step/skills/step-by-step/references/examples.md` – short examples of the format
- `plugins/step-by-step/skills/step-by-step/agents/openai.yaml` – display name for Codex
- `plugins/step-by-step/skills/step-by-step/references/card-mode.md` – the one-card mode with buttons, used where the app shows no reply buttons (Cowork, Claude chat)
- `plugins/step-by-step/skills/step-by-step/references/languages.md` – the fixed labels in English, French, Portuguese, German and Italian, read only for those languages
- `plugins/step-by-step/skills/step-by-step/evals/` – 33 test cases (runnable with `claude plugin eval`)
- `step-by-step.skill` – packaged skill for manual upload
