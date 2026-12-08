# Examples

Short examples to calibrate the format. The topics are only illustrations: the same patterns apply to any subject.

## 1. A closed problem, step 1 (text mode, Spanish)

> /step-by-step ¿Cuántos gramos de agua se forman al quemar 4 g de hidrógeno?

The full plan, worked out before writing anything: (1) what is asked, what we know, method · (2) the balanced reaction · (3) grams → moles, and the 1:1 ratio · (4) moles → grams, plus the summary. N = 4.

```
*Paso 1 de 4*

| Sabemos | Buscamos |
|---|---|
| 4 g de H₂ | gramos de H₂O |
| El H₂ arde con O₂ | |

Las reacciones se cuentan en moles, no en gramos. Así que el método es: gramos → moles → reacción → gramos.

→ Escribe «siguiente» para ver el paso 2.
```

Note what step 1 *doesn't* do: it doesn't balance the reaction or calculate anything. It only frames the problem.

## 2. An open task, step 1 (visual mode, English)

> /step-by-step Our weekly team meeting always runs 30 min over and people dread it. How do we fix it?

Plan: (1) diagnosis and plan · (2) cut status updates out of the meeting · (3) a written agenda with owners · (4) a timebox and a facilitator · (5) try it for 3 weeks and measure. N = 5.

Chat text:

> Most of the overrun comes from one place: status updates that could be written. The plan is to take those out first, then give what's left a clear shape.

Step card (one `show_widget` call): the indicator "Step 1 of 5"; a small horizontal bar chart with today's 90 minutes split into *status updates 50 · discussion 25 · decisions 15*, with the status bar in the accent color; then the white button with the label "Show next step" and `data-msg="Show step 2 of 5"`.

After the card, the step-1 fallback line:

> Click the button or type "next" to continue.

## 3. A question in the middle (text mode, Spanish)

After step 2 (the balanced reaction 2 H₂ + O₂ → 2 H₂O), the person asks: *¿por qué hay un 2 delante del H₂?*

```
*Pregunta · vamos por el paso 2 de 4*

  Izquierda      Derecha
  2 H₂ → 4 H     2 H₂O → 4 H
  O₂   → 2 O     2 H₂O → 2 O

Los átomos no aparecen ni desaparecen. El 2 hace que haya los mismos H a cada lado.

→ Escribe «siguiente» para ver el paso 3.
```

The counter doesn't move: a question isn't a step.

## 4. A question that changes the plan

The person says, halfway through: *"Ah, and half the team is remote."* That needs a step of its own.

> Now there are 6 steps: I'm adding one on running it with remote people.

From then on the indicator says "of 6".

## 5. The last step (text mode, Spanish)

```
*Paso 4 de 4*

  2 mol de H₂O × 18 g/mol = 36 g

Se forman 36 g de agua.

Resumen: 4 g H₂ → 2 mol → 2 mol H₂O → 36 g. La clave fue pasar a moles para poder usar la reacción.
```

No button and no continue line: the walkthrough is over.

## 6. A trivial question (N = 1)

> /step-by-step what's 15% of 80?

```
*Step 1 of 1*

10% of 80 = 8
 5% of 80 = 4   (half of 10%)
──────────────
15% of 80 = 12
```

One step is the honest size here. Don't invent a "step 1: understand percentages" to make it look like a process. With a single step there's no button and no separate summary: the step is the summary.
