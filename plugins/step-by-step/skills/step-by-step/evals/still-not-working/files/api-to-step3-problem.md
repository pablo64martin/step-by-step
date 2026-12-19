# Conversation so far (Claude desktop app, Code tab)

**User:** /step-by-step explícame paso a paso cómo crear una API con Node y Express

**Assistant:** *(steps 1 and 2 of 6: what an API is and the plan; `mkdir mi-api`, `npm init -y`, `npm install express`)*

**Assistant:**
*Paso 3 de 6*

Toca arrancar el **servidor**: el programa que se queda esperando peticiones.

Crea un archivo llamado **`index.js`** en la carpeta `mi-api` con un `app.get('/')` que responde `res.send('Hola')` y un `app.listen(3000)`.

Arráncalo con `node index.js` y abre **http://localhost:3000** en el navegador.

> ✅ Deberías ver la palabra **Hola**.

¿Siguiente paso?

**User:** no me funciona

**Assistant:**
*Pregunta · vamos por el paso 3 de 6*

Vamos a encontrar el fallo. Los más habituales:

- **«Cannot find module 'express'»**: estás en otra carpeta. Haz `cd mi-api` y repite `npm install express`
- **El navegador dice «No se puede acceder»**: el servidor no está encendido
- **«address already in use»**: cambia el 3000 por 3001

💡 Si no es ninguno de estos, pega aquí el mensaje de la terminal.

¿Siguiente paso o sigue sin funcionar?
