const FECHA_INICIO = "2026-12-01";

const DIAS_CONTENIDO = [
  {
    dia: 1,
    tema: "Nuestro OST de fondo",
    titulo: "Con la que cerró todo",
    tipoMedia: "spotify",
    mediaUrl: "https://open.spotify.com/track/6cOPYKhGLZBn6KoQGfR1V9",
    texto: `No se me ocurría mejor forma de arrancar estos 365 días que con esta.\n\nLa primera vez que fui a ver a Álvaro Díaz fue en el Megaland. Aguanté todo el toque sin soltar una sola lágrima... hasta que cerró su presentación con Yoko. Ahí sí me ganó. Y luego, cuando volvió acá con la gira de Omakase, me sucedio lo mismo con Inarow62, aunque ya hablare de esa cancion mas a fondo en su dia, jeje.\n\nPara mí esta canción es eso: la esperanza terca de que llegue el día en que por fin te tenga enfrente, sin pantallas de por medio. Ojalá este segundo año nos acerque un poquito más a ese momento.`
  },
  {
    dia: 2,
    tema: "En tu otra pantalla",
    titulo: "Nuestra deuda con la tercera temporada",
    tipoMedia: "ninguno",
    texto: `Tenía que inaugurar esta sección con el universo de Rick Riordan, no había de otra.\n\nMe da risa acordarme de cómo empezó todo esto entre nosotros: yo presumiendo mis sagas en físico y tú confesando que te habías robado El hijo de Neptuno de la biblioteca de tu escuela. Ahora que ya salió la tercera temporada de Percy Jackson —y con Nico, Bianca y compañía en escena—, tenemos una deuda pendiente para verla juntos aunque sea cada quien desde su pantalla.\n\nAl final, me conformo con seguir compartiendo el mismo mundo a miles de kilómetros... y con seguir queriéndote un poquito a lo Percy y Annabeth.`
  },
  {
    dia: 3,
    tema: "Tacos y arepas",
    titulo: "Saludos nuevamente, estimada Tinta",
    tipoMedia: "ninguno",
    texto: `A veces me da risa acordarme de cómo empezó todo esto en Discord, hablándonos en tercera persona y con un "usted" súper formal como si estuviéramos firmando un tratado de paz.\n\nAhí estábamos: tú buscando un sacapuntas para terminar un dibujo de Bumblebee que según tú parecía un homúnculo con piernas, y yo sonriéndole a la pantalla mientras intentaba hacer trabajos del colegio. Quién iba a decir que de preguntarnos cuál era nuestro brawler favorito y hablar de literas íbamos a terminar construyendo todo esto.\n\nGracias por haber mandado esa solicitud tan puntual aquella noche, Tinta.`
  },
  {
    dia: 4,
    tema: "Una pregunta para mi tinta",
    titulo: "El primer capítulo en persona",
    tipoMedia: "ninguno",
    texto: `Como hoy toca ponerte a prueba y sé que te encanta armar historias desde cero, este primer viernes te dejo una misión de escritora.`,
    pregunta: "Si el día que por fin nos veamos en persona fuera el inicio de una novela tuya, ¿cómo escribirías en dos o tres líneas esa primera escena?"
  },
  {
    dia: 5,
    tema: "Lo que la trae a mi mente",
    titulo: "Cuando se me traba la lengua",
    tipoMedia: "spotify",
    mediaUrl: "https://open.spotify.com/track/58JHQSju4UT64HNwialsZ9",
    texto: `Llevo días con esta canción pegada en la cabeza y es inevitable no acordarme de usted cada vez que suena.\n\nHay una parte que dice "lo intenté, pero mi lengua se trabó, de tanto que tenía que decir se me olvidó"... y pues, básicamente ese soy yo cada vez que me pongo nervioso hablando contigo o cuando suelto algo muy cursi y me da pena. También me gusta eso de querer construir algo "pero que sea real", sin tanta vuelta.\n\nNo tengo un castillo frente al mar todavía, pero sí las ganas intactas de aprovechar cada chance contigo.`
  },
  {
    dia: 6,
    tema: "Un borrador",
    titulo: "Prólogo: En la misma ciudad",
    tipoMedia: "ninguno",
    texto: `Como este espacio es para atarme a escribir y que usted me juzgue sin piedad, hoy inauguro los domingos con esto. Es un borrador que tuve que armar para un proyecto de la U y, aunque el profe me haya puesto la nota perfecta con él, la verdad es que ninguna calificación se compara con lo que opine usted.\n\n---\n\nAl guardar los documentos, encontré el llavero.\n\nEstaba en el fondo del cajón, junto a unas monedas, recibos viejos y un encendedor que ya no funcionaba. Era pequeño, de metal, con dos iniciales grabadas en la superficie. Los bordes estaban desgastados y la inscripción había perdido parte de su brillo, pero todavía podía leerse.\n\nLo sostuve entre los dedos durante unos segundos. No recuerdo cuándo fue la última vez que lo había sacado del cajón. Le di vueltas entre los dedos, procurando no detenerme demasiado en las iniciales.\n\n—Hoy no... —volví a guardarlo.\n\nMás tarde, ya en Manhattan, los colosos se alzaban sobre las calles y permanecían quietos. Desde abajo resultaba difícil imaginar cuántas vidas transcurrían detrás de aquellas ventanas, cuántas personas compartían el mismo cielo sin llegar a conocerse jamás.\n\nY entonces la vi salir de la sala de reuniones. Habían pasado años, pero había algo en su rostro que seguía siendo el mismo. Hazel.\n\n—¿Anthony? —preguntó.\n\nTragué saliva.\n\n—Hola, Hazel.\n\nY entonces me di cuenta de que no tenía ni la menor idea de qué se suponía que debía hacer después.\n\n---\n\nAhí se lo dejo, editora. ¿Qué tal se siente ese arranque?`
  },
  {
    dia: 7,
    tema: "Algo del estilo para mi",
    titulo: "De poco a poco hacia usted",
    tipoMedia: "ninguno",
    texto: `Para cerrar esta primera semana quería contarte en qué anda mi cabeza estos días.\n\nYa llevo ahorrados unos $81.000 pesos colombianos (que allá vienen siendo como unos $455 pesos mexicanos) y además logré que mi papá me vaya dando $10.000 diarios de lunes a viernes (unos $56 mexicanos al día). Sé que todavía falta camino, pero entre eso, la espera de la beca y que ando buscando camello —así sea de mesero mientras cuadran las prácticas de la U—, todo tiene un solo norte: ir construyendo nuestro futuro juntos más rápido y más sólido.\n\nDe poco a poco, como siempre te digo, pero sin quitarle los ojos de encima a la meta de tenerte enfrente.`
  }
];