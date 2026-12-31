import terraza from '../assets/screenshots/terraza-pineda.webp'
import trofi from '../assets/logos/trofi.webp'

// `kind` is a key under "projects" in the translations.
// `code` buttons are labelled GitHub, plus the part name when there is more than one repo.
export const centramed = {
  id: 'centramed',
  name: 'Centramed',
  kind: 'medical',
  stack: ['Django', 'FastAPI', 'AWS'],
  live: 'https://www.gastroenterologydiagnosticscenter.com/',
}

export const projects = [
  {
    id: 'terraza',
    name: 'Terraza Pineda',
    kind: 'booking',
    stack: ['React', 'Tailwind CSS', 'Python', 'Django', 'DRF'],
    image: terraza,
    live: 'https://terrazapineda-app.netlify.app/',
    code: [
      { part: 'Frontend', url: 'https://github.com/nicreasquemiguel/TerrazaPineda_Frontend' },
      { part: 'Backend', url: 'https://github.com/nicreasquemiguel/TerrazaPineda_Backend' },
    ],
  },
  {
    id: 'aribella',
    name: 'AribellaMedSpa',
    kind: 'spa',
    stack: ['React', 'Tailwind CSS'],
    live: 'https://aribellamedspa.com/',
  },
  {
    id: 'trofi',
    name: 'Trofi App',
    kind: 'tournaments',
    stack: [],
    logo: trofi,
    inProgress: true,
    live: 'https://www.trofi.club/',
  },
]
