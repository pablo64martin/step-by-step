# Conversation so far (Claude desktop app, Code tab)

**User:** /step-by-step explícame paso a paso cómo crear una API con Node y Express

**Assistant:** *(steps 1 to 3 of 6: what an API is and the plan; the project with `npm init -y` and `npm install express`; a server in `index.js` with `app.get('/')` answering «Hola» and `app.listen(3000)`)*

**Assistant:**
*Paso 4 de 6*

Ahora la API va a devolver **datos de verdad**. Añade una lista `tareas` en memoria y una ruta `app.get('/tareas', (req, res) => res.json(tareas))`. Reinicia y abre `localhost:3000/tareas`: verás las dos tareas en JSON.

¿Siguiente paso?

**User:** Siguiente paso
