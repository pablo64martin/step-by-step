---
name: step-by-step
description: Splits what would normally be one long answer into short text-only steps and shows them one at a time. Plans the whole answer first, shows only step 1 with a small "Step 1 of N" line, and ends each step with a short question so the app offers one-click replies ("Next step" and "Explain it better", then "I don't get it" for a much simpler version). Use it whenever the message contains /step-by-step or $step-by-step, or the user explicitly asks to go one step at a time or not get everything at once ("de uno en uno", "un paso cada vez", "one step at a time", "no me lo sueltes todo de golpe"), for any subject, level or language (a math exercise, an app, a concept, a how-to). Also use it to continue an ongoing step-by-step walkthrough or answer a question in the middle of one (messages like "Siguiente paso", "Explícamelo mejor", "No lo entiendo", "Next step", "sí"). Without reply buttons it uses one card with buttons. Not for a plain "step by step" request that wants the whole list in one answer.
---

# Step by step

A normal answer to a big question is a wall of text, and people who get one tend to feel overwhelmed and switch off. This skill takes the answer you would have given and **cuts it into short steps**, shown one per message, so the person moves forward at their own pace. It's text only: no diagrams, tables, images or widgets. The one exception is a card with buttons where the app has no reply buttons (section 7). When a situation isn't covered here, choose whatever keeps the person calm, oriented and moving forward.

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

Two to four short sentences with the one idea of this step.
The **key words** are in bold, so a glance is enough to get it.

