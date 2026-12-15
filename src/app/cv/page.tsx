import type { Metadata } from 'next'
import Link from 'next/link'
import { Source_Sans_3 } from 'next/font/google'
import styles from './cv.module.scss'

const headingFont = Source_Sans_3({
  subsets: ['latin'],
  weight: ['600', '700'],
})

export const metadata: Metadata = {
  title: 'CV – Jesper Strange Klitgaard',
  description:
    'CV for Jesper Strange Klitgaard, frontend udvikler med 25+ års erfaring.',
}

type Project = { name: string; stack?: string; text: string }
type Job = {
  freelance?: boolean
  period: string
  company: string
  role?: string
  keywords?: string
  intro?: string
  projects?: Project[]
  bullets?: string[]
}

const skills: [string, string][] = [
  ['Fokus', 'User-experience, User-interaction, Animation, Design'],
  ['Kerne', 'TypeScript, JavaScript, CSS, HTML, C-Sharp'],
  [
    'Frameworks',
    'React, Gatsby, Vue, Next, Meteor, Anime, Lottie, Three, Knockout, jQuery',
  ],
  ['Værktøjer', 'Claude, Gemini, Figma, Sketch, Photoshop, Unity, Flash, Flex'],
]

const languages: [string, string][] = [
  ['Engelsk', 'Flydende'],
  ['Dansk', 'Modersmål'],
]

const jobs: Job[] = [
  {
    period: '2024 > 2026',
    company: 'Projectum/Context&',
    role: 'Senior frontend developer',
    keywords: 'React JS, PowerApps, DataVerse',
    projects: [
      {
        name: 'Projectum XPM',
        text: "Udvikling og optimering af skalerbare custom webapplikationer og komponenter i Power Platformen med fokus på React og TypeScript. Fra UX/UI-mockup til færdig integration med backend og API'er, med fokus på responsivt design, brugervenlighed og kodekvalitet, samt code reviews, test og dokumentation.",
      },
    ],
  },
  {
    period: '2018 > 2024',
    company: 'Freelance Frontend udvikler',
    freelance: true,
    intro:
      'Arbejder på et bredt spektrum af projekter for både mindre og større virksomheder, og leverer komplette full-stack website-løsninger ved hjælp af mange forskellige tech-stacks. Udvalgte projekter:',
    projects: [
      {
        name: 'Danish Crown Design Hub',
        stack: 'Vue.js',
        text: `En farverig og animationsrig hjemmeside, der fortalte historien om Danish Crowns brand redesign, med videoer og avancerede sideovergange. Bygget i Vue.js til mobil, tablet og desktop (sustainablefuture.danishcrown.com, ikke længere i brug).`,
      },
      {
        name: 'Kontrapunkt.com',
        stack: 'React (Gatsby.js/Typescript), Emotion, Dato CMS',
        text: `Ny corporate hjemmeside til det internationale brandbureau Kontrapunkt, med tekst, grafik, video, lyd, Lottie-animationer og scrolleinteraktioner. Designerne byggede selv hver case-side i CMS'et ud fra React-komponenter, så hver side fik præcis det udseende, de ønskede.`,
      },
      {
        name: 'Chainalysis.com',
        stack: 'WordPerfect',
        text: "Farverig og dynamisk hjemmeside med kraftig brug af animation og interaktion til at formidle Chainalysis' produktlinje, bygget sammen med en backend-udvikler og en designer.",
      },
      {
        name: 'Paralenz.com',
        stack: 'React (Meteor.js/Typescript), Shopify',
        text: `Hjemmeside og webshop til producenten af undervandskameraer, med video, animationer, parallakseffekter og 3D (three.js) til at vise kameraernes egenskaber. Bygget sammen med en backend-udvikler og en designer.`,
      },
    ],
  },
  {
    period: '2021 > 2023',
    company: 'Falck',
    role: 'Frontend konsulent',
    keywords:
      'Vanilla JS, React JS, ES6, Responsive design, WCAG compliant HTML, C#, Scrum, Azure',
    projects: [
      {
        name: 'Falck.dk vedligeholdelse',
        stack: 'Vanilla JS og CSS med C#/Razor',
        text: `Eneste frontend-udvikler på Falcks hovedwebsite og selvbetjeningssider. Vedligehold og nyudvikling af 30+ komponenter med fokus på tilgængelighed og responsivitet.`,
      },
      {
        name: 'Falck.dk opgradering',
        stack: 'React 18, Storybook',
        text: `Porterede Falck.dk fra C#/Razor til React 18 ved at omskrive 30+ komponenter til React og SCSS, rydde op i tredjepartsbiblioteker og opgradere build fra Gulp til WebPack. Komponenterne kom i et Storybook-bibliotek til designere og udviklere.`,
      },
      {
        name: 'Behandlings booking web-app',
        stack: 'React 18, Storybook',
        text: `Byggede første fase af Falcks nye selvbetjenings-app til behandlingsbooking i React oven på en eksisterende backend: ca. 20 komponenter og et dynamisk trin-for-trin-flow. WCAG-kompatibel og responsiv, i tæt samarbejde med Falcks design- og UX-team.`,
      },
    ],
  },
  {
    period: '2021',
    company: 'LEGO',
    role: 'Frontend konsulent',
    keywords:
      'Gatsby JS, ES6, Typescript, Responsive design, WCAG compliant HTML5, Scrum, Remote team',
    projects: [
      {
        name: 'education.lego.com',
        stack: 'React (Gatsby), Styled components, Storybook',
        text: 'Vedligehold og nyudvikling med fokus på tilgængelighed på LEGOs uddannelseswebsite, brugt af skoler primært i USA og Kina. Mange CMS-styrede komponenter, der skulle fungere på alle enheder og på flere sprog, bl.a. kinesisk, og tåle forskelligt redaktørindhold.',
      },
    ],
  },
  {
    period: '2020 > 2021',
    company: 'NETS',
    role: 'Frontend konsulent',
    keywords: 'Figma, Responsive design, WCAG compliant HTML5, Remote team',
    projects: [
      {
        name: 'NemLogin projekt',
        text: `Som en del af NETS' UX-team "oversatte" jeg Figma-designs til WCAG-kompatible, pixel-perfekte HTML- og JavaScript-prototyper, som backend-teamet overtog til implementering.`,
      },
    ],
  },
  {
    period: '2017 > 2018',
    company: 'Remotely',
    role: 'Senior Frontend udvikler',
    intro:
      'Arbejder med full-stack udvikling af banebrydende webapplikationer og intuitiv websideinteraktion. Remotely var en nyligt oprettet virksomhed med en vision om at have fjernudviklere, der arbejder på alle typer projekter på tværs af landet. Mens jeg arbejdede der, var jeg involveret i mange typer projekter og prototyper, men desværre klarede virksomheden det ikke på grund af mangel på opgaver.',
    bullets: ['bunkerone.com', '2017overview.genmab.com'],
  },
  {
    period: '2009 > 2017',
    company: 'eBay Scandinavia',
    role: 'Senior Frontend udvikler',
    keywords:
      'Javascript, Typescript, ES6, Responsive design, WCAG compliant HTML5, C#',
    intro:
      'Udvikler på et internt system for bilforhandlere kaldet Bilinfo. Ledte frontend-udviklingen under migrationen fra en gammel Windows-applikation til en moderne webapplikation.',
  },
  {
    period: '2000 > 2009',
    company: 'BilBasen',
    role: 'Web udvikler',
    intro:
      'Udviklede en magasin-hjemmeside (Bil Magasinet) og det tilhørende CMS. Et CMS, der endte med at være hoved-CMS til alle magasiner under "Forlaget Benjamin".',
    bullets: [
      'Overtog udviklingen og vedligeholdelsen af et internt tidsregistreringssystem skrevet i Classic ASP og MySQL.',
      "Udviklede utallige hjemmesider og tilhørende CMS'er til forskellige bilforhandlere.",
      'Udviklede 500+ flash-bannere til BilBasen.',
      'Og meget mere.',
    ],
  },
]

