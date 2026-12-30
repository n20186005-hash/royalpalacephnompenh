import en from './travel-map/en.json';
import km from './travel-map/km.json';
import zh from './travel-map/zh.json';

export const travelMapSlug = 'phnom-penh-travel-map';

const copyByLang = { en, km, zh };

export function travelMapCopy(lang: string) {
  return copyByLang[lang as keyof typeof copyByLang] ?? km;
}

// Positions are schematic; the route list supplies names and travel guidance.
export const mapRoutes = [
  {
    id: 'culture', color: '#984411', dash: '6 3',
    line: 'M135 228 Q143 219 121 206 T142 180',
    points: [[135, 228], [121, 206], [142, 180]],
    links: ['palace-walking-route', 'nearby/national-museum-of-cambodia', 'nearby/wat-ounalom'],
  },
  {
    id: 'nature', color: '#24603f', dash: '2 4',
    line: 'M51 309 H91 Q103 309 112 283',
    points: [[51, 309], [91, 309], [112, 283]],
    links: ['nearby/independence-monument', 'nearby/norodom-sihanouk-memorial', 'nearby/cambodia-vietnam-friendship-monument'],
  },
  {
    id: 'river', color: '#215f99', dash: '10 4',
    line: 'M169 259 Q171 233 166 212 T164 173 Q163 139 152 123',
    points: [[169, 259], [164, 173], [152, 123]],
    links: ['nearby/chaktomuk-conference-hall', 'nearby/sisowath-quay', 'nearby/phnom-penh-night-market'],
  },
  {
    id: 'family', color: '#713d83', dash: '8 3 2 3',
    line: 'M57 165 Q68 134 93 104 Q103 109 119 118',
    points: [[57, 165], [93, 104], [119, 118]],
    links: ['nearby/central-market', 'nearby/wat-phnom', 'https://sosoro.nbc.org.kh/'],
  },
  {
    id: 'country', color: '#8c4251', dash: '10 3 2 3',
    line: 'M55 451 L134 460 Q148 440 159 407 Q152 440 175 457 L219 468',
    points: [[55, 451], [159, 407], [219, 468]],
    links: [null, null, null],
  },
];

export const mapSources = [
  'https://tourismcambodia.org/provinces/search/detail/127/royal-palace-1548301051',
  'https://www.cambodiamuseum.info/en_information_visitors.html',
  'https://ctb.gov.kh/travel-tips/25',
  'https://ctb.gov.kh/travel-tips/9',
  'https://sosoro.nbc.org.kh/',
  'https://silverkris.singaporeair.com/experience/nature-adventure/koh-dach-phnom-penh/',
  'https://walkaboutmonkey.com/bicycle-your-way-to-silk-island/',
  'https://www.arrival.gov.kh/',
  'https://www.gov.uk/foreign-travel-advice/cambodia/getting-help',
  'https://mapcarta.com/W389832396',
  'https://www.gov.uk/foreign-travel-advice/cambodia/safety-and-security',
];
