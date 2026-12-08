# Examples

Short examples to calibrate the format. The topics are only illustrations: the same patterns apply to any subject. Notice the layout more than the length: short blocks, lists for several things, the example on its own line.

## 1. A closed problem, step 1 (Spanish)

> /step-by-step ¿Cuántos gramos de agua se forman al quemar 4 g de hidrógeno?

The full plan, worked out before writing anything: (1) what is asked, what we know, method · (2) the balanced reaction · (3) grams → moles, and the 1:1 ratio · (4) moles → grams, plus the summary. N = 4.

```
*Paso 1 de 4*

Queremos saber **cuántos gramos de agua** salen al quemar **4 g de hidrógeno**.

El hidrógeno reacciona con el oxígeno del aire y forma agua. Así que toda el agua sale del hidrógeno que tenemos.

El truco: las reacciones se cuentan en **moles**, no en gramos. Un mol es un «paquete» con siempre el mismo número de partículas, como una docena, pero enorme.

El camino será:
- Pasar los gramos de hidrógeno a **moles**
- Ver en la **reacción ajustada** cuántos moles de agua salen
- Volver a **gramos** al final

¿Siguiente paso?
```

Note what step 1 *doesn't* do: it doesn't balance the reaction or calculate anything. It only frames the problem.

## 2. An open task, step 1 (English)

> /step-by-step Our weekly team meeting always runs 30 min over and people dread it. How do we fix it?

Plan: (1) diagnosis and plan · (2) move status updates out of the meeting · (3) a written agenda with owners · (4) a timebox and a facilitator · (5) try it for 3 weeks and measure. N = 5.

```
*Step 1 of 5*

Most of the overrun comes from one place: **status updates** that could be written down.

When each person reports in turn, half the meeting is people listening to things they could read in two minutes. The real discussion starts late and runs over.

The plan:
- **Take the updates out**, so the meeting only holds what needs people in the room
- Add a **written agenda** with an owner for each item
- Give each topic a **timebox**, with someone keeping time
- **Try it for three weeks** and check that it ends on time

Next step?
```

## 3. A question in the middle (Spanish)

After step 2 (the balanced reaction 2 H₂ + O₂ → 2 H₂O), the person asks: *¿por qué hay un 2 delante del H₂?*

```
*Pregunta · vamos por el paso 2 de 4*

Porque **los átomos no aparecen ni desaparecen**: solo se recolocan.

A la derecha hay 2 H₂O, y cada una lleva 2 átomos de H: en total, **4 H**.

Una molécula de H₂ solo aporta 2, así que hacen falta **dos**: 2 H₂.

¿Siguiente paso o sigues sin entenderlo?
```

The counter doesn't move: a question isn't a step. The closing line after a question offers **Siguiente paso** plus an option adapted to the question: here it was a *why*, so the second button is **Sigo sin entenderlo**. Had it been an error, it would be «¿Siguiente paso o sigue sin funcionar?».

## 4. "Explícamelo mejor", then "No lo entiendo"

Step 2 of the hydrogen problem was the balanced reaction. The person replies **Explícamelo mejor**: the same step, a bit more developed, still airy.

```
*Paso 2 de 4 · más detallado*

En una reacción **los átomos no se crean ni se destruyen**: solo se recolocan.

Por eso hay que **ajustarla**: poner números delante de cada sustancia para que haya los mismos átomos a cada lado. Esos números (coeficientes) no cambian la sustancia, solo cuántas moléculas hay.

Partimos de H₂ + O₂ → H₂O y contamos:
- Oxígeno: 2 a la izquierda, 1 a la derecha. Ponemos **2 H₂O**.
- Ahora el hidrógeno: 2 a la izquierda, 4 a la derecha. Ponemos **2 H₂**.

Resultado:

2 H₂ + O₂ → 2 H₂O   (4 H y 2 O a cada lado)

Esta reacción nos dirá cuántos moles de agua salen de cada mol de hidrógeno.

¿Siguiente paso o sigues sin entenderlo?
```

They reply **No lo entiendo**: the same step again, much simpler and calmer, from something they already know.

```
*Paso 2 de 4 · simplificado*

Vamos con calma, con piezas de LEGO:
- Tienes **4 piezas H** y **2 piezas O**.
- Cada «agua» se hace con **2 H y 1 O**.
- Con lo que tienes salen **2 aguas**, y no sobra ninguna pieza.
- No has perdido ni ganado piezas: solo las has **recolocado**.
- Eso es lo que dice 2 H₂ + O₂ → 2 H₂O: **las piezas de un lado son las mismas que las del otro**.

¿Siguiente paso o sigues sin entenderlo?
```

If they now reply **Siguiente paso**, step 3 comes at normal size.

## 5. A question that changes the plan

The person says, halfway through: *"Ah, and half the team is remote."* That needs a step of its own.

> Now there are 6 steps: I'm adding one on running it with remote people.

From then on the indicator says "of 6".

## 6. The last step (Spanish)

```
*Paso 4 de 4*

Ya sabemos que se forman **2 moles de agua**. Falta pasarlos a gramos.

Un mol de agua pesa **18 g**: 2 g del hidrógeno más 16 g del oxígeno.

2 mol × 18 g/mol = **36 g de agua**

Tiene sentido: el agua pesa más que el hidrógeno del que salió, porque se le suma el oxígeno del aire.

**Resumen:** 4 g de H₂ → 2 mol → 2 mol de H₂O → 36 g. La clave fue pasar a moles para usar la reacción.
```

The summary closes the walkthrough, with no closing line.

## 7. A step that uses a few extra formats (Spanish)

> explícame paso a paso cómo crear una API con Node y Express

Step 3 of 8 creates the first server. It's code the person has to copy, so it uses a code block, inline code for the command, a quote for the result and one warning emoji. Most steps need fewer extras than this.

````
*Paso 3 de 8*

Ahora levantamos un **servidor mínimo**: un programa que se queda esperando peticiones.

Crea un archivo `index.js` con esto:

```js
const express = require('express');
const app = express();

app.get('/', (req, res) => res.send('Hola'));

app.listen(3000);
```

Lo que hace cada parte:
- `app.get` responde cuando alguien visita la dirección `/`
- `app.listen(3000)` abre el **puerto 3000**, la «puerta» por la que llegan las peticiones

Arráncalo con `node index.js` y abre `http://localhost:3000` en el navegador.

> Deberías ver la palabra **Hola**.

⚠️ Si sale «address already in use», otro programa usa ese puerto: cambia el 3000 por 3001.

¿Siguiente paso?
````

## 8. A trivial question (N = 1)

> /step-by-step what's 15% of 80?

```
*Step 1 of 1*

10% of 80 is **8**, and 5% is half of that, **4**.

So 15% of 80 is **12**.
```

One short step is the honest size here: the length guide is for real steps, not for padding. With a single step there's no separate summary and no closing line: the step is the summary.
