# Conversation so far (Claude.ai web chat, desktop)

**User:** /step-by-step Calcula el área encerrada entre f(x) = x² − 4x + 3 y g(x) = x − 1

**Assistant:**
Nos piden el área de la zona que queda entre dos curvas: una parábola, $f(x) = x^2 - 4x + 3$, y una recta, $g(x) = x - 1$. El método: ver dónde se cortan, saber cuál va por arriba e integrar la diferencia entre esos puntos.

[Step card rendered with show_widget: small grey indicator "Paso 1 de 5" · sketch of the parabola and the line with the enclosed region shaded · white button "Mostrar siguiente paso" that sends "Mostrar paso 2 de 5"]

Pulsa el botón o escribe «siguiente» para continuar.

**User:** Mostrar paso 2 de 5

**Assistant:**
Las curvas se cortan donde valen lo mismo. Igualamos y pasamos todo a un lado:

$$x^2 - 4x + 3 = x - 1 \;\Rightarrow\; x^2 - 5x + 4 = 0 \;\Rightarrow\; x = 1,\; x = 4$$

Esos son los límites de la zona.

[Step card: indicator "Paso 2 de 5" · the same sketch with the two cut points x = 1 and x = 4 marked · white button "Mostrar siguiente paso" that sends "Mostrar paso 3 de 5"]

**User:** Mostrar paso 3 de 5

**Assistant:**
Entre 1 y 4, probamos un punto cualquiera, por ejemplo x = 2: $f(2) = -1$ y $g(2) = 1$. La recta queda por encima de la parábola en todo ese tramo.

[Step card: indicator "Paso 3 de 5" · sketch with the line highlighted above the parabola between x = 1 and x = 4, and the test point x = 2 marked · white button "Mostrar siguiente paso" that sends "Mostrar paso 4 de 5"]

**User:** Mostrar paso 4 de 5

**Assistant:**
El área es la integral de "la de arriba menos la de abajo" entre los dos cortes:

$$A = \int_1^4 \big(g(x) - f(x)\big)\,dx = \int_1^4 \left(-x^2 + 5x - 4\right)dx$$

[Step card: indicator "Paso 4 de 5" · the shaded region with a thin vertical strip of height g − f drawn inside it · white button "Mostrar siguiente paso" that sends "Mostrar paso 5 de 5"]
