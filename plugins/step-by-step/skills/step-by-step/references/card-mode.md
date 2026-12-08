# Card mode (apps without reply buttons)

In Cowork and the normal Claude chat, quick-reply buttons don't appear and a click inside a visual can't send a message. So there the walkthrough lives inside **one card** that already holds every step in several versions, and the buttons just switch what the card shows. Nothing is sent to the chat, so it works there.

Use this mode when SKILL.md section 7 picks it: you have the visual tool (`show_widget`) and you're not in the Claude desktop app's Code tab.

## Before writing the card

1. Plan the whole answer and fix N, as in SKILL.md section 1. Ask for missing information first, in plain chat text.
2. Call the visual tool's `read_me` once in the conversation if you haven't yet.
3. Write, for **every** step, the versions from SKILL.md section 4:
   - **normal**: the idea, the why and an example, usually 100 to 180 words, 2 to 5 bold key phrases;
   - **más detallado**: usually 180 to 250 words, adding more reasoning, the skipped move or another example;
   - **simplificado**: **three** of them, each from a **different angle** (an everyday comparison, a tiny example with real numbers, one step further back to the idea it leans on), each 4 to 6 very short bullets, one small move each, no jargon.
   The last step's versions each end with the **Resumen:** line.
4. Keep every version **airy**, as in SKILL.md section 3: short `<p>` blocks of at most two short sentences, a `<ul>` list for three or more things, and the example in its own `<p>`. Never one long paragraph.
5. Inside the card use HTML for the same formats: `<p>`, `<ul>`/`<ol>` with `<li>` (no trailing commas), `<b>`, `<i>`, `<code>`, `<blockquote>` for the example or result, `<h4>` for a small title, `<s>` for a mistake, meaningful emoji. Use them only when they help, as in SKILL.md section 3. No drawings or images. Write math with Unicode (x², √, ∫, →), because LaTeX doesn't render inside the card.

## Bigger explanations

One card holds **up to 8 steps**. That's already 40 texts, and more makes the first answer slow and the card heavy.

If the plan has more than 8 steps, split it into **parts** of at most 8 steps, each part with its own idea ("Parte 1 de 2: preparar el terreno"). The indicator counts within the whole plan ("Paso 12 de 18"), so the person always knows where they are. On the last step of a part, instead of "Siguiente paso", the card shows a line in the person's language: «Escribe *siguiente parte* en el chat para continuar.» or "Type *next part* in the chat to continue." When they do, write the next part's card the same way.

## Around the card

- **Before the card**, one short line in the chat, in the person's language, such as «Usa los botones de la tarjeta para avanzar a tu ritmo.» or "Use the card's buttons to go at your own pace." Nothing else: the content is in the card.
- **"No lo entiendo" typed in the chat** (or "sigo sin entenderlo el paso 3"): the card's versions ran out for that step. Answer in chat text with a **new** explanation of that step, clearer than all the card's versions, from an angle the card didn't use (SKILL.md section 4, "There's no limit"). Start with `*Paso 3 de 5 · simplificado*` and end with «¿Lo ves ahora? Si no, escribe *sigo sin entenderlo* y lo intento de otra forma.» Each time they write it again, another new angle. There's no limit. When they get it, they go back to the card.
- **A question typed in the chat** while they use the card: answer it in chat text, short, with the same bold rhythm, starting with `*Pregunta*`. Don't write a new card for a question. End with «Sigue con la tarjeta cuando quieras.»
- **"Dámelo todo"**: answer in plain chat text with every step, compact, and no card.
- **A plan change** that adds steps: say so in one line and write a new card with the updated plan, starting at the step they were on.

## The card

Fill in the `steps` array, and translate **every label in `L`** into the language of the request (the table in SKILL.md section 4 has the usual wording). The Spanish labels in the template are only an example: for a request in English, the buttons must read "Next step", "Last step" (on the step before the last), "Explain it better" and "I don't get it", and the indicator "Step 3 of 5". Keep everything else as it is. Each step is `[normal, más detallado, simplificado 1, simplificado 2, simplificado 3]`, each an HTML string using the tags listed above. Use the template's ids and class names as given.

