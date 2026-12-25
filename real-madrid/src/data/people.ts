import type { Dict } from '../i18n/en'
import type { Text } from '../i18n/lang'

const files = import.meta.glob<string>('../assets/people/*.webp', {
  eager: true,
  import: 'default',
})

/** URL of a portrait in src/assets/people, or undefined when there is no free photo. */
export const portrait = (slug: string): string | undefined => files[`../assets/people/${slug}.webp`]

export type Country = keyof Dict['countries']

export type Position = 'Goalkeeper' | 'Defender' | 'Midfielder' | 'Forward'

export const positions: Position[] = ['Goalkeeper', 'Defender', 'Midfielder', 'Forward']

export interface Player {
  number: number
  name: string
  slug: string
  position: Position
  country: Country
  /** Name used where space is tight. Defaults to the last word of the name. */
  short?: string
  role?: 'Captain' | 'Vice-captain'
}

/* First-team squad as registered for 2026/27. */
export const squad: Player[] = [
  { number: 1, name: 'Thibaut Courtois', slug: 'thibaut-courtois', position: 'Goalkeeper', country: 'Belgium' },
  { number: 13, name: 'Andriy Lunin', slug: 'andriy-lunin', position: 'Goalkeeper', country: 'Ukraine' },

  { number: 2, name: 'Raúl Asencio', slug: 'raul-asencio', position: 'Defender', country: 'Spain' },
  { number: 3, name: 'Éder Militão', slug: 'eder-militao', position: 'Defender', country: 'Brazil' },
  { number: 4, name: 'Dean Huijsen', slug: 'dean-huijsen', position: 'Defender', country: 'Spain' },
  { number: 12, name: 'Trent Alexander-Arnold', short: 'Trent', slug: 'trent-alexander-arnold', position: 'Defender', country: 'England' },
  { number: 16, name: 'Ibrahima Konaté', slug: 'ibrahima-konate', position: 'Defender', country: 'France' },
  { number: 17, name: 'Marc Cucurella', slug: 'marc-cucurella', position: 'Defender', country: 'Spain' },
  { number: 18, name: 'Álvaro Carreras', slug: 'alvaro-carreras', position: 'Defender', country: 'Spain' },
  { number: 22, name: 'Antonio Rüdiger', slug: 'antonio-rudiger', position: 'Defender', country: 'Germany' },
  { number: 23, name: 'Ferland Mendy', slug: 'ferland-mendy', position: 'Defender', country: 'France' },
  { number: 24, name: 'Denzel Dumfries', slug: 'denzel-dumfries', position: 'Defender', country: 'Netherlands' },

  { number: 5, name: 'Jude Bellingham', slug: 'jude-bellingham', position: 'Midfielder', country: 'England' },
  { number: 6, name: 'Eduardo Camavinga', slug: 'eduardo-camavinga', position: 'Midfielder', country: 'France' },
  { number: 8, name: 'Federico Valverde', slug: 'federico-valverde', position: 'Midfielder', country: 'Uruguay', role: 'Captain' },
  { number: 14, name: 'Aurélien Tchouaméni', slug: 'aurelien-tchouameni', position: 'Midfielder', country: 'France' },
  { number: 15, name: 'Arda Güler', slug: 'arda-guler', position: 'Midfielder', country: 'Türkiye' },
  { number: 20, name: 'Bernardo Silva', short: 'Bernardo', slug: 'bernardo-silva', position: 'Midfielder', country: 'Portugal' },
  { number: 27, name: 'Thiago Pitarch', slug: 'thiago-pitarch', position: 'Midfielder', country: 'Spain' },

  { number: 7, name: 'Vinícius Júnior', short: 'Vinícius', slug: 'vinicius-junior', position: 'Forward', country: 'Brazil', role: 'Vice-captain' },
  { number: 9, name: 'Endrick', slug: 'endrick', position: 'Forward', country: 'Brazil' },
  { number: 10, name: 'Kylian Mbappé', slug: 'kylian-mbappe', position: 'Forward', country: 'France' },
  { number: 11, name: 'Rodrygo', slug: 'rodrygo', position: 'Forward', country: 'Brazil' },
  { number: 19, name: 'Carlos Espí', slug: 'carlos-espi', position: 'Forward', country: 'Spain' },
  { number: 21, name: 'Brahim Díaz', short: 'Brahim', slug: 'brahim-diaz', position: 'Forward', country: 'Morocco' },
  { number: 25, name: 'Yan Diomande', slug: 'yan-diomande', position: 'Forward', country: "Côte d'Ivoire" },
]

