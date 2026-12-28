# Un golazo · página del primer aniversario

Regalo para Mati por nuestro primer año de novios (1/1/2027).

No necesita instalar nada. Para verla, abrí `index.html` con doble clic y se abre en el navegador.

## Los archivos

| Archivo | Qué tiene | ¿Cuándo lo toco? |
|---|---|---|
| `datos.js` | Los contadores, los días del diario, los poemas de cada mes y mi top 10 | Para cambiar o agregar contenido. Es el que más vas a usar. |
| `index.html` | Los textos fijos: la historia, las tarjetas del Wrapped, los lugares, el cielo | Para cambiar un texto o sumar una tarjeta |
| `estilos.css` | Cómo se ve: colores, tipografías, tamaños | Para cambiar el diseño |
| `script.js` | La lógica: contadores, calendario, mapa del cielo, top 10 | Casi nunca |

`index.html` carga los otros tres:

- `<link rel="stylesheet" href="estilos.css">`, en el `<head>`, trae el diseño.
- `<script src="datos.js">` y `<script src="script.js">`, al final del `<body>`, traen los datos y la lógica.

El orden importa: `datos.js` va primero porque `script.js` usa la variable `DATOS` que se define ahí.

## Cómo se conectan los datos con la página

En `index.html` los contadores no tienen la fecha escrita: tienen un nombre, por ejemplo `<div class="count" data-contador="noviazgo">`. `script.js` busca ese nombre en `DATOS.contadores` (de `datos.js`) y calcula el tiempo desde esa fecha. Así, para cambiar una fecha se toca un solo lugar.

Con el diario pasa lo mismo: `script.js` recorre `DATOS.diario` y arma el calendario. Agregar un día es agregar una línea en `datos.js`.

## Cambios frecuentes

**Agregar o corregir un día del diario** (`datos.js`, dentro de `diario: [ … ]`):

```js
["2025-12-24", "estuviste todo el día conmigo, ...", "key"],
```

- Primero va la fecha (`AAAA-MM-DD`), después el texto y, opcional, la marca: `"key"` (dorado) o `"goal"` (azul).
- Cada línea termina en coma.
- Mantené el orden por fecha, porque las flechas del diario lo siguen.

**Cambiar la hora de un contador** (`datos.js`, en `contadores`): `"2025-04-12T03:00:00-03:00"` es el 12/4/2025 a las 3:00, hora de Argentina.

**Agregar un poema** (`datos.js`, dentro de `meses: [ … ]`): copiá un bloque `{ mes: …, … },` completo y cambiá el número de mes, el título y el poema. El poema va entre comillas invertidas `` ` `` (backticks), que permiten escribir varias líneas: los saltos de línea se respetan tal cual. Para que el sobre pida una pregunta antes de abrirse, completá `pregunta` y `respuesta`. Las fotos del mes van en `fotos: ["fotos/mes-1.jpg", …]`: dentro de la carta se pasan deslizando.

**Fotos de los roles de canela** (`datos.js`, en `rolesDeCanela`): un bloque `{ foto, fecha, lugar, nota }` por rol. Las fotos van en la carpeta `fotos/` y se nombran con su ruta, por ejemplo `foto: "fotos/rol-1.jpg"`. El número de la tarjeta del Wrapped sale de la cantidad de elementos de la lista (`.length`), así que si agregás un rol, el número sube solo. Con `data-galeria="nombreDeLaLista"` en un botón del HTML se abre la galería de cualquier lista de fotos de `datos.js`.

**Cambiar mi top 10** (`datos.js`, en `topSofi`): un momento por línea, entre comillas, en orden.

**Agregar una tarjeta al Wrapped** (`index.html`, dentro de `id="wrapped"`): copiá un bloque `<div class="card c1">…</div>` completo y pegalo donde quieras.

- `c1` es azul y `c2` es dorado.
- Si la tarjeta tiene un número animado, usá `<div class="big" data-n="672">0</div>`.

**Cambiar la respuesta de la portada** (`script.js`, buscá `includes("golazo")`). Se acepta cualquier respuesta que contenga esa palabra, sin importar mayúsculas ni tildes.

## Si algo deja de funcionar

Casi siempre es una coma o unas comillas en `datos.js`. Abrí la página, apretá F12 y mirá la pestaña **Console**: el error dice el archivo y la línea.

## Cosas a tener en cuenta

- La portada se responde una sola vez por navegador. Para volver a verla, abrí la página en una ventana privada.
- El botón "Vista previa: completar con ejemplo" del top 10 es solo para probar. Hay que sacarlo antes de regalarla.
- Por ahora, el top 10 que escribe Mati se guarda solo en su navegador.

## Pendientes

- Los 12 meses: faltan los poemas de enero a agosto, y las preguntas, fotos y canciones de cada mes.
- Recetario de comidas.
- Más tarjetas del Wrapped: fiestas, flores, fotos.
- Vales y cierre.
- Brasil (después del 27/12).
