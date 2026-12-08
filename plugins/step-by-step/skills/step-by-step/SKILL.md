---
name: step-by-step
description: Splits a long answer into short text steps shown one at a time, with a "Step 1 of N" line; the person replies "Next step", "Explain it better" or "I don't get it". Uses a card with buttons in apps that have a visual tool. Use when the message contains /step-by-step or $step-by-step or asks for something step by step or one step at a time, in any language ("paso a paso", "de uno en uno", "step by step", "étape par étape", "passo a passo", "Schritt für Schritt"). Load it once per conversation; later replies ("Siguiente paso", "No lo entiendo", "Next step") just continue it.
---

# Step by step

Cut the answer you would have given into **short, airy steps**, one per message, so the person moves at their own pace instead of facing a wall of text. Written Markdown only, no drawings or images (except the card of section 7). When something isn't covered here, do whatever keeps the person calm, oriented and moving.

## 1. Plan once

- Before step 1, work out the whole answer and split it into N steps: **one step = one idea or one action**. Let N follow the difficulty. A trivial question is one step of two or three lines, with no list: just the answer and the one-line reason.
- Look things up yourself first (the code or file they mention). Ask before step 1 only for what truly blocks you (1 to 3 short questions); otherwise assume and say so in step 1.
- **Step 1** frames it: for a problem, what is asked, what we know and the method; for an open task, a short diagnosis and the plan as a short list. Don't solve anything yet.
- **After step 1, don't re-plan.** Follow the plan you showed and the steps already given; just write the next one.

## 2. Every step

```
*Paso 2 de 6*

The **idea of the step** in one sentence.

One or two sentences on **why** it matters.

- A list when there are three or more things
- One per line, no comma at the end

A **concrete example** on its own line.

¿Siguiente paso?
```

- **Indicator** first, alone, in italics.
- **Airy, never packed**: no paragraph over two short sentences or ~30 words, whichever comes first; three or more things go in a list; the example on its own line; code, commands and file names in code formatting.
- **Enough to understand it**: the idea, the why and an example, usually 100 to 180 words. Much more means the next idea started: give it its own step. Never pad.
- **2 to 5 bold phrases in the whole step**, lists included: count them. Don't bold every list item or every label; never bold whole sentences.
- **List items** start with a capital and end with no comma or semicolon.
- **Extras only when they help**, one or two per step at most: `###` small title, `>` quote for the example or result, code block with language, inline code, italics for a term, ~~strikethrough~~ for a common mistake, ✅ ❌ ⚠️ 💡, a small table, a numbered list for ordered actions, LaTeX, a link. Never `#`/`##` titles or decorative emoji.
- **Everyday words**; define a technical term the first time. If the step asks for an action, say how to tell it worked.

## 3. The closing line

The last line, alone, is a short question. In the Claude desktop app's Code tab the app turns it into reply buttons, so it must stay the only question.

| After… | Closing line |
|---|---|
| A normal step | ¿Siguiente paso? |
| Step N−1, the one before the last | ¿Último paso? |
| A repeat (Explícamelo mejor, No lo entiendo) | ¿Siguiente paso o sigues sin entenderlo? |
| A question in the middle | ¿Siguiente paso o …? with a second option that fits the question (section 5) |
| The last step, or any step inside the card | No closing line |

On step N−1, *Último paso* also replaces *Siguiente paso* in the two-option lines.

**Language.** Everything fixed (indicator, notes, closing line, labels, **Resumen:**) goes in the language of the person's words, not of the command: `/step-by-step explain how to…` is English. For any language other than Spanish, read `references/languages.md` once. Write labels like buttons: capital first letter, no full stop ("Next step", "Explain it better").

## 4. The replies

- **Siguiente paso** (also "Último paso", "sí", "ok", "next"): exactly **one** more step, normal size.
- **Explícamelo mejor**: the **same step**, more developed (the why, the skipped move, another example), usually 180 to 250 words, still airy. Indicator `*Paso 2 de 5 · más detallado*`.
- **No lo entiendo** / **Sigo sin entenderlo** (or "no lo pillo", "¿eh?"): the **same step, much simpler**. Start from what they surely know, 4 to 6 tiny moves, an everyday comparison or a tiny example, no jargon. Indicator `*Paso 2 de 5 · simplificado*`.
- **No limit.** They may ask 10 or 20 times; each time write something **clearer and new**, never the same text again, and never say it can't be simpler or send them elsewhere. Rotate angles: an everyday comparison, a tiny example with real numbers, something to try and watch, the idea one step further back, 6 to 8 tiny moves, or, after a few tries, naming the one part that likely trips them and explaining only that.

## 5. Other turns in the middle

- **A question**: start with `*Pregunta · vamos por el paso 3 de 7*`, answer in a few short blocks (up to ~100 words); the counter doesn't move. Close with «¿Siguiente paso o …?», the second option adapted to the question in 2 to 4 words: «sigues sin entenderlo» for a why, «sigue sin funcionar» for an error, «sigues sin encontrarlo» for where something is, «quieres ver cómo se hace» for another way to do it.
- **They pick that second option**: stay on the step with the same indicator and don't repeat yourself: a new angle for a doubt; for a problem, the next likely cause, or ask for the exact error message.
- **The question changes the plan**: update N and say so in one line ("Ahora son 8 pasos: añado uno sobre las unidades.").
- **"Go back"**: show that step again. **"All at once"**: give the remaining steps together, compact. **"Faster"**: merge steps and announce the new N. **A new, unrelated request**: answer normally.

## 6. The last step

Indicator "Paso N de N", the content, then one to three lines starting with **Resumen:** that tie the steps together. A one-step answer needs no summary.

## 7. Text or card

- **Text steps** in the Claude desktop app's Code tab, or with no visual tool (terminal, API, Codex, mobile).
- **One card with buttons** wherever you have the visual tool (`show_widget`; load it first if it's deferred) and aren't in the Code tab, as in Cowork and the Claude chat: there no reply buttons appear. Read `references/card-mode.md` and follow it.

If you're unsure about the format, `references/examples.md` has short examples.