export default function CV() {
  return (
    <main
      className={styles.page}
      lang="da"
      style={
        {
          '--cvheadingfont': headingFont.style.fontFamily,
        } as React.CSSProperties
      }
    >
      <div className={styles.inner}>
        <Link href="/" className={styles.back}>
          ← Forside
        </Link>
        <div className={styles.intro}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className={styles.photo}
            src="/cv-profile.webp"
            alt="Jesper Strange Klitgaard"
            width={200}
            height={300}
          />
          <h1 className={styles.title}>Jesper Strange Klitgaard</h1>
          <p className={styles.lead}>
            Engageret og passioneret Frontend Udvikler med 25+ års erfaring i
            krydsfeltet mellem webudvikling, interaktionsdesign og digital
            grafik. Jeg brænder for at skabe fremragende brugeroplevelser, hvor
            æstetik og funktionalitet går hånd i hånd – løftet af et skarpt øje
            for designdetaljer, gennemtænkt UI/UX og gennemtænkte
            interaktionsanimationer.
          </p>
          <ul className={styles.meta}>
            <li>
              <a href="mailto:jesper@strangeklitgaard.dk">
                jesper@strangeklitgaard.dk
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/jesperkc/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href="https://github.com/jesperkc"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </li>
            <li>
              <a href="/CV-Jesper-Strange-Klitgaard.pdf">Download CV som PDF</a>
            </li>
          </ul>
        </div>

        <h2 className={styles.heading}>Nøgleord &amp; teknologier</h2>
        <dl className={styles.skills}>
          {skills.map(([label, items]) => (
            <div key={label} className={styles.skillRow}>
              <dt>{label}</dt>
              <dd>{items}</dd>
            </div>
          ))}
        </dl>

        <h2 className={styles.heading}>Sprog</h2>
        <dl className={styles.skills}>
          {languages.map(([label, level]) => (
            <div key={label} className={styles.skillRow}>
              <dt>{label}</dt>
              <dd>{level}</dd>
            </div>
          ))}
        </dl>

        <h2 className={`${styles.heading} ${styles.experience}`}>Erfaring</h2>
        {jobs.map((job) => (
          <section key={job.period + job.company} className={styles.job}>
            <div className={styles.period}>{job.period}</div>
            <div
              className={`${styles.content} ${
                job.freelance ? styles.freelance : ''
              }`}
            >
              <div className={job.freelance ? styles.box : undefined}>
                <h3 className={styles.company}>{job.company}</h3>
                {job.role && <p className={styles.role}>{job.role}</p>}
                {job.keywords && (
                  <ul className={styles.tags}>
                    {job.keywords.split(', ').map((k) => (
                      <li key={k}>{k}</li>
                    ))}
                  </ul>
                )}
                {job.intro && <p>{job.intro}</p>}
                {job.projects?.map((p) => (
                  <div key={p.name} className={styles.project}>
                    <h4>{p.name}</h4>
                    {p.stack && (
                      <ul className={styles.tags}>
                        {p.stack.split(', ').map((k) => (
                          <li key={k}>{k}</li>
                        ))}
                      </ul>
                    )}
                    <p>{p.text}</p>
                  </div>
                ))}
                {job.bullets && (
                  <ul>
                    {job.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}