/** "Courtois", "Vinícius": the name that goes on the back of the shirt. */
export const shortName = (player: Player) => player.short ?? (player.name.split(' ').pop() as string)

export const headCoach = {
  name: 'José Mourinho',
  slug: 'jose-mourinho',
  note: {
    en: 'Back at the Bernabéu for a second spell. His first, from 2010 to 2013, brought a league title won with a record 100 points.',
    es: 'De vuelta en el Bernabéu para una segunda etapa. La primera, de 2010 a 2013, dejó una Liga ganada con el récord de 100 puntos.',
  } satisfies Text,
}

export const staff: Array<{ role: Text; names: string[] }> = [
  {
    role: { en: 'Assistant coaches', es: 'Segundos entrenadores' },
    names: ['João Tralhão', 'Pedro Machado', 'Sami Khedira'],
  },
  { role: { en: 'Goalkeeper coach', es: 'Entrenador de porteros' }, names: ['Nuno Santos'] },
  { role: { en: 'Fitness coaches', es: 'Preparadores físicos' }, names: ['António Dias', 'Antonio Pintus'] },
  { role: { en: 'Sports science', es: 'Ciencias del deporte' }, names: ['Sandro Carriço'] },
  { role: { en: 'Head analyst', es: 'Jefe de análisis' }, names: ['Roberto Merella'] },
]

/* Chronological, so the list reads as a timeline. */
export const formerCoaches: Array<{ name: string; years: string; record: Text }> = [
  {
    name: 'Miguel Muñoz',
    years: '1960–1974',
    record: {
      en: 'Nine league titles and two European Cups in fourteen seasons, the longest reign the bench has seen.',
      es: 'Nueve Ligas y dos Copas de Europa en catorce temporadas, la etapa más larga que ha visto el banquillo.',
    },
  },
  {
    name: 'Vicente del Bosque',
    years: '1999–2003',
    record: {
      en: 'Two Champions Leagues and two league titles in under four years.',
      es: 'Dos Champions League y dos Ligas en menos de cuatro años.',
    },
  },
  {
    name: 'Zinedine Zidane',
    years: '2016–2018, 2019–2021',
    record: {
      en: 'Three Champions Leagues in a row, which no other coach has done.',
      es: 'Tres Champions League seguidas, algo que no ha logrado ningún otro entrenador.',
    },
  },
  {
    name: 'Carlo Ancelotti',
    years: '2013–2015, 2021–2025',
    record: {
      en: 'Fifteen trophies, more than any coach in the club’s history, three of them Champions Leagues.',
      es: 'Quince títulos, más que ningún otro entrenador en la historia del club, tres de ellos Champions League.',
    },
  },
]

export interface Legend {
  name: string
  slug: string
  years: string
  story: Text
  stat: Text
  alt: Text
}

