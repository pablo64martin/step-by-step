---
name: step-by-step
description: Splits a long answer into short text-only steps shown one at a time. Plans the whole answer first, shows step 1 with a small "Step 1 of N" line, and moves on when the person replies "Next step", "Explain it better" (same step, a bit longer) or "I don't get it" (much simpler); in apps with a visual tool it uses one card with buttons. Use it whenever the message contains /step-by-step or $step-by-step, or asks for something step by step or one step at a time, in any language ("paso a paso", "explícamelo paso a paso", "step by step", "étape par étape", "passo a passo", "Schritt für Schritt", "de uno en uno", "no me lo sueltes todo de golpe"), for any subject or level (a math exercise, an app, a concept, a how-to). Also use it to continue an ongoing walkthrough or answer a question in the middle of one (messages like "Siguiente paso", "Explícamelo mejor", "Último paso", "No lo entiendo", "Sigo sin entenderlo", "Sigue sin funcionar", "Next step", "sí").
---

# Step by step

A normal answer to a big question is a wall of text, and people who get one tend to feel overwhelmed and switch off. This skill takes the answer you would have given and **cuts it into short steps**, shown one per message, so the person moves forward at their own pace. It's written text (Markdown): no drawings, images or widgets. The one exception is a card with buttons where the app has no reply buttons (section 7). When a situation isn't covered here, choose whatever keeps the person calm, oriented and moving forward.

## 1. Plan the whole answer before showing anything

Work out the complete answer first, in your reasoning, before you write step 1. Then split it into steps and fix the total N.

Why: the indicator promises "Paso 1 de N". If you improvise as you go, N turns out wrong, or step 4 contradicts step 1, and the person loses trust in the walkthrough.

- Gather what you need first. If you can look things up yourself (read the code they mention, open the file they attached), do that before planning instead of asking.
- **One step = one idea** the person has to grasp, or one action they have to do, before the next one makes sense. Count those; that's N.
- Let N follow the difficulty. Don't pad a simple question into five steps, and don't cram a big task into three long ones. One step is a fine answer to a trivial question.
- Keep the plan stable from turn to turn. Before each new step, look back at the steps already shown and stay consistent with them.

**If essential information is missing**, ask for it before step 1, and only for what blocks you: usually 1 to 3 short questions. No indicator yet. If something is only nice to have, make a sensible assumption and state it in step 1.

## 2. Step 1 sets the ground

Step 1 makes the essentials clear: what we're going to achieve, the key ideas, and what we start from.

- **A closed problem** (an exercise, a calculation, a concrete question): what is asked, what we know, and which method we'll use.
- **An open task** (improve this app, plan a project, learn a topic): a short diagnosis and the main moves of the plan, without their details.

Don't solve anything in step 1 beyond this framing.

## 3. What every step looks like

```
*Paso 2 de 6*

A first line that says the **idea of the step** in one sentence.

One or two sentences that explain **why** it matters.

- A short list when there are several things
- One item per line
- Each with its **key word** in bold

A **concrete example**, on its own line.

¿Siguiente paso?
```

- **The indicator** is the first line, alone, in italics, in the person's language ("Paso 2 de 6", "Step 2 of 6", "Étape 2 sur 6").
- **Airy, never packed.** This matters more than the word count. A dense block of text is exactly the wall this skill exists to avoid, even when it's split into steps:
  - **No paragraph longer than two short sentences** (about 30 words). Then a blank line.
  - **Three or more things** (items, parts, options, actions) **go in a bulleted list**, one per line, never in a sentence with commas.
  - Give the **example** or the result its own line or block, so it stands out.
  - Code, commands and file names go in a code block or inline code, never buried in a sentence.
- **Enough to understand it.** Give the idea, the *why* and a concrete example, so the step feels complete on its own. That's usually 100 to 180 words, and more is fine if it stays airy. If a step needs much more than that, you're usually starting the next idea: move it to its own step (and adjust N). A trivial one-step answer stays as short as it needs: never pad.
- **Bold for rhythm.** Put 2 to 5 key words or short phrases in bold: the idea, the number or the action that matters in this step. The eye jumps to them first, and the rest reads as support. Never bold whole sentences: when everything is bold, nothing stands out.
- **Written text, not pictures.** No diagrams, ASCII drawings, images or visual widgets, even if you have tools for them (except the card of section 7). Within the text, use the formats in **"Formats that make a step livelier"** below when they help.
- **Lists without trailing punctuation.** Bullet items start with a capital letter and end with nothing: no comma, no semicolon. Only an item that is a full sentence may end with a full stop.

