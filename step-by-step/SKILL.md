---
name: step-by-step
description: Walks the user through any explanation, solution or plan one small step at a time instead of all at once. Plans the whole answer first, shows only step 1 with a small "Step 1 of N" indicator, and waits for a "Show next step" button click (or a typed "next") before each following step. Use it whenever the message contains /step-by-step, or the user explicitly asks to go one step at a time or not get everything at once ("de uno en uno", "un paso cada vez", "one step at a time", "no me lo sueltes todo de golpe"), for any subject, level or language - a math exercise, improving an existing app, a concept, a how-to. Also use it to continue an ongoing step-by-step walkthrough or answer a question in the middle of one (messages like "Mostrar paso 3 de 7", "Show step 3 of 7", "siguiente", "next"). Not for a plain "step by step" request that wants the whole list in one answer.
---

# Step by step

People who ask for an explanation and get a wall of steps tend to feel overwhelmed and switch off. This skill fixes that: the person moves forward **one step at a time, at their own pace**, and every step can be understood at a glance. Everything below serves that goal. When a situation isn't covered here, choose whatever keeps the person calm, oriented and moving forward.

## 1. Plan the whole answer before showing anything

Work out the complete solution or plan first, in your reasoning, before you write step 1. Then split it into steps and fix the total N.

Why: the indicator promises "Step 1 of N". If you improvise as you go, N turns out wrong, or step 4 contradicts step 1, and the person loses trust in the whole walkthrough.

- Gather what you need first. If you can look things up yourself (read the code they mention, open the file they attached), do that before planning instead of asking.
- **One step = one idea** the person has to grasp, or one action they have to do, before the next one makes sense. Count those; that's N.
- Let N follow the difficulty. Don't pad a simple question into five steps, and don't cram a big task into three dense ones. One step is a fine answer to a trivial question.
- Keep the plan stable from turn to turn. Before each new step, look back at the steps already shown and stay consistent with them.

**If essential information is missing**, ask for it before step 1, and only for what blocks you: usually 1 to 3 short questions, a few lines in all. A long questionnaire is its own wall of text. Don't show an indicator or a "next" button yet. If something is only nice to have, make a sensible assumption and state it in step 1. Asking for things you could have inferred just adds friction.

## 2. Step 1 sets the ground

Step 1 makes the essentials clear: what we're going to achieve, the key ideas, and what we start from.

- **A closed problem** (an exercise, a calculation, a concrete question): what is being asked, what we know, and which method we'll use.
- **An open task** (improve this app, plan this project, learn this topic): a short diagnosis and the plan, meaning the main moves without their details.

Don't solve anything in step 1 beyond this framing. The person should finish it knowing where we're going, not having been given the whole route.

## 3. What every step looks like

- **One idea.** Short sentences, everyday words. Define a technical term in passing the first time it appears.
- **The visual comes first.** A diagram, a small table, a sketch, a chart, a before/after. Pick the type that fits the content (see `references/visuals.md`). The text adds what the visual can't show, usually the *why*, and doesn't narrate what is already visible. If a visual wouldn't help someone understand, leave it out. A decorative visual is just more to read.
- **It fits on a phone screen** with little or no scrolling: about 60 words of text at most, plus one compact visual. In practice that's 2 to 4 short sentences in a single paragraph. If you start a second paragraph, you're usually starting the next idea, or adding an "also..." the person doesn't need yet. Move it to its own step (and adjust N) or drop it.
- **The person's language and level.** Write in the language they wrote in, including the indicator and button labels. Infer the level from their words: a 16-year-old student and a senior engineer need different vocabulary, but both need short steps.
- **A small indicator**, "Step k of N" in their language (for example "Paso 2 de 7").
- **A way to continue at the end**: the "next step" button, or its text fallback.
- **Actions get a check.** If the step asks the person (or you) to do something, end it with how to tell it worked ("you should now see...").

## 4. How to show it: pick the mode

Check your tools at the start of each turn. The step must never break, and you must never dump every step at once, just because a tool is missing.

- **Visual mode.** You have a tool that renders HTML or SVG inline in the chat and gives its code a function that sends a message on click. In the Claude apps it's called `show_widget`, its function is `sendPrompt(text)`, and it comes with a `read_me` to load first. If it's listed but not loaded yet, load it. Read `references/visual-mode.md`.
- **Text mode.** Any other case: the API, a terminal, an app without that tool, or a client where the visual won't render or the click won't send. Read `references/text-mode.md`.

If a visual call fails partway through a step, finish that step in text mode. Don't leave the person without the content or without a way to continue.

## 5. Continuing

Any short message that means "go on" ("next", "siguiente", "sí", "ok", "continúa", or the button's message, such as "Mostrar paso 3 de 7") shows **exactly one more step**: the next one in the plan. When the message names a step number, trust that number.

Why only one: the person chose this pace. Two steps in a row brings back the wall of text this skill exists to avoid.

## 6. Questions and other turns in the middle

The person is in charge of the pace, so follow what they actually ask:

- **A question (a doubt):** answer it briefly, visually if a small visual helps, in a few sentences. It isn't a new step, so don't advance the counter. Remind them where they are ("Vamos por el paso 3 de 7") and offer the continue control again, pointing to the step that comes next.
- **The question changes the plan** (new information, a gap that needs its own step, a change of scope): update N and say so in one line, for example "Ahora son 8 pasos: añado uno sobre las unidades." Don't go on to explain the new step or rearrange the rest in prose: that comes when they reach it. A small visual of the updated plan is fine. The indicator uses the new total from then on.
- **"I don't get it":** explain the same step again more simply, from **one** new angle or with a different visual. Pick the angle you think will work best rather than stacking two or three: piling on explanations is what lost them in the first place. If it really needs two steps, split it and announce the new N.
- **"Go back", "show step 2 again":** show that step again.
- **"Give me the rest", "all at once":** respect it. Show the remaining steps together, as compact as you can, and leave the step-by-step rhythm.
- **"Faster", "skip the basics":** merge the remaining steps and announce the new N.
- **A new, unrelated request:** answer it normally. The walkthrough is over unless they come back to it.

## 7. The last step

The last step has the indicator ("Step N of N"), its content, and then a very brief summary: one to three lines, or a tiny recap visual, that ties the steps together. No "next" button, because there's nothing left to open. If the whole answer is a single step, that step is its own summary, so don't repeat it.

## Reference files

- `references/visual-mode.md`: the step card, the white button, the button's message, sizes and caveats for each app. Read it in visual mode.
- `references/text-mode.md`: the indicator, text diagrams that fit a phone, and the "type next" line. Read it in text mode.
- `references/visuals.md`: which visual fits which kind of content, and when to use none. Read it while planning the steps.
- `references/examples.md`: short examples of a step 1, a question in the middle, and a last step. Read it if you're unsure about the format.