/* Chronological by debut. */
export const legends: Legend[] = [
  {
    name: 'Alfredo Di Stéfano',
    slug: 'alfredo-di-stefano',
    years: '1953–1964',
    story: {
      en: 'The player the modern club was built around. He scored in each of the first five European Cup finals.',
      es: 'El jugador en torno al que se construyó el club moderno. Marcó en las cinco primeras finales de la Copa de Europa.',
    },
    stat: { en: '308 goals', es: '308 goles' },
    alt: {
      en: 'Alfredo Di Stéfano as a young player, holding a ball',
      es: 'Alfredo Di Stéfano de joven, con un balón en las manos',
    },
  },
  {
    name: 'Francisco Gento',
    slug: 'francisco-gento',
    years: '1953–1971',
    story: {
      en: 'The first player to win six European Cups, every one of them from the left wing.',
      es: 'El primer jugador que ganó seis Copas de Europa, todas desde la banda izquierda.',
    },
    stat: { en: '12 league titles', es: '12 Ligas' },
    alt: { en: 'Francisco Gento in a suit in 1971', es: 'Francisco Gento con traje en 1971' },
  },
  {
    name: 'Ferenc Puskás',
    slug: 'ferenc-puskas',
    years: '1958–1966',
    story: {
      en: 'Signed at 31, and still scored four in the 1960 final at Hampden Park.',
      es: 'Llegó con 31 años y aun así marcó cuatro goles en la final de 1960 en Hampden Park.',
    },
    stat: { en: '242 goals in 262 matches', es: '242 goles en 262 partidos' },
    alt: {
      en: 'Ferenc Puskás in a Real Madrid shirt in 1965',
      es: 'Ferenc Puskás con la camiseta del Real Madrid en 1965',
    },
  },
  {
    name: 'Raúl',
    slug: 'raul',
    years: '1994–2010',
    story: {
      en: 'From the academy to the captaincy, with sixteen seasons in the first team.',
      es: 'De la cantera a la capitanía, con dieciséis temporadas en el primer equipo.',
    },
    stat: { en: '741 matches, 323 goals', es: '741 partidos, 323 goles' },
    alt: { en: 'Raúl speaking at an awards event', es: 'Raúl hablando en una gala de premios' },
  },
  {
    name: 'Iker Casillas',
    slug: 'iker-casillas',
    years: '1999–2015',
    story: {
      en: 'Came through La Fábrica as a boy and kept goal for sixteen seasons.',
      es: 'Entró de niño en La Fábrica y defendió la portería durante dieciséis temporadas.',
    },
    stat: { en: '725 matches', es: '725 partidos' },
    alt: {
      en: 'Iker Casillas seated on stage at a conference',
      es: 'Iker Casillas sentado en el escenario de una conferencia',
    },
  },
  {
    name: 'Zinedine Zidane',
    slug: 'zinedine-zidane',
    years: '2001–2006',
    story: {
      en: 'His volley in Glasgow won the ninth European Cup. As coach he added three more in a row.',
      es: 'Su volea en Glasgow dio la novena Copa de Europa. Como entrenador sumó otras tres seguidas.',
    },
    stat: { en: 'La Novena, 2002', es: 'La Novena, 2002' },
    alt: {
      en: 'Zinedine Zidane at a press conference',
      es: 'Zinedine Zidane en una rueda de prensa',
    },
  },
  {
    name: 'Sergio Ramos',
    slug: 'sergio-ramos',
    years: '2005–2021',
    story: {
      en: 'Minute 92:48 in Lisbon: the header that took the 2014 final to extra time and led to La Décima.',
      es: 'Minuto 92:48 en Lisboa: el cabezazo que llevó la final de 2014 a la prórroga y abrió el camino a La Décima.',
    },
    stat: { en: '671 matches, 101 goals', es: '671 partidos, 101 goles' },
    alt: { en: 'Sergio Ramos during an interview', es: 'Sergio Ramos durante una entrevista' },
  },
  {
    name: 'Cristiano Ronaldo',
    slug: 'cristiano-ronaldo',
    years: '2009–2018',
    story: {
      en: 'The club’s record scorer, at more than a goal a game across nine seasons.',
      es: 'El máximo goleador de la historia del club, con más de un gol por partido en nueve temporadas.',
    },
    stat: { en: '450 goals in 438 matches', es: '450 goles en 438 partidos' },
    alt: {
      en: 'Cristiano Ronaldo playing for Portugal',
      es: 'Cristiano Ronaldo jugando con Portugal',
    },
  },
  {
    name: 'Karim Benzema',
    slug: 'karim-benzema',
    years: '2009–2023',
    story: {
      en: 'Fourteen seasons, the last two as captain, and the Ballon d’Or in 2022.',
      es: 'Catorce temporadas, las dos últimas como capitán, y el Balón de Oro en 2022.',
    },
    stat: { en: '354 goals', es: '354 goles' },
    alt: {
      en: 'Karim Benzema in the Real Madrid home shirt',
      es: 'Karim Benzema con la camiseta blanca del Real Madrid',
    },
  },
  {
    name: 'Luka Modrić',
    slug: 'luka-modric',
    years: '2012–2025',
    story: {
      en: 'Nobody has won more trophies in the shirt. Six of them were Champions Leagues.',
      es: 'Nadie ha ganado más títulos con esta camiseta. Seis de ellos fueron Champions League.',
    },
    stat: { en: '28 trophies', es: '28 títulos' },
    alt: { en: 'Luka Modrić playing for Croatia', es: 'Luka Modrić jugando con Croacia' },
  },
]