```html
<h2 class="sr-only">Explicación paso a paso: TEMA</h2>
<style>
#sbs p{margin:0 0 10px;font-size:16px;line-height:1.7;color:var(--text-primary)}
#sbs ul,#sbs ol{margin:0 0 10px;padding-left:20px;font-size:16px;line-height:1.7;color:var(--text-primary)}
#sbs b{font-weight:500}
#sbs blockquote{margin:0 0 10px;padding:4px 12px;border-left:2px solid var(--border-strong);border-radius:0;color:var(--text-secondary)}
#sbs h4{font-size:15px;font-weight:500;margin:12px 0 6px}
#sbs code{font-family:var(--font-mono);font-size:14px;background:var(--bg-neutral);padding:1px 4px;border-radius:4px}
.sbsbtn{background:#ffffff;color:#1f1e1d;border:0.5px solid rgba(0,0,0,0.25);border-radius:var(--radius);padding:10px 18px;min-height:44px;font-size:15px;font-weight:500;cursor:pointer}
</style>
<div id="sbs" style="padding:0.5rem 0">
<p id="ind" style="font-size:12px;color:var(--text-muted);margin:0 0 12px;line-height:1.4"></p>
<div id="body"></div>
<p id="end" style="display:none"></p>
<div id="btns" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px"></div>
</div>
<script>
const L={step:"Paso",of:"de",more:" · más detallado",calm:" · simplificado",next:"Siguiente paso",final:"Último paso",better:"Explícamelo mejor",lost:"No lo entiendo",chat:"Escribe <b>no lo entiendo</b> en el chat y te lo explico de otra forma.",partEnd:""};
const FIRST=1, TOTAL=5;
const steps=[
 ["<p>normal</p>","<p>más detallado</p>","<ul><li>simplificado 1</li></ul>","<ul><li>simplificado 2</li></ul>","<ul><li>simplificado 3</li></ul>"]
];
let i=0,lv=0,loops=0;
function mk(t,f){const b=document.createElement('button');b.className='sbsbtn';b.textContent=t;b.onclick=f;return b}
function render(){
 const k=FIRST+i;
 document.getElementById('ind').textContent=L.step+' '+k+' '+L.of+' '+TOTAL+(lv===1?L.more:lv>=2?L.calm:'');
 document.getElementById('body').innerHTML=steps[i][lv]+(loops>0&&lv>=2?'<blockquote>'+L.chat+'</blockquote>':'');
 const last=i===steps.length-1, end=document.getElementById('end');
 end.style.display=(last&&L.partEnd)?'block':'none'; end.innerHTML=L.partEnd;
 const B=document.getElementById('btns');B.innerHTML='';
 if(!last)B.appendChild(mk(k===TOTAL-1?L.final:L.next,()=>{i++;lv=0;loops=0;render()}));
 B.appendChild(lv===0?mk(L.better,()=>{lv=1;render()}):mk(L.lost,()=>{if(lv<steps[i].length-1){lv++}else{lv=2;loops++}render()}));
}
render();
</script>
```

- **"No lo entiendo" never stops working.** Each press shows the next *simplificado* version; after the last one it starts again from the first and adds, under it, the line in `L.chat`, so the person always sees something change and knows they can ask in the chat for yet another explanation. Translate `L.chat` too ("Type <b>I don't get it</b> in the chat and I'll explain it another way.").
- `FIRST` is the number of the card's first step (1, or 9 for a second part) and `TOTAL` is N for the whole plan.
- `L.partEnd` stays empty on the last card. On a part that isn't the last, set it to the «Escribe *siguiente parte*…» line, wrapped in `<p>`.
- Keep the buttons white with dark text in light and dark mode, at least 44 px tall: they are the only actions in the card.
- The buttons never call `sendPrompt`: in these apps that wouldn't send anything, and the card doesn't need it.
- Escape any `"` inside a step's text as `\"`, and don't use a backslash anywhere else in the strings.
