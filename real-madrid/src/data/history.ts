import type { Text } from '../i18n/lang'

export interface Moment {
  year: number
  title: Text
  text: Text
}

/* Eleven turning points, oldest first. */
export const moments: Moment[] = [
  {
    year: 1902,
    title: { en: 'Madrid Football Club', es: 'Madrid Foot-Ball Club' },
    text: {
      en: 'The club is founded on 6 March. The first shirt is white, and it has stayed white ever since.',
      es: 'El club se funda el 6 de marzo. La primera camiseta es blanca, y blanca se ha quedado desde entonces.',
    },
  },
  {
    year: 1920,
    title: { en: 'Real', es: 'Real' },
    text: {
      en: 'King Alfonso XIII grants the title “Real”, and a crown goes on top of the crest.',
      es: 'El rey Alfonso XIII concede el título de «Real» y la corona pasa a rematar el escudo.',
    },
  },
  {
    year: 1947,
    title: { en: 'A new home in Chamartín', es: 'Una casa nueva en Chamartín' },
    text: {
      en: 'The new stadium opens on 14 December. In 1955 it takes the name of the president who built it, Santiago Bernabéu.',
      es: 'El nuevo estadio se inaugura el 14 de diciembre. En 1955 toma el nombre del presidente que lo levantó, Santiago Bernabéu.',
    },
  },
  {
    year: 1956,
    title: { en: 'The first European Cup', es: 'La primera Copa de Europa' },
    text: {
      en: 'Madrid win the first final in Paris, then the next four as well.',
      es: 'El Madrid gana la primera final en París y, después, también las cuatro siguientes.',
    },
  },
  {
    year: 1966,
    title: { en: 'The Yé-yé side', es: 'El Madrid yeyé' },
    text: {
      en: 'A team made up entirely of Spanish players wins the sixth, in Brussels.',
      es: 'Un equipo formado solo por jugadores españoles gana la Sexta en Bruselas.',
    },
  },
  {
    year: 1998,
    title: { en: 'La Séptima', es: 'La Séptima' },
    text: {
      en: 'A goal from Mijatović in Amsterdam ends a wait of thirty-two years.',
      es: 'Un gol de Mijatović en Ámsterdam pone fin a una espera de treinta y dos años.',
    },
  },
  {
    year: 2000,
    title: { en: 'Club of the century', es: 'El club del siglo' },
    text: {
      en: 'FIFA names Real Madrid the best club of the twentieth century.',
      es: 'La FIFA nombra al Real Madrid mejor club del siglo XX.',
    },
  },
  {
    year: 2002,
    title: { en: 'A hundred years, and a volley', es: 'Cien años y una volea' },
    text: {
      en: 'In the centenary year Zidane’s left-footed volley at Hampden Park wins La Novena.',
      es: 'En el año del centenario, la volea de zurda de Zidane en Hampden Park da La Novena.',
    },
  },
  {
    year: 2014,
    title: { en: 'La Décima', es: 'La Décima' },
    text: {
      en: 'An equaliser in the third minute of stoppage time in Lisbon, then three more goals in extra time.',
      es: 'Un empate en el tercer minuto del descuento en Lisboa y, después, tres goles más en la prórroga.',
    },
  },
  {
    year: 2018,
    title: { en: 'Three in a row', es: 'Tres seguidas' },
    text: {
      en: 'Victory in Kyiv makes it three Champions Leagues running, thirteen in all.',
      es: 'La victoria en Kiev completa tres Champions League consecutivas, trece en total.',
    },
  },
  {
    year: 2024,
    title: { en: 'The fifteenth, and a new Bernabéu', es: 'La Decimoquinta y un nuevo Bernabéu' },
    text: {
      en: 'The fifteenth European Cup comes at Wembley, in the season the rebuilt Bernabéu first plays under a closed roof.',
      es: 'La decimoquinta Copa de Europa llega en Wembley, en la temporada en la que el Bernabéu renovado juega por primera vez con la cubierta cerrada.',
    },
  },
]
