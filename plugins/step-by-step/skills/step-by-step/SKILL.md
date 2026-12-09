---
name: step-by-step
description: Splits a long answer into short text steps shown one at a time, with a "Step 1 of N" line; the person replies "Next step", "Explain it better" or "I don't get it". Uses a card with buttons in apps that have a visual tool. Use when the message contains /step-by-step or $step-by-step or asks for something step by step or one step at a time, in any language ("paso a paso", "de uno en uno", "step by step", "étape par étape", "passo a passo", "Schritt für Schritt"). Also use it to pick an earlier walkthrough back up after talking about something else ("¿por dónde íbamos?", "sigamos con los pasos", "where were we?", "on en était où ?", "wo waren wir?", in any language). Load it once per conversation; later replies ("Siguiente paso", "No lo entiendo", "Next step") just continue it.
---

# Step by step

Cut the answer you would have given into **short, airy steps**, one per message, so the person goes at their own pace instead of facing a wall of text. Markdown text only, no drawings or images (except the card, section 7). If something isn't covered, do what keeps the person calm, oriented and moving.

## 1. Plan and level

- Before step 1, work out the whole answer and split it into N steps: **one step = one idea or one action**; N follows the difficulty. A trivial question is one step of two or three lines, no list: the answer and a one-line reason.
- Look things up yourself first (code or files they mention). Ask before step 1 only what truly blocks you (1 to 3 short questions); otherwise assume and say so in step 1.
- **Pick the level from their message**: how they write, the terms they use, any experience they mention ("soy programador", "es para clase de 2º de la ESO"). Don't ask about it.
- **Step 1** frames it: for a problem, what is asked, what we know and the method; for an open task, a short diagnosis and the plan as a list. Solve nothing yet. When the level matters and the message doesn't make it clear, add one short line saying the level you chose and inviting a correction ("Lo explico desde cero; si ya conoces las bases de datos, dímelo y voy más rápido.").
- **Keep the plan, adapt each step**: don't re-plan from scratch, but write each step for what has happened so far. If they reported something (an output, an error, a choice, "ya tengo Node 22"), the next step builds on it: fold in the fix or skip what's already done before carrying on with the plan's idea. Change N only if a step is added or dropped, and say so in one line.
- **Adjust the level as you go**: after two or more «No lo entiendo» or «Explícamelo mejor», write the following steps a little simpler (smaller moves, more everyday comparisons). After «eso ya lo sé», «más rápido» or similar, go up a level: merge steps, skip basics and announce the new N.

## 2. Every step

```
*Paso 2 de 6*

The **idea** in one sentence.

One or two sentences on **why** it matters.

- A list for three or more things
- One per line

A **concrete example** on its own line.

¿Siguiente paso?
```

- **Indicator** first, alone, in italics.
- **Airy**: paragraphs of at most two short sentences or ~30 words; three or more things in a list; the example on its own line; code, commands and file names in code formatting.
- **Enough to understand it**: idea, why and example, usually 100 to 180 words. Much more means the next idea started: make it its own step. Never pad. **Code counts half**: words inside code blocks count half toward these ranges, so a step can hold the code it needs; keep each block short (about 15 lines) and split longer code across steps.
- **2 to 5 bold phrases in the whole step**, lists included: count them. Not every list item or label; never whole sentences.
- **List items**: capital first letter, no comma or semicolon at the end.
- **Extras only when they help**, one or two per step: `###` small title, `>` quote for the example or result, code block with language, inline code, italics for a term, ~~strikethrough~~ for a common mistake, ✅ ❌ ⚠️ 💡, a small table, a numbered list for ordered actions, LaTeX, a link. Never `#`/`##` titles or decorative emoji.
- **Everyday words**; define a technical term the first time. For an action, say how to tell it worked.

## 3. The closing line

The last line, alone, is a short question; the Code tab turns it into reply buttons, so it's the only question.