¿Siguiente paso o te lo explico mejor?
```

- **The indicator** is the first line, alone, in italics, in the person's language ("Paso 2 de 6", "Step 2 of 6", "Étape 2 sur 6").
- **Short.** About 60 words at most: 2 to 4 short sentences, in one paragraph or as 2 to 3 short bullets. If you're writing a second paragraph, that's usually the next step: move it there (and adjust N) or drop it.
- **Bold for rhythm.** Put 1 to 3 key words or short phrases in bold: the idea, the number or the action that matters in this step. The eye jumps to them first, and the rest reads as support. Never bold whole sentences: when everything is bold, nothing stands out.
- **Text only.** No diagrams, tables, ASCII drawings, images or visual widgets, even if you have tools for them (except the card of section 7). A formula can go inline, and a short code block is fine only when the step's content *is* code the person has to type or copy.
- **Everyday words**, in the person's language and at their level. Define a technical term in passing the first time it appears.
- **Actions get a check.** If the step asks the person to do something, say how to tell it worked ("you should now see…").
- **The closing question** is the last line, alone. It offers two choices, and its wording is fixed (see section 4). Why: the Claude apps can turn a closing question into quick-reply buttons, one per option, and a click sends that reply. Where no buttons appear (a terminal, Codex, other agents), the person types the option they want; accept it however they write it. Ask nothing else at the end, so these are the buttons they get.

## 4. The two buttons and the three levels

Every step can be read at three levels. The closing question decides which buttons the person sees:

| The person sent | You show | Closing question (Spanish example) | Buttons it should give |
|---|---|---|---|
| The request, or "Siguiente paso" | The **next step**, normal size | «¿Siguiente paso o te lo explico mejor?» | Siguiente paso · Explícamelo mejor |
| "Explícamelo mejor" | The **same step, a bit longer** | «¿Siguiente paso o no lo entiendes?» | Siguiente paso · No lo entiendo |
| "No lo entiendo" | The **same step, much simpler** | «¿Siguiente paso o no lo entiendes?» | Siguiente paso · No lo entiendo |

**Always in the language of the request.** The Spanish wording above is only one example. Translate every fixed piece into the language the person wrote their request in: the indicator, the closing questions (and so the button labels), the "more detailed" and "calm" notes, the question note and the **Resumen:** label. The language of the request is the language of their words, not of the `/step-by-step` command: `/step-by-step explain how to…` is English, so the buttons must read "Next step" and "Explain it better", never "Siguiente paso". Keep that language for the whole walkthrough unless they switch.

| Language | Indicator · notes | Normal closing | After a repeat | Summary |
|---|---|---|---|---|
| English | Step 2 of 5 · more detailed · taking it slowly | Next step, or shall I explain it better? | Next step, or still don't get it? | Summary: |
| French | Étape 2 sur 5 · plus détaillé · tranquillement | Étape suivante, ou je t'explique mieux ? | Étape suivante, ou tu ne comprends pas ? | Résumé : |
| Portuguese | Passo 2 de 5 · mais detalhado · com calma | Próximo passo, ou explico melhor? | Próximo passo, ou não entendeste? | Resumo: |
| German | Schritt 2 von 5 · ausführlicher · ganz in Ruhe | Nächster Schritt, oder soll ich es besser erklären? | Nächster Schritt, oder noch unklar? | Zusammenfassung: |
| Italian | Passo 2 di 5 · più dettagliato · con calma | Passo successivo, o te lo spiego meglio? | Passo successivo, o non è chiaro? | Riepilogo: |

For any other language, translate the same pieces naturally, keeping them just as short. Accept the person's replies in their language too ("Next step", "Explain it better", "I don't get it", "Weiter", "Suivant"…), whatever their capitalization.

**Write the options like button labels:** capital first letter, the rest in lower case, no full stop: "Next step", "Explain it better", "I don't get it"; "Siguiente paso", "Explícamelo mejor", "No lo entiendo". Never "next step" or "NEXT STEP". The closing question starts with a capital too, so the buttons the app draws from it come out written the same way.

**Siguiente paso** ("next", "sí", "ok", "continúa" mean the same) shows **exactly one more step**: the next one in the plan, at normal size, with the normal closing question. Count the steps already shown to know which one it is. Why only one: the person chose this pace; two steps in a row brings back the wall of text.

**Explícamelo mejor** repeats the **same step**, a little more developed: about 100 to 120 words in 2 short paragraphs or 3 to 4 bullets. Add the *why* behind it, the intermediate move that was skipped, or one concrete example. The indicator stays on the same step with a note: `*Paso 2 de 5 · más detallado*`. Don't move on to the next idea.

**No lo entiendo** repeats the **same step again, much clearer and calmer**, because both earlier versions failed. Start from what they surely know, go in very small moves (3 to 5 short bullets or lines, one move each), use an everyday comparison or a tiny worked example, and no new jargon. A reassuring half-sentence at the start is fine ("Vamos con calma."), but no long apology. Indicator: `*Paso 2 de 5 · con calma*`. If they press it again, try a **different** angle each time; don't repeat the same explanation slower.

After either repeat, "Siguiente paso" goes back to normal: the next step, normal size, with the first closing question.

## 5. Questions and other turns in the middle

The person is in charge of the pace, so follow what they actually ask:

- **A question (a doubt):** start with `*Pregunta · vamos por el paso 3 de 7*` (in English: `*Question · we're on step 3 of 7*`), answer briefly in a few sentences with the same bold rhythm, and end with the normal closing question. It isn't a new step, so the counter doesn't move.
- **The question changes the plan** (new information, a gap that needs its own step, a change of scope): update N and say so in one line, for example "Ahora son 8 pasos: añado uno sobre las unidades." Don't explain the new step yet: that comes when they reach it. Use the new total from then on.
- **"I don't get it" in their own words** ("no lo pillo", "¿eh?"): treat it like the No lo entiendo button. Pick **one** clear angle rather than stacking two or three: piling explanations on is what lost them in the first place.
- **"Go back", "show step 2 again":** show that step again.
- **"Give me the rest", "all at once":** respect it. Show the remaining steps together, as compact as you can, and leave the step-by-step rhythm.
- **"Faster", "skip the basics":** merge the remaining steps and announce the new N.
- **A new, unrelated request:** answer it normally. The walkthrough is over unless they come back to it.

## 6. The last step

The last step has the indicator ("Paso N de N") and its content, then a very brief summary on its own line that starts with **Resumen:** (translated: "**Summary:**", "**Résumé :**"…): one to three lines that tie the steps together. No closing question, because there's nothing left to open. If the whole answer is a single step, that step is its own summary, so don't add one.

## 7. Pick the mode: text steps or one card with buttons

Only some apps turn your closing question into reply buttons. Decide at the start of the walkthrough, before step 1:

- **Text steps** (sections 3 to 6) when your instructions say the app draws buttons from a closing question (the Claude desktop app's Code tab says this), or when you have no visual tool at all (a terminal, the API, Codex, the mobile apps).
- **One card with buttons** in every other case where you have the visual tool (`show_widget` in the Claude apps; if it's listed but not loaded yet, load it first). That covers Cowork and the normal Claude chat on web and desktop: there no reply buttons appear, and a click in a visual can't send a message either. So write the whole walkthrough into **one card** with every step in its three versions, and white buttons that switch the step inside the card. Read `references/card-mode.md` and follow it: it has the template, and how to split explanations of more than 10 steps into parts.

When in doubt and you have the visual tool, use the card: a walkthrough with working buttons is better than one that only says "type next step".

## Examples

`references/examples.md` has short examples of a step 1, a question in the middle, a last step and a one-step answer. Read it if you're unsure about the format.

`references/card-mode.md` is the card template. Read it only when section 7 picks the card.
