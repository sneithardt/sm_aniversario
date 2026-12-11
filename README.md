# Un golazo · página del primer aniversario

Regalo para Mati por nuestro primer año de novios (1/1/2027).

Toda la página está en un solo archivo, `index.html`: el diseño (CSS), el contenido (HTML) y lo que se mueve (JavaScript). No necesita instalar nada. Para verla, abrí `index.html` con doble clic y se abre en el navegador.

## Cómo está organizado `index.html`

El archivo va de arriba hacia abajo en el mismo orden en que se ve la página. Cada sección tiene su `<style>` (cómo se ve) y después su HTML (qué dice). Todo el JavaScript está al final, dentro de `<script>`.

| Sección | Cómo encontrarla (buscá con Ctrl+F) |
|---|---|
| Portada con la pregunta | `id="lock"` |
| Contador del noviazgo | `class="band hero"` |
| Nuestra historia (4 capítulos) | `id="historia"` |
| El cielo de esa noche | `id="sky"` (y en el script, `El cielo del 12/4/2025`) |
| Diario "El día que me anime" | `id="diario"` (los textos están en `const notes=`) |
| Wrapped | `id="wrapped"` |
| Nuestros lugares (mapas) | `id="lugares"` |
| Top 10 | `id="top10"` (mi lista está en `const herTop=`) |

## Cambios frecuentes

**Agregar o corregir un día del diario.** Buscá `const notes=[`. Cada día es una línea así:

```js
["2025-12-24","estuviste todo el día conmigo, ...", "key"],
```

- Primero va la fecha, entre comillas, en formato `AAAA-MM-DD`.
- Después va el texto, entre comillas. Si el texto lleva comillas adentro, usá `\"`.
- El tercer valor es opcional: `"key"` pinta el día de dorado (especial) y `"goal"` lo pinta de azul (el golazo).
- Cada línea termina con una coma, menos la última de la lista.
- Las líneas van en orden de fecha, porque las flechas del diario siguen ese orden.

**Cambiar la hora de un contador.** Buscá `data-since=`. El valor es fecha + hora + zona horaria. Por ejemplo, `2025-04-12T03:00:00-03:00` es el 12/4/2025 a las 3:00, hora de Argentina.

**Agregar una tarjeta al Wrapped.** Dentro de `id="wrapped"`, copiá un bloque `<div class="card c1">…</div>` completo y pegalo donde quieras que aparezca:

- `c1` es azul y `c2` es dorado. Conviene alternarlos.
- Si la tarjeta tiene un número que sube animado, poné `<div class="big" data-n="672">0</div>`: el número va en `data-n`.

**Cambiar mi top 10.** Buscá `const herTop=[` y escribí cada momento entre comillas, separados por coma, en orden.

**Cambiar la respuesta de la portada.** Buscá `includes("golazo")`. La página acepta cualquier respuesta que contenga esa palabra, sin importar mayúsculas ni tildes.

## Cosas a tener en cuenta

- La pregunta de la portada se responde una sola vez por navegador, porque la página lo recuerda. Para volver a verla, abrí la página en una ventana privada.
- El botón "Vista previa: completar con ejemplo" del top 10 es solo para probar. Hay que sacarlo antes de regalarla.
- Por ahora, la lista del top 10 que escribe Mati se guarda solo en su navegador.
- Los mapas están dibujados a mano (SVG), no son mapas reales, porque la página no carga contenido de internet.

## Pendientes

- Los 12 meses: poemas, preguntas, fotos y canciones.
- Recetario de comidas.
- Más tarjetas del Wrapped: fiestas, flores, fotos.
- Vales y cierre.
- Brasil (después del 27/12).
