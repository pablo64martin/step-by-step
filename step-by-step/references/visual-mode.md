# Visual mode

Use this mode when you have a tool that renders HTML or SVG inline in the chat and gives its code a function that sends a message when clicked. In the Claude apps that's `show_widget` with `sendPrompt(text)`.

## Setup

- Do whatever the tool asks before its first use. In the Claude apps that means calling its `read_me` once per conversation with the modules you need (usually `diagram`, plus `chart` or `interactive` if a step needs them). If your instructions say the person is on a phone and the tool has a mobile option, use it.
- Follow the tool's own design rules: its colors, CSS variables, font sizes, dark mode and accessibility summary. This file only adds what is specific to this skill. Where they clash, this file wins on just two points: the white button and the step's size limits.
- Read what the tool says `sendPrompt` does. Some apps send the message right away; others put it in the message box and the person presses send. Both work. Just don't promise "one click" if it's two.

## The layout of a step

```
[chat text]   a few short sentences in one paragraph (about 60 words),
              plus a formula or code block if the step needs one
[step card]   one show_widget call:
                - small indicator   "Paso 2 de 6"
                - the visual        (if one helps)
                - the white button  "Mostrar siguiente paso"
```

The step's words go in the **chat text**, not in the card. Why: chat text renders formulas and code (with a copy button), can be selected and translated, and stays readable if the card doesn't render, for example when the conversation is reopened on a phone or shared. The card carries only what text can't: the visual, the indicator and the button.

Use **one** widget call per step. Two cards per step is twice the waiting and twice the scrolling.

If a step has neither a visual nor a button (a single-step answer, or a last step with nothing to draw), skip the card. Put the indicator as the first line of the text in italics: `*Paso 1 de 1*`.

## The step card

The card stacks the indicator, the visual and the button. Keep its total height within about 380 px on a phone, with the visual at roughly 260 px at most. That way the chat text and the card together fit on one phone screen.

```html
<h2 class="sr-only">Paso 2 de 6: dónde se cortan las dos curvas</h2>
<p style="font-size:12px;color:var(--text-muted);margin:0 0 12px">Paso 2 de 6</p>

<svg width="100%" viewBox="0 0 380 220" role="img"> ... the visual ... </svg>

<div style="margin-top:16px">
  <button data-msg="Mostrar paso 3 de 6" onclick="sendPrompt(this.dataset.msg)"
    style="background:#ffffff;color:#1f1e1d;border:0.5px solid rgba(0,0,0,0.25);border-radius:var(--radius);padding:10px 20px;min-height:44px;font-size:15px;font-weight:500;cursor:pointer">
    Mostrar siguiente paso
  </button>
</div>
```

Notes on the template:

- **Use the width the tool tells you** for the SVG viewBox (its read_me gives the container width for each platform). 380 here is only the phone value.
- **The indicator** is 12 px and muted: present, but it doesn't compete with the content. Write it in the person's language ("Step 2 of 6", "Étape 2 sur 6").
- **The button is always white**, in light and dark mode, with dark text. It's the one action in the step, and a white button stands out on both backgrounds. This is a deliberate exception to "use CSS variables for colors": the background is fixed, so the text color has to be fixed too. Everything else in the card uses the tool's variables.
- **Label vs. message.** The label says what happens ("Mostrar siguiente paso", "Show next step"). The message it sends names the step it opens ("Mostrar paso 3 de 6", "Show step 3 of 6"). Why: the next turn then knows exactly which step to show, even if it lost track of where it was.
- **`data-msg` + `this.dataset.msg`** keeps apostrophes and quotes in other languages ("Afficher l'étape 3 sur 6") from breaking the JavaScript string. If the message contains a double quote, write it as `&quot;`.
- Use a 44 px minimum height so the button is easy to tap.

### Variations

- **No visual in this step:** the card is just the indicator and the button. They can sit on one row (`display:flex; justify-content:space-between; align-items:center`).
- **After a question:** the indicator says where they are ("Vamos por el paso 3 de 7"). Same white button, same label, and the message opens the step that comes next ("Mostrar paso 4 de 7").
- **The plan changed:** the indicator and the message use the new total.
- **The last step:** indicator, an optional recap visual, and no button.

## Step 1 only: one fallback line

After step 1's card, add one short line of chat text in the person's language, for example:

> Pulsa el botón o escribe «siguiente» para continuar.

Why: on some clients the card doesn't render (some mobile apps, a shared chat) or the click doesn't send anything. This line is the only place the person learns that typing works too. Don't repeat it in later steps: by then they know.

## Missing information

If you have to ask for something before step 1 and the tool offers a form module (`elicitation` in the Claude apps), you can use it for questions with a few clear options. Free-form questions work better as plain text. Either way, no indicator and no "next" button yet.

## Where the button doesn't work

- **Claude web and desktop, in a chat:** the button works. Use this mode.
- **Claude Cowork:** visuals render, but clicking them doesn't send a message yet. Keep the card for the indicator and the visual, leave the button out, and end every step with the text-mode line (`→ Escribe «siguiente» para ver el paso 3.`).
- **Clients where inline visuals don't render** (according to Claude's help pages, the iOS and Android apps): if your instructions say the person is on one of them, use text mode for the whole walkthrough.
- **When in doubt:** the content is already in the chat text and step 1 has the fallback line, so nothing breaks.

If a widget call returns an error, don't retry more than once. Show that step in text mode (indicator line, visual in text, "type next" line) and carry on.
