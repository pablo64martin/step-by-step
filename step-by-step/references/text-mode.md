# Text mode

Use this mode when there's no tool for inline visuals with clickable buttons: the API, a terminal, a chat app without the tool, or a client where the visuals won't render. The rhythm doesn't change: one step per message, a visible indicator, and a clear way to continue.

## The layout of a step

```
*Paso 2 de 6*

[the visual: a small table, a text diagram, a formula]

A few short sentences in one paragraph (about 60 words): what the visual doesn't say.

→ Escribe «siguiente» para ver el paso 3.
```

- **The indicator** is the first line, alone, in italics. Italics are the quietest style that renders the same everywhere: chat apps, terminals and plain text. Write it in the person's language.
- **The continue line** is the last line, always worded the same way, in the person's language ("→ Type *next* to see step 3."). Accept any message that means "go on", not just the exact word.
- **The last step** has no continue line. It ends with the short summary.
- **After a question:** start with `*Pregunta · vamos por el paso 3 de 6*`, answer briefly, and end with the continue line for the step that comes next.

## Visuals in text

The same goal as in visual mode: the person should *see* the idea before reading about it. Only the tools change.

**Text diagrams.** Put them in a code block so the alignment holds. Keep every line **32 characters or fewer** (a phone shows about that much of a code block before wrapping or scrolling sideways) and flow top to bottom, not left to right.

```
  4 g de H₂
      │  ÷ 2 g/mol
      ▼
  2 mol de H₂
      │  1 : 1 (reacción)
      ▼
  2 mol de H₂O
```

**Tables.** At most three columns, with short cells. Good for knowns and unknowns, before and after, or comparing options.

| Sabemos | Buscamos |
|---|---|
| 4 g de H₂ | g de H₂O |

**Formulas.** If the interface renders math (Claude's chat apps render LaTeX), use LaTeX. In a terminal or plain text, use Unicode: x², √, ≤, ·, →, ½, π. Highlight what changed with a marker at the end of the line:

```
x² − 4x + 3 = x − 1
x² − 5x + 4 = 0      ← todo a un lado
```

**Before and after.** Two short labelled blocks, or a two-column table.

**Code.** Use a normal fenced code block with the language name, keep it short, and show only the lines that matter to this step.

**Icons and emoji.** One or two that carry meaning (✓ ✗ ⚠), never as decoration.

## Asking for missing information

Ask in plain text: short questions, no indicator, no continue line. Once they answer, start with step 1.
