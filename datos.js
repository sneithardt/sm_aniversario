// ======================================================
// DATOS DE LA PÁGINA
// Este es el archivo para cambiar contenido sin tocar la lógica.
// Es JavaScript: los textos van entre comillas "…" y cada
// elemento de una lista [ … ] se separa con una coma.
// ======================================================

const DATOS = {

  // ---------- CONTADORES ----------
  // Fecha y hora de cada momento, en formato AAAA-MM-DDTHH:MM:SS-03:00
  // (la T separa fecha de hora; -03:00 es la hora de Argentina).
  // En index.html, cada contador dice qué clave usa: data-contador="noviazgo".
  contadores: {
    noviazgo:     "2026-01-01T08:00:00-03:00",
    nosConocimos: "2025-04-12T03:00:00-03:00",
    reencuentro:  "2025-10-25T03:00:00-03:00",
    primeraCita:  "2025-11-15T21:00:00-03:00",
  },

  // ---------- DIARIO "EL DÍA QUE ME ANIME" ----------
  // Cada día es una lista de 2 o 3 valores:
  //   ["fecha AAAA-MM-DD", "texto", "marca opcional"]
  // Marca: "key" = día especial (dorado), "goal" = el golazo (azul).
  // Si el texto lleva comillas adentro, escribilas como \".
  // Mantené las líneas en orden de fecha.
  diario: [
    ["2025-11-15","tengo pánico de verte porque sé todo lo que me podes generar, pero no puedo negar lo contenta que estoy de animarme y que me animes a hacerlo.","key"],
    ["2025-11-16","hoy te vi y me explotaste el corazón de felicidad, paz y amor."],
    ["2025-11-17","sentí que te amaba desde la primera vez que te miré a los ojos y el día que se nos dio vernos lo confirme."],
    ["2025-11-18","hoy tengo una mezcla de pensamientos. Hoy para mi es muy difícil apostar por amor, pero a su vez no quisiera dejarte ir."],
    ["2025-11-19","me acabo de acostar, pienso en vos y todo lo que se me viene a la cabeza es lindo. Pienso también a en lo contenta que estoy de animarme a conocerte."],
    ["2025-11-20","amo descubrir cada día esa forma de ser tan linda que tenes porque con ella haces que algo tan simple se vuelva especial, cómo parar dos segundos lo que estamos haciendo para irte a la cocina a HACERME UNA ROSA DE PAPEL."],
    ["2025-11-21","tengo dos caminos, salir corriendo o seguir caminando y ver que tan lindo es ese camino. El primer camino no me cierra porque seguro después de una semana estoy con un nudo en la garganta porque estoy haciendo algo en contra de mi voluntad y el segundo me dice que siga, que es por acá."],
    ["2025-11-22","hoy te vi. Pensé que había bajado la espuma después de una semana sin vernos, pero me equivoqué. Cuando bajé me estabas esperando ahí, tan lindo del lado del frente de mi casa. Cruzaste, me miraste, me besaste, me abrazaste y se me paró la vida por un segundito. Pasamos unas horas hermosas juntos y con cada charla, con cada mimo, con cada sonrisa, con cada mirada, con cada beso y con cada abrazo re confirme lo que siento por vos, que te amo.","key"],
    ["2025-11-23","hoy nos besamos el alma con todas nuestras conversaciones. Vos con tus amigos, yo con mis amigas y aún así conectados y disfrutándonos."],
    ["2025-11-24","hoy nos dijimos te quiero por primera vez, pero los dos sabemos que no fue la primera vez. Nos lo dijimos sin decir nada infinidad de veces, incluso cuando nos vimos por primera vez, como te escribí hace unos días.","key"],
    ["2025-11-25","Cuarta cita, te miro a los ojos y me derrito de amor. No se como me va a entrar tanto amor en mi cuerpo, pero haremos que entre porque es de mis cosas preferidas en la vida y vos elevaste aún más esa preferencia con tu amor. Me regalaste una cajita llena de vales, amo todo lo que haces por mi y tu manera de demostrar tu amor."],
    ["2025-11-26","sueño con tener a mi lado a una persona que me de ganas de vivir la vida. Te cuento algo? Hoy me levante con tu alegría, te miro a vos y encuentro todo eso que buscaba. No necesito nada mas."],
    ["2025-11-27","Logras que todo sea más liviano al lado tuyo. Haces que cada segundo con vos sea perfecto."],
    ["2025-11-29","hoy te dije que te amaba, no aguanté.","key"],
    ["2025-11-30","hoy tengo que decirte gracias por quedarte, aún cuando todavía estoy aprendiendo a sentirme a salvo en una relación."],
    ["2025-12-07","hoy no te pude ver, pero te escuché. Escucharte me hizo desear más verte. Es increíble como hasta con tu voz me sigo enamorando."],
    ["2025-12-08","no aguanto las ganas de verte."],
    ["2025-12-09","Siempre soñé y me imaginé al lado de una persona que me llene del amor que se que merezco, pero vos superas todo."],
    ["2025-12-10","cuando pienso que ya no podes ser mejor de lo que ya sos, venis y me sorprendes con una acción hermosa."],
    ["2025-12-11","admiro tanto tu forma de ser."],
    ["2025-12-12","haces que quiera darle la espalda a todos mis miedos."],
    ["2025-12-13","te miro y me pregunto que fue lo que hice tan bien en esta vida para que me regale una sonrisa como la tuya."],
    ["2025-12-14","hoy me abrazaste los sentimientos como nunca nadie antes lo había hecho. Agarras todos mis miedos, te los apropias y me transmitis calma."],
    ["2025-12-15","arranco una vez más la semana con tu sonrisa, con tus ganas, con tu humor tan dulce, y con mis pocas ganas de alejarme de vos. Siento que voy a contar los días para volverte a ver"],
    ["2025-12-21","hoy me puse a pensar y jamás en mi vida le dije a alguien que lo amaba a DOS SEMANAS de salir, me fijé y realmente fue dos sábados desp del primero, a veces pienso que es una locura, pero no me puedo retractar porque es la verdad.","key"],
    ["2025-12-24","estuviste todo el día conmigo, haciéndome compañía mientras trabajaba, Te miraba en los momentos libres y te veía lleno de esa tranquilidad que te caracteriza dibujando. Gracias por compartir esa calma conmigo."],
    ["2025-12-25","me regalaste a pan dulce, pienso dormir con el para sentirte cerca siempre. También me regalaste el dibujito que me hiciste creer que habías tirado. Sos increíble."],
    ["2025-12-31","no aguanto más estos nervios, primer salida juntos y conociendo una gran parte de tu mundo: tus amigos. Que lindo se siente que me hagas parte."],
    ["2026-01-01","nos pusimos de novios en una canchita, te juro que no aguantaba más","goal"],
    ["2026-01-10","conocí a tu increíble familia, me quiero quedar a vivir acá"]
  ],

  // ---------- LOS 12 MESES ----------
  // Un bloque { } por mes, del 1 (enero) al 12 (diciembre).
  // El poema va entre comillas invertidas `…` (backticks): así el
  // texto puede tener varias líneas y se respetan los saltos.
  // pregunta / respuesta: opcionales. Si hay pregunta, el sobre se
  //   abre solo si la respuesta contiene la palabra de "respuesta"
  //   (no importan mayúsculas ni tildes).
  // fotos: lista de fotos del mes, en orden (se pasan deslizando dentro de la carta).
  // cancion: link de Spotify o YouTube (opcional).
  // Un mes sin poema aparece como sobre cerrado, "pronto".
  meses: [
    {
      mes: 1,
      titulo: "Enero 🧡",
      pregunta: "",
      respuesta: "",
      fotos: ["fotos/enero-1.jpg", "fotos/enero-2.jpg", "fotos/enero-3.jpg", "fotos/enero-4.jpg", "fotos/enero-5.jpg"],
      cancion: "",
      poema: `El deseo inmenso de ponerle un nombre a este mar de sentimientos,
para así llamarte mi novio y gritarlo al mundo entero.

El deseo profundo de empezar a escribir nuestra historia,
para que el mundo sepa que, entre tantos caminos, encontramos el mismo.

El deseo latente de crear momentos,
construir recuerdos,
conocer la capacidad de nuestros sentimientos
y conocernos a nosotros mismos atravesados por ellos.

El deseo de amarnos toda la vida,
amarnos de esa forma inefable,
tan inefable que me hace sentir que jamás se va a acabar.`,
    },
    {
      mes: 2,
      titulo: "Febrero ❤️",
      pregunta: "",
      respuesta: "",
      fotos: ["fotos/febrero-1.jpg", "fotos/febrero-2.jpg", "fotos/febrero-3.jpg", "fotos/febrero-4.jpg", "fotos/febrero-5.jpg"],
      cancion: "",
      poema: `Festejar algo tan lindo como amar,
amar tan lindo que merezca celebrarse.

Te celebro cada mañana,
sabiendo que mañana te voy a amar más que hoy.

Sos aún más de lo que soñaba alcanzar.
Creí que no me alcanzaría la vida para encontrarte y acá estás.

Demostrémosle cuánto deseábamos esto,
vayamos por todo y más.
Ilusionémonos y esta vez sin miedo.

Ya no son sueños individuales,
son dos individuos compartiendo el sueño de construir juntos ese para siempre tan difícil de alcanzar.`,
    },
    {
      mes: 3,
      titulo: "Marzo 💚",
      pregunta: "",
      respuesta: "",
      fotos: [
        "fotos/marzo-2.jpg",
        "fotos/marzo-3.jpg",
        "fotos/marzo-4.jpg",
        "fotos/marzo-5.jpg",
        "fotos/marzo-6.jpg",
        "fotos/marzo-7.jpg",
        "fotos/marzo-8.jpg",
        "fotos/marzo-9.jpg",
        "fotos/marzo-10.jpg",
        "fotos/marzo-11.jpg",
        "fotos/marzo-12.jpg",
        "fotos/marzo-13.jpg",
        "fotos/marzo-15.jpg",
        "fotos/marzo-16.jpg",
        "fotos/marzo-18.jpg",
        "fotos/marzo-19.jpg",
        "fotos/marzo-20.jpg",
        "fotos/marzo-22.jpg",
        "fotos/marzo-23.jpg",
      ],
      cancion: "",
      poema: `Se anuncian las vacaciones,
siento aire fresco llegando a nosotros.
Nosotros, a punto de saltar y descubrirnos cada vez más.

Te descubro tan paciente, atento, amoroso, alegre, respetuoso.
Me cuidás y me ponés por delante de todo.
Me amás hasta con una mirada,
me mirás y me acariciás el alma.

En el camino nos han dicho cosas,
que esta experiencia nos dejaría al desnudo ante el otro.
Y hoy elijo aún más que ayer a quien tengo enfrente,
porque ayer sabía que era para siempre,
hoy lo confirmo.

Dejame acurrucarme la vida entera en vos
y prometo que jamás te va a faltar mi amor.`,
    },
    {
      mes: 4,
      titulo: "Abril ♥️",
      pregunta: "",
      respuesta: "",
      fotos: ["fotos/abril-1.jpg", "fotos/abril-2.jpg", "fotos/abril-3.jpg", "fotos/abril-4.jpg", "fotos/abril-5.jpg", "fotos/abril-6.jpg", "fotos/abril-7.jpg", "fotos/abril-8.jpg", "fotos/abril-9.jpg", "fotos/abril-10.jpg", "fotos/abril-11.jpg"],
      cancion: "",
      poema: `Un año de aquel 12/04 que nos vino a cambiar los planes,
esos planes que quizás siempre estuvieron ahí
y nosotros todavía no lo sabíamos.

Me encuentro amando al de la sonrisita hermosa,
carita linda y ojitos brillantes,
ese que aquel día intentó conquistarme
y que hoy me tiene como su reina,
completamente enamorada de mi rey.

Agradezco a la vida por cruzarte en mi camino
y por volver a cruzarnos una segunda vez.
Agradezco a la vida por ser perseverante con nosotros,
por darnos otra oportunidad de encontrarnos
y permitirnos construir todo esto.

Le digo a la vida que tenga paciencia,
que espere a ver todo lo que vamos a construir juntos.
Le digo que disfrute de todo lo lindo que se nos viene por delante.

Le pido a la vida que me permita pasarla completa con vos,
que nos regale alegrías y nos dé fuerzas en los momentos difíciles,
pero, sobre todo,
que nunca nos falte la compañía del otro.`,
    },
    {
      mes: 5,
      titulo: "Mayo 🩵",
      pregunta: "",
      respuesta: "",
      fotos: [
        "fotos/mayo-1.jpg", "fotos/mayo-2.jpg", "fotos/mayo-4.jpg", "fotos/mayo-5.jpg",
        "fotos/mayo-6.jpg", "fotos/mayo-7.jpg", "fotos/mayo-8.jpg", "fotos/mayo-9.jpg", "fotos/mayo-10.jpg",
      ],
      cancion: "",
      poema: `Este mes no te escribí un poema.

Pero hay uno que me gustaría que leas: la página 120 de «Donde no hago pie», de Camila Orsi.

No lo escribí yo, claramente, porque nuestro primer beso no tuvo nada de tímido 😂

Pero cada vez que lo leo me hace acordar a nosotros, a todo lo que fuimos viviendo, a aquel 12 de abril y a esa primera vez en la que, sin saberlo, empezaba nuestro para siempre.

Así que este te lo debo: cuando quieras, te lo leo yo.`,
    },
    {
      mes: 6,
      titulo: "Junio 🤍",
      pregunta: "",
      respuesta: "",
      fotos: ["fotos/junio-1.jpg", "fotos/junio-2.jpg", "fotos/junio-3.jpg", "fotos/junio-4.jpg"],
      cancion: "",
      poema: `Me hacés sentir elegida incluso cuando no compartimos el mismo espacio.
Y yo, que podría elegir cualquier plan, cada vez tengo más ganas de que todos mis planes te incluyan.`,
    },
    {
      mes: 7,
      titulo: "Julio 🩶",
      pregunta: "",
      respuesta: "",
      fotos: ["fotos/julio-1.jpg", "fotos/julio-2.jpg", "fotos/julio-3.jpg", "fotos/julio-4.jpg", "fotos/julio-5.jpg"],
      cancion: "",
      poema: `Cuando no tengo ganas,
cuando la vida me pesa,
cuando la angustia me ataca,
cuando los grises me acompañan,
vos siempre conseguís que la paleta de mi vida
tenga un poquito más de color.

Aprendí que los momentos malos,
al igual que los buenos,
vienen y van, no son para siempre.
Y entre todo eso que la vida trae y se lleva,
me quedo con la certeza
de que tengo quien me cargue la nafta
que necesito para seguir.

Me acompaña ese pintor
que le pone color a mis pinturas
de grises y negros.

Me acompaña ese solcito
que se asoma incluso cuando el cielo está nublado.

Me acompaña ese jardinero
que hace florecer hasta mis días más apagados.

Me acompaña esa mantita
que me abriga cuando tengo un poquito de frío.

Me acompaña esa brisa fresca
que llega en un día de mucho calor.

Me acompaña ese azúcar
que endulza mi café.

Me acompaña ese músico
que encuentra melodías en mis silencios.

Me acompaña ese traductor
que entiende lo que me pasa
cuando ni yo sé cómo explicarlo.

Me acompaña ese amor
que me regala sus caricias cuando estoy triste,
sus sonrisas cuando estoy contenta
y simplemente su compañía
cuando solo estoy viviendo.

Y qué suerte la mía,
que todas esas cosas que me hacen bien
tengan una misma persona detrás.

Porque ese pintor, ese solcito, ese jardinero,
esa mantita, esa brisa, ese azúcar,
ese músico, ese traductor y ese amor…

sos vos.

Y qué lindo que seas vos.`,
    },
    {
      mes: 8,
      titulo: "Agosto 💗",
      pregunta: "",
      respuesta: "",
      fotos: [
        "fotos/agosto-1.jpg", "fotos/agosto-2.jpg", "fotos/agosto-video.mp4",
        "fotos/agosto-3.jpg", "fotos/agosto-4.jpg", "fotos/agosto-5.jpg",
      ],
      cancion: "",
      poema: `Me encanta verte formar parte de mi mundo,
compartir con vos a las personas que quiero
y descubrir que cada vez son más
los momentos de mi vida
en los que quiero tenerte cerca.

Porque si hay algo que tengo claro,
es que no solo quiero compartir mi vida con vos,
quiero compartirte también
todo lo lindo que hay en ella.

Y qué lindo imaginar
que algún día nuestros mundos
se conviertan en uno,
que podamos construir nuestro propio hogar,
llenarlo de risas, de historias y de amor,
y compartir con nuestra familia
todo eso que hoy aprendemos
a construir entre nosotros.`,
    },
    {
      mes: 9,
      titulo: "Septiembre 💜",
      pregunta: "",
      respuesta: "",
      fotos: [
        "fotos/septiembre-1.jpg", "fotos/septiembre-2.jpg", "fotos/septiembre-3.jpg", "fotos/septiembre-4.jpg", "fotos/septiembre-5.jpg", "fotos/septiembre-6.jpg",
        "fotos/septiembre-7.jpg", "fotos/septiembre-8.jpg", "fotos/septiembre-9.jpg", "fotos/septiembre-10.jpg", "fotos/septiembre-12.jpg", "fotos/septiembre-11.jpg",
      ],
      cancion: "",
      poema: `Quién iba a decir que aquel 12 de abril,
entre música y luces,
cuando no te creí que cumplías el 10 de septiembre y me mostraste tu documento en medio del boliche,
iba a terminar celebrando la vida con vos.

Soñamos con festejar a lo grande,
con todos los nuestros compartiendo,
y aunque los planes se dieron vuelta,
terminamos viviendo algo hermoso de otra manera.

Entre tu familia, la mía, amigos, rosas, detalles,
septiembre me dejó algo más lindo:

la certeza de que no importa tanto
cómo salen las cosas que planeamos,
si al final puedo mirar a mi lado
y encontrarte a vos.

Porque si algo entendí este mes,
es que así quiero que sea siempre:
compartir los días importantes,
los planes que salen y los que no,
celebrar tu vida, celebrar la mía
y, en el medio de todo,
seguir eligiéndonos a los dos.`,
    },
    {
      mes: 10,
      titulo: "Octubre 💚",
      pregunta: "",
      respuesta: "",
      fotos: [
        "fotos/octubre-1.jpg", "fotos/octubre-2.jpg", "fotos/octubre-3.jpg", "fotos/octubre-4.jpg",
        "fotos/octubre-5.jpg", "fotos/octubre-6.jpg", "fotos/octubre-7.jpg", "fotos/octubre-8.jpg",
        "fotos/octubre-9.jpg", "fotos/octubre-10.jpg", "fotos/octubre-11.jpg",
      ],
      fotoPoema: "fotos/octubre-polaroid.jpg",   // aparece donde dice [foto] en el poema, como polaroid
      textoPolaroid: "deseaba tener el amor más lindo del mundo y me llegó",   // lo que se lee abajo de la polaroid
      cancion: "",
      poema: `Cuando miro esta foto,
[foto]
me pasan mil cosas por la cabeza,
pero hay algo que siempre vuelve:
qué loco haber deseado tanto un amor
y terminar encontrando más de lo que soñaba.
Siempre tuve como referencia
el amor de mi hermana y mi cuñado,
esa familia tan linda,
esa forma de elegirse
que me hacía pensar
que algún día quería algo así.
Y de repente llegaste vos,
y sin darme cuenta,
empezamos a construir algo
que hoy siento que supera
hasta lo que alguna vez admiré.
Y lo más lindo de todo
es que todavía nos queda tanto…
tantos años, tantos sueños,
tantas versiones de nosotros
que todavía no conocemos.
A veces te miro y me cuesta creer
que esa persona que tanto quería encontrar
hoy esté acá, conmigo,
compartiendo mis días
y convirtiéndose en mi lugar favorito.
Y si esto es apenas el comienzo,
si todavía nos queda una vida entera por delante,
no puedo evitar pensar
en todo lo hermoso que nos espera.
Porque yo soñaba con un amor lindo,
pero nunca imaginé
que iba a tener tantas ganas
de vivir toda una vida con alguien
como las que tengo con vos.`,
    },
    {
      mes: 11,
      titulo: "Noviembre 💙",
      pregunta: "",
      respuesta: "",
      fotos: [
        "fotos/noviembre-1.jpg", "fotos/noviembre-2.jpg", "fotos/noviembre-3.jpg", "fotos/noviembre-4.jpg",
        "fotos/noviembre-5.jpg", "fotos/noviembre-6.jpg", "fotos/noviembre-7.jpg",
      ],
      cancion: "",
      poema: `Primero, boquita y nosotros campeones.
Es increíble ver como compartis tu felicidad conmigo,
como me haces parte de cada partecita de tu vida.

Alegría, eso que tanto buscaba en una persona,
que en vos hay de sobra.
Mati? siempre sonriendo
Mati? siempre alegre
Mati? siempre amoroso
Mati? siempre atento
Mati? siempre cuidándote

Mati también es humano y tiene sus momentos,
no se puede sostener una vida siempre arriba, pero vos lo haces.
Incluso cuando todo se pone un poquito gris, vos alumbras como el solcito caliente al amanecer.`,
    },
    {
      mes: 12,
      titulo: "Diciembre 💛",
      pregunta: "",
      respuesta: "",
      fotos: [
        "fotos/diciembre-1.jpg", "fotos/diciembre-2.jpg", "fotos/diciembre-3.jpg", "fotos/diciembre-21.jpg",
        "fotos/diciembre-5.jpg", "fotos/diciembre-6.jpg", "fotos/diciembre-7.jpg", "fotos/diciembre-8.jpg",
        "fotos/diciembre-10.jpg", "fotos/diciembre-11.jpg", "fotos/diciembre-12.jpg",
        "fotos/diciembre-13.jpg", "fotos/diciembre-14.jpg", "fotos/diciembre-15.jpg", "fotos/diciembre-16.jpg", "fotos/diciembre-17.jpg",
        "fotos/diciembre-18.jpg", "fotos/diciembre-19.jpg", "fotos/diciembre-20.jpg",
      ],
      cancion: "",
      poema: `Último mes del año y también de nuestro primer año,
primer año de una vida juntos,
una vida juntos que es muchísimo más de lo que algún día imaginamos.

En la cama con vos,
recibiendo los se viene y mil besitos que lo acompañan.
Son los mismos que hace meses atrás, no hay diferencias, no hay menos, cada vez hay más.

Con vos confirmo lo que alguna vez afirmé con seguridad pero sin pruebas,
no existe etapa de enamoramiento cuando se ama de verdad.

Cómo pude haber tenido tanta suerte en esta vida?
Que buen pacto hice antes de aceptar venir a vivirla, si el final era terminar con el mejor hombre que existe, VOS.`,
    },
  ],

  // ---------- ROLES DE CANELA ----------
  // Uno por cada rol compartido. La tarjeta del Wrapped cuenta
  // cuántos hay en esta lista, así que el número se actualiza solo.
  // foto: ruta del archivo dentro de la carpeta fotos/ (ej. "fotos/rol-1.jpg").
  // Si la foto está vacía, se muestra un recuadro de muestra.
  rolesDeCanela: [
    { foto: "fotos/rol-1.jpg", fecha: "22/11/2025", lugar: "Melaza", nota: "El primero, en nuestra segunda cita" },
    { foto: "fotos/rol-2.jpg", fecha: "17/01/2026", lugar: "Meridiano", nota: "Meriendita en Devoto" },
    { foto: "fotos/rol-3.jpg", fecha: "12/02/2026", lugar: "Aroma Rolls", nota: "Rollcitos el Día de los Enamorados" },
    { foto: "fotos/rol-4.jpg", fecha: "02/05/2026", lugar: "Fornito", nota: "Rollcitos en casa" },
    { foto: "fotos/rol-5.jpg", fecha: "24/05/2026", lugar: "", nota: "Rollcitos en la cama" },
    { foto: "fotos/rol-6.jpg", fecha: "21/06/2026", lugar: "Hierbabuena", nota: "Haciéndote probar mi roll preferido" },
    { foto: "fotos/rol-7.jpg", fecha: "22/08/2026", lugar: "Fornito", nota: "Rollcitos en el parque" },
    { foto: "fotos/rol-8.jpg", fecha: "10/10/2026", lugar: "Bien Être Café", nota: "Meriendita en Villa del Parque" },
  ],

  // ---------- FIESTAS JUNTOS ----------
  // Igual que los roles de canela: una por fiesta, en orden.
  /* Flores que me regalaste. La última no tiene foto (son 2 rosas): muestra el icono en su lugar.
     Ojo: el número de la tarjeta está fijo en index.html (data-n="10"), porque la última cuenta como 2. */
  comidas: [
    { foto: "fotos/comida-01.jpg", fecha: "16/11/2025", lugar: "", nota: "Ñoquis de la primera vez" },
    { foto: "fotos/comida-02.jpg", fecha: "26/11/2025", lugar: "", nota: "Milanesas con salsita de champiñones y puré" },
    { foto: "fotos/comida-03.jpg", fecha: "29/11/2025", lugar: "", nota: "Mila napo con papitas noisette" },
    { foto: "fotos/comida-04.jpg", fecha: "23/12/2025", lugar: "", nota: "Risotto del churri" },
    { foto: "fotos/comida-05.jpg", fecha: "11/01/2026", lugar: "", nota: "Tacos de pollo a la barbacoa" },
    { foto: "fotos/comida-06.jpg", fecha: "13/01/2026", lugar: "", nota: "Milanesas napolitana con zapallo" },
    { foto: "fotos/comida-07.jpg", fecha: "16/01/2026", lugar: "", nota: "Hamburguesitas caseras" },
    { foto: "fotos/comida-08.jpg", fecha: "17/01/2026", lugar: "", nota: "Pollito al puerro" },
    { foto: "fotos/comida-09.jpg", fecha: "04/02/2026", lugar: "", nota: "Ravioles con salsa 4 quesos" },
    { foto: "fotos/comida-10.jpg", fecha: "04/03/2026", lugar: "", nota: "Capeletinis en el sur, entre otros días" },
    { foto: "fotos/comida-11.jpg", fecha: "15/03/2026", lugar: "", nota: "Carne al Malbec con verduritas" },
    { foto: "fotos/comida-12.jpg", fecha: "20/03/2026", lugar: "", nota: "Pechuga de pollo con verduritas y zapallo" },
    { foto: "fotos/comida-13.jpg", fecha: "27/03/2026", lugar: "", nota: "Pollito al champiñón y puerro" },
    { foto: "fotos/comida-14.jpg", fecha: "02/05/2026", lugar: "", nota: "Tartita de pollo" },
    { foto: "fotos/comida-15.jpg", fecha: "03/05/2026", lugar: "", nota: "Milanesas con fideos rulitos con salsa de jamón y queso" },
    { foto: "fotos/comida-16.jpg", fecha: "23/05/2026", lugar: "", nota: "Taquitos de carne" },
    { foto: "fotos/comida-17.jpg", fecha: "25/05/2026", lugar: "", nota: "Arroz con pollo" },
    { foto: "fotos/comida-18.jpg", fecha: "04/06/2026", lugar: "", nota: "Risotto de pollo del churri" },
    { foto: "fotos/comida-19.jpg", fecha: "07/06/2026", lugar: "", nota: "Hamburguesitas con papines al horno" },
    { foto: "fotos/comida-20.jpg", fecha: "28/06/2026", lugar: "", nota: "Pollito al espiedo del Coto con papas a la crema" },
    { foto: "fotos/comida-21.jpg", fecha: "28/07/2026", lugar: "", nota: "Milanesitas de pollo de la churri con papas y boniatos" },
    { foto: "fotos/comida-22.jpg", fecha: "02/08/2026", lugar: "", nota: "Carne con papitas a la crema y puerro" },
    { foto: "fotos/comida-23.jpg", fecha: "18/08/2026", lugar: "", nota: "Colita de cuadril de la churra con boniatos" },
    { foto: "fotos/comida-24.jpg", fecha: "08/10/2026", lugar: "", nota: "Pastel de papas" },
    { foto: "fotos/comida-25.jpg", fecha: "17/10/2026", lugar: "", nota: "Milanesa napolitana con puré y tomate" },
    { foto: "fotos/comida-26.jpg", fecha: "17/10/2026", lugar: "", nota: "Pollito al espiedo con boniatos y ensaladita" },
    { foto: "fotos/comida-27.jpg", fecha: "09/11/2026", lugar: "", nota: "Costillitas de cerdo con puré de boniato y café" },
    { foto: "fotos/comida-28.jpg", fecha: "19/11/2026", lugar: "", nota: "Ravioles con salsita boloñesa" },
    { foto: "fotos/comida-29.jpg", fecha: "11/12/2026", lugar: "", nota: "Tarta de zapallitos" },
  ],
  /* Fotos para algunos días del diario: "AAAA-MM-DD": "ruta de la foto" */
  fotosDiario: {
    "2025-12-24": "fotos/diario-2025-12-24.jpg",
  },
  flores: [
    { foto: "fotos/flor-1.jpg", fecha: "16/11/2025", lugar: "", nota: "" },
    { foto: "fotos/flor-papel.jpg", fecha: "16/11/2025", lugar: "", nota: "La segunda rosa, la de papel" },
    { foto: "fotos/flor-2.jpg", fecha: "15/01/2026", lugar: "", nota: "" },
    { foto: "fotos/flor-3.jpg", fecha: "14/02/2026", lugar: "", nota: "Nuestro primer Día de los Enamorados" },
    { foto: "fotos/flor-4.jpg", fecha: "19/03/2026", lugar: "", nota: "" },
    { foto: "fotos/flor-5.jpg", fecha: "14/04/2026", lugar: "", nota: "" },
    { foto: "fotos/flor-6.jpg", fecha: "23/04/2026", lugar: "", nota: "" },
    { foto: "fotos/flor-7.jpg", fecha: "31/05/2026", lugar: "", nota: "" },
    { foto: "fotos/flor-8.jpg", fecha: "12/09/2026", lugar: "", nota: "Mi cumpleaños: 12 rosas, como el día que nos conocimos" },
    { foto: "", icono: "🌹🌹", fecha: "", lugar: "", nota: "Y 2 rosas que me regalaste solitas, sin foto" },
  ],
  fiestas: [
    { foto: "fotos/fiesta-1.jpg", fecha: "01/01/2026", lugar: "Quinta en zona oeste", nota: "Fin de año" },
    { foto: "fotos/fiesta-2.jpg", fecha: "03/02/2026", lugar: "", nota: "Quintita" },
    { foto: "fotos/fiesta-3.jpg", fecha: "11/04/2026", lugar: "Cattaneo en Ciudad Universitaria", nota: "Aniversario de conocernos" },
    { foto: "fotos/fiesta-4.jpg", fecha: "12/04/2026", lugar: "Sky Bar", nota: "After de Cattaneo con Fer, Pauli y Vera" },
    { foto: "fotos/fiesta-5.jpg", fecha: "01/05/2026", lugar: "The Bow", nota: "Playita con nuestros amigos" },
    { foto: "fotos/fiesta-6.jpg", fecha: "07/06/2026", lugar: "Futura", nota: "Cumple Axel" },
    { foto: "fotos/fiesta-7.jpg", fecha: "05/10/2026", lugar: "Mandarine Park", nota: "Miss Monique" },
    { foto: "fotos/fiesta-8.jpg", fecha: "28/11/2026", lugar: "2GTHR en el Autódromo de Buenos Aires", nota: "Guy J" },
    { foto: "fotos/fiesta-9.jpg", fecha: "25/12/2026", lugar: "Fiesta Mare Boa en el bar Atahalley, Maracaipe", nota: "Navidad en la playa" },
  ],

  // ---------- MI TOP 10 ----------
  // En orden, del 1 al 10.
  topSofi: [
    "Nuestra primera cita el 15/11/25, alguna magia pasó ese día.",
    "El día que nos reencontramos el 25/10/25.",
    "El día que nos conocimos 12/04/25.",
    "Nuestra segunda cita porque ese día confirmé que no quería alejarme de vos jamás nunca.",
    "La noche que le pusimos el nombre a triannita.",
    "El momento en el que te dije que te amaba.",
    "El increíble día que nos pusimos de novios 01/01/26, a pesar del “se me va a salir”.",
    "Muchos momentos en la montaña, pero sobre todo el primer día, esa primera subida donde confiabas más en mí que yo misma y me dabas fuerza para seguir.",
    "La tarde que me regalaste los planes en papelitos, me hiciste muy feliz.",
    "Cuando me despertás a besos, no importa cuándo, todas las veces son hermosas.",
  ],
  /* Frasco de planes 2027: 4 colores, de los planes más tranqui a los grandes pasos.
     Para agregar un plan, escribilo entre comillas dentro de "planes", separado por comas. */
  frasco: [
    { nombre: "Tranqui", color: "#7fb3d5", planes: [
      "Vale por ir a conocer un bar nuevo.",
      "Vale por ir a cenar a un restaurante nuevo.",
      "Vale por ir a merendar a un café nuevo.",
      "Vale por cocinar juntos los roles de canela que dijimos que íbamos a hacer y nunca hicimos.",
      "Vale por cocinar juntos una receta nueva para el recetario.",
      "Vale por un picnic en el parque.",
      "Vale por una tarde de juegos de mesa.",
      "Vale por una sesión de masajes.",
      "Vale por conocer un bodegón nuevo.",
      "Vale por ir al cine con pochoclos.",
      "Vale por una tarde dibujando juntos.",
      "Vale por una noche de detectives: comprar un juego de misterio y resolver el caso juntos.",
      "Vale por repetir nuestra primera cita: comida, musiquita, amor y mucho sexo.",
    ] },
    { nombre: "Salida", color: "#f2c14e", planes: [
      "Vale por ir a la cancha a ver a Boca.",
      "Vale por ir a pasar el día a la Boca y conocer el museo de Boca.",
      "Vale por ir a la jodita mano a mano.",
      "Vale por un recital juntos.",
      "Vale por ir al teatro.",
      "Vale por una cata de vinos o una visita a una bodega.",
      "Vale por un día de turistas en nuestra propia ciudad.",
    ] },
    { nombre: "Aventura", color: "#f08a4b", planes: [
      "Vale por una escapada a Tandil.",
      "Vale por una escapada a la costa.",
      "Vale por una escapada a la montaña.",
      "Vale por un fin de semana en Uruguay.",
      "Vale por volver a Brasil.",
      "Vale por un día en un parque acuático.",
      "Vale por hacer kayak o rafting.",
    ] },
    { nombre: "Grandes pasos", color: "#c8102e", planes: [
      "Vale por comprarnos un autito.",
      "Vale por mudarnos juntos.",
      "Vale por sacar un pasaje de avión.",
      "Vale por armar juntos un ahorro para un gran viaje.",
      "Vale por escribirnos una carta para abrir en nuestro quinto aniversario.",
      "Vale por hacernos un tatuaje juntos.",
    ] },
  ],
};
