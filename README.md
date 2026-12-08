# step-by-step

A Claude skill that walks the user through any explanation, solution or plan **one small step at a time** instead of all at once.

- Plans the whole answer first, then shows only step 1 with a small *Step 1 of N* line.
- Text only: each step is a few short sentences with the key words in **bold**, no diagrams or widgets.
- Each step ends with a short question that the Claude apps turn into one-click replies: **Next step** or **Explain it better** (a slightly longer version of the same step). After that, the choices are **Next step** or **I don't get it** (a much simpler, calmer version).
- Questions in the middle get a short answer without advancing; the last step ends with a brief summary.
- Works for any subject, level and language. Instructions are in English; Claude answers in the user's language.

## Install

- **Claude Code:** copy the `step-by-step/` folder (without `evals/`) to `~/.claude/skills/`.
- **claude.ai:** Customize → Skills → + → Create skill → Upload a skill, and choose `step-by-step.skill` (rename it to `.zip` if asked).

## Contents

- `step-by-step/SKILL.md` – main instructions
- `step-by-step/references/examples.md` – short examples of the format
- `step-by-step/evals/` – 17 test cases (runnable with `claude plugin eval`)
- `step-by-step.skill` – packaged skill