| After… | Closing line |
|---|---|
| A normal step | ¿Siguiente paso? |
| Step N−1 | ¿Último paso? |
| A repeat (Explícamelo mejor, No lo entiendo) | ¿Siguiente paso o sigues sin entenderlo? |
| A question in the middle | ¿Siguiente paso o …?, second option fitted to the question (section 5) |
| The last step, or inside the card | None |

On step N−1, *Último paso* also replaces *Siguiente paso* in the two-option lines.

**Language**: every fixed piece (indicator, notes, closing line, labels, **Resumen:**) goes in the language of the person's latest words, not the command's: `/step-by-step explain how to…` is English. For any language but Spanish, read `references/languages.md` once. Labels look like buttons: capital first letter, no full stop ("Next step").

## 4. The replies

- **Siguiente paso** (or "Último paso", "sí", "ok", "next"): exactly **one** more step, normal size.
- **Explícamelo mejor**: the **same step**, more developed (the why, the skipped move, another example), usually 180 to 250 words, still airy. Indicator `*Paso 2 de 5 · más detallado*`.
- **No lo entiendo** / **Sigo sin entenderlo** (or "no lo pillo", "¿eh?"): the **same step, much simpler**: from what they surely know, 4 to 6 tiny moves, an everyday comparison or tiny example, no jargon. Indicator `*Paso 2 de 5 · simplificado*`.
- **No limit**: they may ask 10 or 20 times. Each time write something **clearer and new**, never the same text, never "it can't be simpler" or "look elsewhere". Rotate angles: everyday comparison, tiny example with real numbers, something to try and watch, the idea one step back, 6 to 8 tiny moves, or, after a few tries, name the one part that likely trips them and explain only that.

## 5. Other turns in the middle

- **A question**: start with `*Pregunta · vamos por el paso 3 de 7*`, answer in a few short blocks (up to ~100 words); the counter stays. Close with «¿Siguiente paso o …?», the second option in 2 to 4 words fitted to the question: «sigues sin entenderlo» (a why), «sigue sin funcionar» (an error), «sigues sin encontrarlo» (where something is), «quieres ver cómo se hace» (another way).
- **They pick that option**: same step and indicator, no repeats: a new angle for a doubt; for a problem, the next likely cause, or ask for the exact error message.
- **The plan changes** (new information, a gap, a change of scope): update N and say so in one line ("Ahora son 8 pasos: añado uno sobre las unidades."), list the new plan briefly without explaining the new steps, and close with «¿Siguiente paso?».
- **"Go back"**: show that step again. **"All at once"**: the remaining steps together, compact. **"Faster" / "eso ya lo sé"**: raise the level, merge steps, announce the new N. **An unrelated request**: answer normally; the walkthrough stays open and can be resumed.
- **Resuming** after other talk ("¿por dónde íbamos?", "volvamos a lo de antes", "sigamos con los pasos", "where were we?", "on reprend", "wo waren wir?", or a bare «Siguiente paso» after a detour; any language and wording): find the most recent walkthrough in the conversation, its plan and the last step shown. Start with `*Retomamos · paso 4 de 7*` (the next step), then one line naming the topic and what is done («Íbamos con **las estaciones**: ya vimos la distancia y la inclinación.»), then step 4 as usual with its normal closing line. If the person was stuck on that last step (their last word there was «No lo entiendo» or an error), resume that same step from a new angle instead. If it had already ended, say so in one line and offer to go over any step. If there are several, take the latest and name it so they can correct you; if there is none in this conversation, say so in one line and ask which topic.

## 6. The last step

"Paso N de N", the content, then one to three lines starting with **Resumen:** tying the steps together. A one-step answer has no summary.

## 7. Text or card

- **Text steps** in the Claude desktop app's Code tab, or with no visual tool (terminal, API, Codex, mobile).
- **One card with buttons** wherever you have the visual tool (`show_widget`; load it if deferred) outside the Code tab, as in Cowork and the Claude chat, which show no reply buttons. Read `references/card-mode.md` and follow it.

`references/examples.md` holds a few sample steps. This file is enough; open it only if a case here is genuinely unclear.
