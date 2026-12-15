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

const jobs: Job[] = [
  {
    period: '2024 > 2026',
    company: 'Projectum/Context&',
    role: 'Senior frontend developer',
    keywords: 'React JS, PowerApps, DataVerse',
    projects: [
      {
        name: 'Projectum XPM',
        text: "Udvikling og optimering af skalerbare og præstationsstærke custom webapplikationer samt komponenter i Power Platformen med fokus på React og TypeScript. I rollen har jeg med PO arbejdet med nye features fra UX/UI-mockup til færdig integration med backend-services og API'er, altid med et skarpt øje for responsive design, brugervenlighed og kodekvalitet. Udover det nære udviklingsarbejde har jeg haft en rolle i kvalitetssikringen gennem code reviews, test og dokumentation.",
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
        text: 'Danish Crown havde brug for en hjemmeside til at kommunikere deres nye brand redesign sammen med deres nye corporate website. Denne side var farverig og rig på animationer og videoer samt avancerede sideovergange for at understrege redesignets historie. Bygget til at fungere på mobil, tablet og desktop. (sustainablefuture.danishcrown.com, ikke længere i brug).',
      },
      {
        name: 'Kontrapunkt.com',
        stack: 'React (Gatsby.js/Typescript), Emotion, Dato CMS',
        text: 'Kontrapunkt, et internationalt anerkendt brandbureau, ønskede at opgradere deres digitale tilstedeværelse med en ny corporate hjemmeside. Sammen med deres digitale team skabte jeg en spændende ny hjemmeside til dem for at vise det arbejde, de udfører for deres kunder ved hjælp af tekst, grafik, videoer, lyd, Lottie-animationer, mus og scrolleinteraktioner. Hver "case" side blev opbygget af de ansvarlige designere ved hjælp af et CMS, der var knyttet til react-komponenterne, så hver "case" side havde præcis det udseende og følelse, som designeren søgte.',
      },
      {
        name: 'Chainalysis.com',
        stack: 'WordPerfect',
        text: "Sammen med en WordPerfect backend-udvikler og en designer skabte vi en farverig og dynamisk hjemmeside med tung anvendelse af animationer og interaktioner for at formidle Chainalysis' produktlinje.",
      },
      {
        name: 'Paralenz.com',
        stack: 'React (Meteor.js/Typescript), Shopify',
        text: 'Paralenz var en dansk virksomhed, der byggede fantastiske undervandskameraer og havde brug for en ny hjemmeside med tilhørende webshop til at vise og sælge deres produkter. Sammen med en talentfuld backend-udvikler og en ambitiøs designer skabte vi en spændende hjemmeside ved hjælp af videoer, animationer, parallakseffekter og 3D (three.js) for at vise deres kameraers evner og designfunktioner.',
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
        text: 'Ansat, som den eneste frontend-udvikler, til at udføre frontend-arbejde på Falcks hovedwebsite samt deres selvbetjeningssider. Dette omfattede håndtering af mere end 30 eksisterende frontend-komponenter til hovedwebsitet med stor fokus på tilgængelighed og responsivitet samt nyudviklede komponenter. Udover dette vedligeholdtes også selvbetjeningsdelen af Falcks websted, hvor kunder kan logge ind for at administrere deres personlige oplysninger samt interagere med Falck.',
      },
      {
        name: 'Falck.dk opgradering',
        stack: 'React 18, Storybook',
        text: 'Med beslutningen om at opgradere Falck.dk til at køre på den nyeste version af Episerver/Optimizely CMS og til en DotNet Core backend, porterede jeg det eksisterende websted fra C-sharp/Razor til React 18. Dette indebar at omskrive og refaktorere mere end 30 komponenter fra almindelig HTML og vanilla JS/CSS til React 18 og SCSS samt at rydde op i ubrugte tredjepartsbiblioteker og overskydende kode, hvilket gav webstedet et hastighedsboost samt et bedre overblik over frontend-koden. Alle komponenter blev tilføjet til et nyt Storybook-setup som et komponentbibliotek, så designere kunne kontrollere udseendet og følelsen af hver komponent, og udviklere kunne se implementeringsmulighederne. Udover koden opgraderede jeg deres Gulp-setup til en mere moderne løsning i form af WebPack.',
      },
      {
        name: 'Behandlings booking web-app',
        stack: 'React 18, Storybook',
        text: 'De sidste seks måneder hos Falck opstartede og byggede jeg første fase af Falcks nye forbrugerrettede selvbetjeningsweb-app til behandlingsbooking. Denne blev bygget ved hjælp af React oven på en eksisterende booking-backend. Cirka 20 komponenter blev oprettet, der spænder fra brugerdefinerede form-elementer som checkboxe, radioknapper osv. til interaktive kort til valg af behandlingsprofessionelle. Alt blev bygget med stort fokus på responsivitet og tilgængelighed i tæt samarbejde med Falcks interne design- og UX-team. Dette blev placeret oven på et omfattende dynamisk trin-for-trin-flow for hele bookingoplevelsen, som jeg også byggede i React, hvilket vedholdt data gennem bookingflowet og til sidst sendte det til backenden. Det var også et krav, at web-appen skulle være WCAG-kompatibel og fungere problemfrit på mobil, tablet og desktop.',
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
        text: "Frontend-vedligeholdelse og nyudvikling med fokus på tilgængelighed på LEGO's uddannelseswebsite, som er meget brugt af uddannelsesinstitutioner primært i USA og Kina. Teamet havde en meget stor kodebase med et stort antal tilpasselige komponenter forbundet til CMS'et. Alle disse komponenter skulle fungere på alle enheder og understøtte flere sprog, herunder kinesisk mandarin. Det betød, at hver komponent grundigt skulle testes i en række forskellige scenarier, og at der ved opbygningen skulle tages højde for, hvilket indhold indholdsstyrerne kunne tilføre komponenten, så alt så pixel-perfekt ud.",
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
        text: 'NETS oplevede en uoverensstemmelse mellem, hvad designere skabte, og hvad udviklerne byggede. Som en del af NETS\' UX-team blev jeg ansat til at "oversætte" design til kode og udvikle WCAG-kompatible pixel-perfekte HTML-prototyper til udviklingsteamet. Dette betød at modtage en komponent i Figma fra UX-teamet, drøfte de mulige anvendelser med dem og skrive HTML og JavaScript-logikken for disse komponenter. Koden blev derefter overleveret til backend-teamet til implementering i deres kode.',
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
        <h1 className={styles.title}>Jesper Strange Klitgaard</h1>
        <p className={styles.lead}>
          Engageret og passioneret Frontend Udvikler med 25+ års erfaring i
          krydsfeltet mellem webudvikling, interaktionsdesign og digital grafik.
          Jeg brænder for at skabe fremragende brugeroplevelser, hvor æstetik og
          funktionalitet går hånd i hånd – løftet af et skarpt øje for
          designdetaljer, gennemtænkt UI/UX og gennemtænkte
          interaktionsanimationer.
        </p>
        <ul className={styles.meta}>
          <li>
            <a href="mailto:jesper@strangeklitgaard.dk">
              jesper@strangeklitgaard.dk
            </a>
          </li>
          <li>
            <a href="/CV-Jesper-Strange-Klitgaard.pdf">Download CV som PDF</a>
          </li>
        </ul>

        <h2 className={styles.heading}>Nøgleord &amp; teknologier</h2>
        <dl className={styles.skills}>
          {skills.map(([label, items]) => (
            <div key={label} className={styles.skillRow}>
              <dt>{label}</dt>
              <dd>{items}</dd>
            </div>
          ))}
        </dl>

        <h2 className={styles.heading}>Erfaring</h2>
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
                  <p className={styles.keywords}>Kodeord: {job.keywords}</p>
                )}
                {job.intro && <p>{job.intro}</p>}
                {job.projects?.map((p) => (
                  <div key={p.name} className={styles.project}>
                    <h4>{p.name}</h4>
                    {p.stack && <p className={styles.keywords}>{p.stack}</p>}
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