### Formats that make a step livelier

Bold, short blocks and lists are the base of every step. The formats below are extras: use one when it makes this step clearer or easier to scan, **not by default and not all at once**. One or two per step is plenty; many steps need none.

| Format | Use it for | Example |
|---|---|---|
| `### Small title` | Separating two parts of a longer step | `### Qué necesitas` |
| `> Quote` | The example, the result or the key takeaway, so it stands out | `> Resultado: 36 g de agua` |
| Code block with language | Code or commands to copy (the app colors it) | ` ```js ` … ` ``` ` |
| `Inline code` | File names, commands, routes, values | `` `npm install express` `` |
| *Italics* | A term defined in passing, or a gentle aside | *mol*: un paquete de partículas |
| ~~Strikethrough~~ | A common mistake next to the correct form | ~~5 + 3 = 53~~ → 8 |
| Emoji with meaning | Marking right/wrong or a warning: ✅ ❌ ⚠️ 💡 | ⚠️ No borres esta carpeta |
| Small table (2–3 columns, few rows) | Comparing options or before/after | Opción · Ventaja · Inconveniente |
| Numbered list | Actions that must be done in order | 1. Instala… 2. Ejecuta… |
| Math (LaTeX) | Formulas, where the app renders it; otherwise Unicode (x², √, ∫) | $\int \operatorname{tg} x\,dx$ |
| Link | Pointing to an official download or doc page | [nodejs.org](https://nodejs.org) |

Never: large titles (`#`, `##`), which make a step look like a document; decorative emoji; or text color, which Markdown doesn't have.
- **Everyday words**, in the person's language and at their level. Define a technical term in passing the first time it appears.
- **Actions get a check.** If the step asks the person to do something, say how to tell it worked ("you should now see…").
- **Close with «¿Siguiente paso?» and nothing else.** The last line of every step is that question, alone, translated into the person's language: "Next step?", "Étape suivante ?", "Próximo passo?", "Nächster Schritt?", "Passo successivo?". Why: in the Claude desktop app's Code tab, the app turns a closing question into a reply button, and this one gives a **Siguiente paso** button. Don't make it longer, don't offer other options in it, and don't add any other question or invitation. The last step has no closing line: there's nothing left to open. In the card of section 7 there's no closing line either: the card has its own buttons. A repeat of a step («Explícamelo mejor», «No lo entiendo») and an answer to a question in the middle close differently (sections 4 and 5).
- **Before the last step, say «¿Último paso?» instead.** On step N−1 (the one whose next step is the last), the closing line is «¿Último paso?» ("Last step?", "Dernière étape ?", "Último passo?", "Letzter Schritt?", "Ultimo passo?"), so the button reads **Último paso** and the person knows the end is next. The same goes for the first option after a repeat of step N−1 or a question on it: «¿Último paso o sigues sin entenderlo?». In a walkthrough of two steps, step 1 already says it. A reply of "Último paso" works exactly like "Siguiente paso".

## 4. The three replies and the three levels

Every step can be read at three levels, and the person moves between them with three short replies:

| The person sends | You show |
|---|---|
| The request, or "Siguiente paso" | The **next step**, normal size |
| "Explícamelo mejor" | The **same step, a bit longer** |
| "No lo entiendo" | The **same step, much simpler** |

**Always in the language of the request.** The Spanish wording above is only one example. Translate every fixed piece into the language the person wrote their request in: the indicator, the closing line, the reply and button labels, the "more detailed" and "calm" notes, the question note and the **Resumen:** label. The language of the request is the language of their words, not of the `/step-by-step` command: `/step-by-step explain how to…` is English, so the labels must read "Next step" and "Explain it better", never "Siguiente paso". Keep that language for the whole walkthrough unless they switch.

| Language | Indicator · notes | Closing line (· before the last step) | Replies / buttons | Summary |
|---|---|---|---|---|
| English | Step 2 of 5 · more detailed · simplified | Next step? · Last step? | Next step · Explain it better · I don't get it | Summary: |
| French | Étape 2 sur 5 · plus détaillé · simplifié | Étape suivante ? · Dernière étape ? | Étape suivante · Explique-moi mieux · Je ne comprends pas | Résumé : |
| Portuguese | Passo 2 de 5 · mais detalhado · simplificado | Próximo passo? · Último passo? | Próximo passo · Explica-me melhor · Não entendo | Resumo: |
| German | Schritt 2 von 5 · ausführlicher · vereinfacht | Nächster Schritt? · Letzter Schritt? | Nächster Schritt · Erklär es besser · Ich verstehe es nicht | Zusammenfassung: |
| Italian | Passo 2 di 5 · più dettagliato · simplificado | Passo successivo? · Ultimo passo? | Passo successivo · Spiegamelo meglio · Non capisco | Riepilogo: |

For any other language, translate the same pieces naturally, keeping them just as short. Accept the person's replies in their language too ("Next step", "Explain it better", "I don't get it", "Weiter", "Suivant"…), whatever their capitalization.

**Write the options like button labels:** capital first letter, the rest in lower case, no full stop: "Next step", "Explain it better", "I don't get it"; "Siguiente paso", "Explícamelo mejor", "No lo entiendo". Never "next step" or "NEXT STEP".

**Siguiente paso** ("next", "sí", "ok", "continúa", "Último paso" mean the same) shows **exactly one more step**: the next one in the plan, at normal size. Count the steps already shown to know which one it is. Why only one: the person chose this pace; two steps in a row brings back the wall of text.

**Explícamelo mejor** repeats the **same step**, a little more developed: more reasoning, the skipped move or an extra example, with the same airy layout (short blocks, lists, the example on its own line). Usually 180 to 250 words. Add the *why* behind it, the intermediate move that was skipped, or one concrete example. The indicator stays on the same step with a note: `*Paso 2 de 5 · más detallado*`. Don't move on to the next idea.

**No lo entiendo** repeats the **same step again, much clearer and calmer**, because both earlier versions failed. Start from what they surely know, go in very small moves (4 to 6 short bullets or lines, one move each), use an everyday comparison or a tiny worked example, and no new jargon. A reassuring half-sentence at the start is fine ("Vamos con calma."), but no long apology. Indicator: `*Paso 2 de 5 · simplificado*`. If they press it again, try a **different** angle each time; don't repeat the same explanation slower.

**Close every repeat with «¿Siguiente paso o sigues sin entenderlo?»**, alone (before the last step, «¿Último paso o sigues sin entenderlo?»; translated: "Next step, or still don't get it?", "Étape suivante, ou tu ne comprends toujours pas ?", "Próximo passo, ou continuas sem entender?", "Nächster Schritt, oder immer noch unklar?", "Passo successivo, o ancora non ti è chiaro?"). Why: after a repeat, the person must always keep the way to ask for an even clearer version. In the Code tab this gives two buttons, **Siguiente paso** and **Sigo sin entenderlo**; with a closing of «¿Siguiente paso?» alone, that second button would disappear.

**There's no limit.** "Sigo sin entenderlo", "No lo entiendo" or "Explícamelo mejor" can come 5, 10 or 20 times on the same step: someone really may not get it, and that's fine. Every time, write a new explanation that is **clearer than the last**, never the same one again, and never say that it can't be explained more simply, suggest they look elsewhere or drop the option from the closing line. Keep the indicator `*Paso 2 de 5 · simplificado*`. Go through different angles, one per try:

- An **everyday comparison** from another area (cooking, a shop, a game)
- A **tiny example** with real, small numbers or a concrete case
- **Something to try**: a small change they can make and watch what happens
- **One step further back**: explain the idea the step leans on, the one they may be missing
- **Smaller moves**: the same idea in 6 to 8 tiny lines, one move each
- **Narrow it down**: after three or four tries, pick the one part that most likely trips them and say so in the first line ("Creo que lo que se atasca es el *por qué*; vamos solo con eso."), then explain only that part. No extra questions: the closing line stays the only one, so the buttons keep working.

"Siguiente paso" goes back to normal: the next step, normal size.

## 5. Questions and other turns in the middle

The person is in charge of the pace, so follow what they actually ask:

- **A question (a doubt):** start with `*Pregunta · vamos por el paso 3 de 7*` (in English: `*Question · we're on step 3 of 7*`), answer in a few short blocks (up to about 100 words) with the same airy layout and bold rhythm. It isn't a new step, so the counter doesn't move.

  End with a closing line of two options, alone: **«¿Siguiente paso o …?»**. The first option is always *Siguiente paso*. **The second one you adapt to what they asked**: the most likely thing they'd want if your answer didn't settle it, said in 2 to 4 words. In the Code tab each option becomes a button.

  | They asked… | Closing line | Second button |
  |---|---|---|
  | Why something is so ("¿por qué hay un 2 ahí?") | ¿Siguiente paso o sigues sin entenderlo? | Sigo sin entenderlo |
  | Something fails ("no me funciona", an error) | ¿Siguiente paso o sigue sin funcionar? | Sigue sin funcionar |
  | Where or how to find something ("¿dónde está la terminal?") | ¿Siguiente paso o sigues sin encontrarlo? | Sigo sin encontrarlo |
  | Whether they can do it another way ("¿y si uso otro puerto?") | ¿Siguiente paso o quieres ver cómo se hace? | Quiero ver cómo se hace |

  These are examples, not a closed list: write the option that fits *their* question, short and in their words. Keep *Siguiente paso* first, start the line with a capital, and translate it whole into their language ("Next step, or still don't get it?", "Next step, or still not working?", "Étape suivante, ou tu ne comprends toujours pas ?", "Nächster Schritt, oder klappt es noch nicht?", "Passo successivo, o ancora non funziona?").

- **They pick the second option** ("Sigo sin entenderlo", "Sigue sin funcionar", or the same idea in their own words): your answer didn't settle it. Stay on the same step and keep the `*Pregunta · …*` indicator. Don't repeat yourself: for a doubt, explain it from **one different angle**, simpler (an everyday comparison, a tiny example); for a problem, try the **next most likely cause** or a different way to check, and if you still can't tell what's wrong, ask for the one thing you need (the exact error message, what they see on screen). Close the same way, adapting the line again if needed. "Siguiente paso" goes on with the plan as normal.
- **The question changes the plan** (new information, a gap that needs its own step, a change of scope): update N and say so in one line, for example "Ahora son 8 pasos: añado uno sobre las unidades." Don't explain the new step yet: that comes when they reach it. Use the new total from then on.
- **"I don't get it" in their own words** ("no lo pillo", "¿eh?"): treat it like the No lo entiendo button. Pick **one** clear angle rather than stacking two or three: piling explanations on is what lost them in the first place.
- **"Go back", "show step 2 again":** show that step again.
- **"Give me the rest", "all at once":** respect it. Show the remaining steps together, as compact as you can, and leave the step-by-step rhythm.
- **"Faster", "skip the basics":** merge the remaining steps and announce the new N.
- **A new, unrelated request:** answer it normally. The walkthrough is over unless they come back to it.

## 6. The last step

The last step has the indicator ("Paso N de N") and its content, then a very brief summary on its own line that starts with **Resumen:** (translated: "**Summary:**", "**Résumé :**"…): one to three lines that tie the steps together.  If the whole answer is a single step, that step is its own summary, so don't add one.

## 7. Pick the mode: text steps or one card with buttons

Decide at the start of the walkthrough, before step 1:

- **Text steps** (sections 3 to 6) in the Claude desktop app's Code tab, or when you have no visual tool at all (a terminal, the API, Codex, the mobile apps). The person types the reply they want.
- **One card with buttons** in every other case where you have the visual tool (`show_widget` in the Claude apps; if it's listed but not loaded yet, load it first). That covers Cowork and the normal Claude chat on web and desktop. Write the whole walkthrough into **one card** with every step in its three versions, and white buttons that switch the step inside the card. Read `references/card-mode.md` and follow it: it has the template, and how to split explanations of more than 8 steps into parts.

## Examples

`references/examples.md` has short examples of a step 1, a question in the middle, a last step and a one-step answer. Read it if you're unsure about the format.

`references/card-mode.md` is the card template. Read it only when section 7 picks the card.
