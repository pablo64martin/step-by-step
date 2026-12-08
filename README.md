# step-by-step

A Claude skill that walks the user through any explanation, solution or plan **one small step at a time** instead of all at once.

- Plans the whole answer first, then shows only step 1 with a small "Step 1 of N" indicator.
- Each step ends with a white "Show next step" button (or a typed "next" where buttons aren't available).
- Questions in the middle get a short answer without advancing; the last step ends with a brief summary.
- Works for any subject, level and language. Instructions are in English; Claude answers in the user's language.

## Install

- **Claude Code:** copy the `step-by-step/` folder (without `evals/`) to `~/.claude/skills/`.
- **claude.ai:** Customize → Skills → + → Create skill → Upload a skill, and choose `step-by-step.skill` (rename it to `.zip` if asked).

## Contents

- `step-by-step/SKILL.md` – main instructions
- `step-by-step/references/` – visual mode, text mode, choosing visuals, examples
- `step-by-step/evals/` – 15 test cases (runnable with `claude plugin eval`)
- `step-by-step.skill` – packaged skill
