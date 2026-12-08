# Card mode (apps without reply buttons)

In Cowork and the Claude chat no reply buttons appear and a click in a visual can't send a message, so the walkthrough lives in **one card** that already holds every step, and its buttons switch what it shows.

## Writing it

1. Plan the answer and fix N (SKILL.md section 1). Ask for missing information first, in chat text. Call the visual tool's `read_me` once if you haven't yet.
2. For **every** step write four versions, each airy (short `<p>`, `<ul>` for three or more things, the example in its own `<p>`):
   - **normal**: 100 to 180 words, 2 to 5 bold phrases
   - **más detallado**: 180 to 250 words, more reasoning or another example
   - **simplificado 1** and **simplificado 2**: 4 to 6 tiny bullets each, no jargon, from **two different angles** (an everyday comparison, a tiny example with real numbers)
   The last step's versions end with the **Resumen:** line.
3. HTML only: `<p>`, `<ul>`/`<ol>`/`<li>` (no trailing commas), `<b>`, `<i>`, `<code>`, `<blockquote>`, `<h4>`, `<s>`, meaningful emoji. Math in Unicode (x², √, ∫), since LaTeX doesn't render there.
4. **Up to 6 steps per card.** With more, split the plan into parts of up to 6 ("Parte 1 de 2: …"); the indicator still counts over the whole plan ("Paso 9 de 12"). Set `L.partEnd` on a part that isn't the last; when they type *siguiente parte*, write the next card.

## Around the card

- **Before it**, one short line in chat: «Usa los botones de la tarjeta para avanzar a tu ritmo.» Nothing else.
- **"No lo entiendo" typed in chat** (the card's versions ran out): explain that step again in chat text, clearer and from an angle the card didn't use. Start with `*Paso 3 de 5 · simplificado*` and end with «¿Lo ves ahora? Si no, escribe *sigo sin entenderlo* y lo intento de otra forma.» No limit, a new angle each time.
- **A question typed in chat**: answer it short in chat text, starting with `*Pregunta*` and ending with «Sigue con la tarjeta cuando quieras.» No new card.
- **"Dámelo todo"**: every step in chat text, compact, no card. **A plan change**: say it in one line and write a new card from the step they were on.

## The card

Fill in `steps` (`[normal, más detallado, simplificado 1, simplificado 2]` per step, HTML strings) and translate **every label in `L`** into the request's language (`references/languages.md`); in English the buttons read "Next step", "Last step", "Explain it better", "I don't get it". Keep the rest of the template as it is.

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
 ["<p>normal</p>","<p>más detallado</p>","<ul><li>simplificado 1</li></ul>","<ul><li>simplificado 2</li></ul>"]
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

- `FIRST` is the card's first step number and `TOTAL` is N for the whole plan. `L.partEnd` stays empty on the last card; otherwise it's the «Escribe *siguiente parte* en el chat para continuar.» line in `<p>`.
- **"No lo entiendo" never stops working**: it cycles through the simplified versions and, from the second round on, adds the `L.chat` line, which points to the chat for yet another explanation.
- Buttons stay white with dark text, at least 44 px tall, and never call `sendPrompt`.
- Escape `"` inside a step's text as `\"`; no other backslashes in the strings.
