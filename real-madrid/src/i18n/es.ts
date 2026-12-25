import type { Dict } from './en'

/* Interface strings in Spanish, as written in Spain. */

export const es: Dict = {
  locale: 'es-ES',
  title: 'Real Madrid, un concepto de rediseño no oficial',
  skip: 'Saltar al contenido',
  versus: '-',
  and: 'y',
  photoBy: 'Foto de',

  header: {
    home: 'Real Madrid, inicio',
    nav: 'Principal',
    menu: 'Menú',
    close: 'Cerrar',
    matches: 'Partidos',
    tickets: 'Entradas',
    news: 'Noticias',
    squad: 'Plantilla',
    legends: 'Leyendas',
    tour: 'Tour Bernabéu',
    otherLang: 'English',
    night: 'Noche',
    day: 'Día',
    toNight: 'Cambiar a colores de noche',
    toDay: 'Cambiar a colores de día',
  },

  hero: {
    nextMatch: (first, second) => `Próximo partido: ${first} - ${second}`,
    atHome: 'En casa',
    away: 'Fuera',
    kickoffIn: 'Empieza en',
    kickoffInWords: (days, hours) => `Empieza en ${days} días y ${hours} horas`,
    units: { days: 'd', hours: 'h', minutes: 'min', seconds: 's' },
    buy: 'Comprar entradas',
    travel: 'Viajar con el equipo',
    all: 'Ver todos los partidos',
    photoAlt:
      'El Bernabéu lleno antes del partido, con las gradas levantando cartulinas blancas y moradas bajo la cubierta',
    caption: 'El Bernabéu antes de una semifinal de la Champions League contra el Bayern',
  },

  matches: {
    title: 'Partidos',
    show: 'Mostrar',
    upcoming: 'Próximos',
    results: 'Resultados',
    competition: 'Competición',
    all: 'Todas las competiciones',
    tbc: 'Horario por confirmar',
    tickets: 'Entradas',
    awayTravel: 'Desplazamiento',
    report: 'Crónica',
    forMatch: (home, away) => `para el partido ${home} - ${away}`,
    onMatch: (home, away) => `del partido ${home} - ${away}`,
    outcome: { win: 'Victoria', draw: 'Empate', loss: 'Derrota' },
    letter: { win: 'V', draw: 'E', loss: 'D' },
    empty: (competition, upcoming) =>
      `${
        upcoming
          ? `Todavía no hay partidos programados${competition ? ` de ${competition}` : ''}`
          : `Todavía no hay resultados${competition ? ` de ${competition}` : ''}`
      }. Elige otra competición o consúltalas todas.`,
    table: 'Clasificación de LaLiga',
    position: 'Posición',
    team: 'Equipo',
    played: 'Partidos jugados',
    playedShort: 'PJ',
    goalDifference: 'Diferencia de goles',
    goalDifferenceShort: 'DG',
    points: 'Puntos',
    pointsShort: 'Pts',
    form: 'Últimos cinco',
    formResult: (outcome, score, opponent) => `${outcome}, ${score} contra ${opponent}`,
    note: (date) =>
      `Clasificación del ${date}. En la Champions League, el Madrid lidera la fase liga con seis victorias en seis partidos.`,
    fullTables: 'Clasificaciones completas',
  },

  tickets: {
    title: 'Elige tu asiento',
    lede: (max) => `Elige un partido, luego un sector del Bernabéu y después hasta ${max} asientos.`,
    match: 'Partido',
    idle: 'Señala un sector para ver su precio y luego selecciónalo.',
    directors: 'Palco de honor, no está a la venta',
    soldOut: 'Agotado',
    priceLeft: (price, free) => `${price}, quedan ${free} asientos`,
    legend: 'Precios para este partido',
    block: 'Sector',
    choose: 'Elige en el mapa o en esta lista',
    optionSold: 'agotado',
    optionLeft: (price, free) => `${price}, quedan ${free}`,
    aSeat: 'por asiento',
    view: (id) => `La vista desde el sector ${id}`,
    viewNote: 'Un esbozo del ángulo y la altura, no una fotografía.',
    best: 'Elegir los mejores por mí',
    bestCount: (count) => (count === 1 ? '1 asiento' : `${count} asientos juntos`),
    bestNone: (count) =>
      count === 1
        ? 'No quedan asientos libres en este sector. Prueba con otro.'
        : `No hay ${count} asientos libres juntos en este sector. Prueba con menos o con otro sector.`,
    seatsIn: (id) => `Asientos del sector ${id}`,
    pitchSide: 'El campo queda de este lado',
    seat: (row, seat) => `Fila ${row}, asiento ${seat}`,
    taken: 'ocupado',
    hint: (max) => `Selecciona hasta ${max} asientos libres. La fila 1 es la más cercana al campo.`,
    total: 'Total',
    reserve: (count) =>
      count === 0 ? 'Reservar asientos' : `Reservar ${count} ${count === 1 ? 'asiento' : 'asientos'}`,
    empty: (match) =>
      `Aún no has elegido sector. Los sectores están coloreados según el precio y los rayados están agotados para el ${match}.`,
    tbc: 'horario por confirmar',
    reserved: 'Asientos reservados',
    when: 'Cuándo',
    seats: 'Asientos',
    reference: 'Referencia',
    demo: 'Esto es una demostración. No se ha reservado ningún asiento ni se ha cobrado nada.',
    again: 'Reservar otros asientos',
    tiers: ['Grada baja', 'Primer anfiteatro', 'Segundo anfiteatro', 'Tercer anfiteatro'],
    stands: {
      este: 'Lateral Este',
      se: 'Córner sureste',
      sur: 'Fondo Sur',
      so: 'Córner suroeste',
      oeste: 'Lateral Oeste',
      no: 'Córner noroeste',
      norte: 'Fondo Norte',
      ne: 'Córner noreste',
    },
  },

  news: {
    title: 'Actualidad',
    all: 'Todas las noticias',
  },

  squad: {
    title: 'Primer equipo',
    position: 'Posición',
    all: (count) => `Los ${count}`,
    plural: {
      Goalkeeper: 'Porteros',
      Defender: 'Defensas',
      Midfielder: 'Centrocampistas',
      Forward: 'Delanteros',
    },
    positions: {
      Goalkeeper: 'Portero',
      Defender: 'Defensa',
      Midfielder: 'Centrocampista',
      Forward: 'Delantero',
    },
    roles: { Captain: 'Capitán', 'Vice-captain': 'Segundo capitán' },
    open: (name) => `Sobre ${name}`,
  },

  player: {
    close: 'Cerrar',
    previous: 'Anterior',
    next: 'Siguiente',
    born: 'Nacimiento',
    bornValue: (date, place, age) => `${date} en ${place}, ${age} años`,
    height: 'Altura',
    since: 'En el primer equipo desde',
    from: 'Llegó desde',
    academy: 'La Fábrica, la cantera del club',
    league: 'LaLiga con el Madrid',
    leagueValue: (matches, goals, keeper) =>
      keeper ? `${matches} partidos` : `${matches} partidos, ${goals} ${goals === 1 ? 'gol' : 'goles'}`,
    caps: (country) => `Internacionalidades con ${country}`,
    capsValue: (caps, goals, keeper) =>
      keeper ? `${caps}` : `${caps}, con ${goals} ${goals === 1 ? 'gol' : 'goles'}`,
    asOf: (date) => `Cifras de liga según la última actualización de Wikipedia, del ${date}.`,
    noPhoto: 'Todavía no hay una foto de libre uso de este jugador.',
  },

  eleven: {
    title: 'Haz tu once',
    lede: 'Elige un dibujo, toca una posición y complétala con la plantilla. Tu equipo se guarda en este dispositivo.',
    formation: 'Sistema',
    pitch: 'Tu equipo',
    empty: (position) => `${position}, sin elegir`,
    filled: (position, name) => `${position}, ${name}`,
    short: { Goalkeeper: 'POR', Defender: 'DEF', Midfielder: 'CEN', Forward: 'DEL' },
    idle: 'Elige una posición en el campo para ver quién puede jugar ahí.',
    who: (positions) => `${positions} de la plantilla`,
    placed: 'en el campo',
    progress: (count) => `${count} de 11 elegidos`,
    done: 'Tu once está listo.',
    clear: 'Empezar de nuevo',
  },

  women: {
    title: 'El Femenino',
    lede: (coach, ground) =>
      `El Real Madrid Femenino juega en la Liga F y, como local, en el ${ground}. ${coach} es el entrenador.`,
    asOf: (date) => `Plantilla según figuraba el ${date}.`,
    captain: 'Capitana',
  },

  basketball: {
    title: 'Baloncesto',
    lede: (coach, arena) => `Liga Endesa y Euroliga, como local en el ${arena}. ${coach} es el entrenador.`,
    photoAlt:
      'Jugadores del Real Madrid, de blanco, reunidos sobre la pista durante un partido de Euroliga en Estambul',
    roster: 'Plantilla 2026/27',
    positions: {
      PG: 'Base',
      G: 'Escolta',
      GF: 'Escolta-alero',
      F: 'Alero',
      PF: 'Ala-pívot',
      FC: 'Ala-pívot y pívot',
      C: 'Pívot',
    },
    captain: 'Capitán',
  },

  records: {
    title: 'El libro de récords',
    show: 'Mostrar',
    goals: 'Goles',
    matches: 'Partidos',
    golden: 'Balón de Oro',
    goalsNote: 'Máximos goleadores del club en partidos oficiales.',
    matchesNote: 'Jugadores con más partidos oficiales en el club.',
    goldenNote: (count, players) =>
      `${count} Balones de Oro, ganados por ${players} jugadores mientras estaban en el club.`,
    goalsValue: (value) => `${value} goles`,
    matchesValue: (value) => `${value} partidos`,
  },

  clasico: {
    title: 'El Clásico',
    lede: (played, date) => `${played} partidos oficiales contra el Barcelona desde 1902. Datos hasta el ${date}.`,
    wins: 'Victorias del Real Madrid',
    draws: 'Empates',
    losses: 'Victorias del Barcelona',
    goals: (scored, conceded) => `Goles: ${scored} del Madrid, ${conceded} del Barcelona.`,
    byCompetition: 'Por competición',
    competition: 'Competición',
    played: 'Jugados',
  },

  matchday: {
    title: 'Cómo llegar al Bernabéu',
    metro: 'Metro',
    metroText: (line, station) =>
      `Línea ${line} hasta ${station}. La estación lleva el nombre del estadio y sale justo a su lado.`,
    bus: 'Autobús',
    busText: 'Líneas de la EMT con parada junto al estadio:',
    train: 'Tren',
    trainText: 'Cercanías hasta Nuevos Ministerios y unos quince minutos a pie subiendo por la Castellana.',
    address: 'Dirección',
    check: 'Consulta Metro de Madrid y la EMT antes de salir. Los servicios cambian los días de partido.',
    figures: 'El estadio en cifras',
    capacity: 'Aforo',
    opened: 'Inauguración',
    pitch: 'Terreno de juego',
    roof: 'Cubierta',
    roofValue: 'Retráctil',
    record: 'Récord de asistencia',
    recordValue: (crowd, opponent, date) => `${crowd} contra el ${opponent}, ${date}`,
  },

  coaches: {
    title: 'En el banquillo',
    role: 'Entrenador',
    photoAlt: 'José Mourinho, sentado, con un jersey claro de cremallera',
    before: 'Cuatro que se sentaron allí antes que él',
  },

  teams: {
    title: 'Equipos',
  },

  history: {
    title: 'Desde 1902',
    lede: 'Once momentos que hicieron al club, de una reunión en Madrid a un estadio con una cubierta que se cierra.',
  },

  legends: {
    title: 'Leyendas',
    lede: 'Diez jugadores que hicieron de la camiseta lo que es, de la primera Copa de Europa a la decimoquinta.',
    span: 'De 1953 a 2025',
  },

  honours: {
    title: 'Quince Copas de Europa',
    lede: (year) =>
      `Ningún club ha ganado más veces la competición. Las cinco primeras llegaron seguidas y la decimoquinta, en Wembley en ${year}.`,
    years: 'Temporadas en las que el Real Madrid ganó la Copa de Europa',
    also: 'También en la sala de trofeos:',
    and: 'y',
  },

  stadium: {
    photoAlt: 'El interior del Bernabéu visto desde la grada más alta, con la cubierta cerrada sobre el césped',
    title: 'El Bernabéu por dentro',
    body: 'El tour recorre la sala de trofeos, sube hasta la vista desde la grada más alta y baja hasta el borde del césped. Calcula unos noventa minutos. Los días de partido el recorrido es más corto y cierra cinco horas antes del inicio.',
    book: 'Reservar el tour',
    hours: 'Horarios y precios',
  },

  bands: {
    title: 'Entradas, socios y tienda',
    tickets: {
      title: 'Entradas',
      text: 'Getafe, Levante y LASK ya están a la venta. Los socios reservan primero.',
      action: 'Elige tu asiento',
    },
    members: {
      title: 'Madridistas',
      text: 'Hazte madridista y consigue reserva prioritaria, precios de socio y un carné con tu nombre.',
      action: 'Hazte madridista',
    },
    store: {
      title: 'Tienda',
      text: 'Primera, segunda y tercera equipación 2026/27, con nombre y dorsal estampados por encargo.',
      action: 'Ver las equipaciones',
    },
  },

  footer: {
    top: 'Real Madrid, volver arriba',
    nav: 'Pie de página',
    club: 'Club',
    legends: 'Leyendas',
    history: 'Historia',
    trophies: 'Sala de trofeos',
    foundation: 'Fundación',
    football: 'Fútbol',
    firstTeam: 'Primer equipo',
    staff: 'Cuerpo técnico',
    women: 'Femenino',
    academy: 'Cantera',
    matches: 'Partidos y clasificaciones',
    basketball: 'Baloncesto',
    roster: 'Plantilla',
    schedule: 'Calendario',
    tickets: 'Entradas',
    fans: 'Afición',
    supporters: 'Peñas',
    help: 'Ayuda y contacto',
    records: 'Libro de récords',
    travel: 'Cómo llegar',
    eleven: 'Haz tu once',
    disclaimer:
      'Este es un concepto de rediseño no oficial hecho como práctica. No está afiliado al Real Madrid C. F. ni cuenta con su respaldo; el escudo y el nombre son marcas del club. El calendario, los resultados y la clasificación eran correctos el 25 de diciembre de 2026. Las noticias, los precios de las entradas y la disponibilidad de asientos son ilustrativos, y nunca se realiza ninguna reserva.',
    photos: 'Fotos de Wikimedia Commons:',
    by: 'de',
    cropped: 'Recortadas para encajar.',
    portraits: (count) => `Créditos de los retratos (${count})`,
  },

  countries: {
    Belgium: 'Bélgica',
    Ukraine: 'Ucrania',
    Spain: 'España',
    Brazil: 'Brasil',
    England: 'Inglaterra',
    France: 'Francia',
    Germany: 'Alemania',
    Netherlands: 'Países Bajos',
    Uruguay: 'Uruguay',
    Türkiye: 'Turquía',
    Portugal: 'Portugal',
    Morocco: 'Marruecos',
    "Côte d'Ivoire": 'Costa de Marfil',
    Denmark: 'Dinamarca',
    Sweden: 'Suecia',
    Colombia: 'Colombia',
    Italy: 'Italia',
  },
}
