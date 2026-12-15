import type { CvContent } from './cv-types'

export const en: CvContent = {
  lang: 'en',
  path: '/cv/en',
  otherPath: '/cv',
  otherLabel: 'Dansk',
  backLabel: '← Home',
  title: 'CV – Jesper Strange Klitgaard',
  description:
    'CV for Jesper Strange Klitgaard, frontend developer with 25+ years of experience.',
  lead: 'Dedicated and passionate Frontend Developer with 25+ years of experience at the intersection of web development, interaction design and digital graphics. I am driven by creating outstanding user experiences where aesthetics and functionality go hand in hand – backed by a sharp eye for design details, well-considered UI/UX and thoughtful interaction animations.',
  keywordsHeading: 'Keywords & technologies',
  languagesHeading: 'Languages',
  experienceHeading: 'Experience',
  printLabel: 'Download CV as PDF',
  skills: [
    ['Focus', 'User-experience, User-interaction, Animation, Design'],
    ['Core', 'TypeScript, JavaScript, CSS, HTML, C-Sharp'],
    [
      'Frameworks',
      'React, Gatsby, Vue, Next, Meteor, Anime, Lottie, Three, Knockout, jQuery',
    ],
    ['Tools', 'Claude, Gemini, Figma, Sketch, Photoshop, Unity, Flash, Flex'],
  ],
  languages: [
    ['English', 'Fluent'],
    ['Danish', 'Native'],
  ],
  jobs: [
    {
      period: '2024 > 2026',
      company: 'Projectum/Context&',
      role: 'Senior frontend developer',
      keywords: 'React JS, PowerApps, DataVerse',
      projects: [
        {
          name: 'Projectum XPM',
          text: 'Development and optimisation of scalable custom web applications and components in the Power Platform, with a focus on React and TypeScript. From UX/UI mockup to finished integration with backend and APIs, with a focus on responsive design, usability and code quality, as well as code reviews, testing and documentation.',
        },
      ],
    },
    {
      period: '2018 > 2024',
      company: 'Freelance Frontend developer',
      freelance: true,
      intro:
        'Working on a broad range of projects for both smaller and larger companies, delivering complete full-stack website solutions using many different tech stacks. Selected projects:',
      projects: [
        {
          name: 'Danish Crown Design Hub',
          stack: 'Vue.js',
          text: 'A colourful, animation-rich website telling the story of Danish Crown’s brand redesign, with videos and advanced page transitions. Built in Vue.js for mobile, tablet and desktop (sustainablefuture.danishcrown.com, no longer in use).',
        },
        {
          name: 'Kontrapunkt.com',
          stack: 'React (Gatsby.js/Typescript), Emotion, Dato CMS',
          text: 'New corporate website for the international brand agency Kontrapunkt, with text, graphics, video, audio, Lottie animations and scroll interactions. The designers built each case page themselves in the CMS from React components, so every page got exactly the look they wanted.',
        },
        {
          name: 'Chainalysis.com',
          stack: 'WordPerfect',
          text: 'Colourful and dynamic website making heavy use of animation and interaction to present Chainalysis’ product line, built together with a backend developer and a designer.',
        },
        {
          name: 'Paralenz.com',
          stack: 'React (Meteor.js/Typescript), Shopify',
          text: 'Website and webshop for the maker of underwater cameras, with video, animations, parallax effects and 3D (three.js) to show off the cameras’ features. Built together with a backend developer and a designer.',
        },
      ],
    },
    {
      period: '2021 > 2023',
      company: 'Falck',
      role: 'Frontend consultant',
      keywords:
        'Vanilla JS, React JS, ES6, Responsive design, WCAG compliant HTML, C#, Scrum, Azure',
      projects: [
        {
          name: 'Falck.dk maintenance',
          stack: 'Vanilla JS and CSS with C#/Razor',
          text: 'Sole frontend developer on Falck’s main website and self-service pages. Maintenance and new development of 30+ components with a focus on accessibility and responsiveness.',
        },
        {
          name: 'Falck.dk upgrade',
          stack: 'React 18, Storybook',
          text: 'Ported Falck.dk from C#/Razor to React 18 by rewriting 30+ components to React and SCSS, cleaning up third-party libraries and upgrading the build from Gulp to WebPack. The components went into a Storybook library for designers and developers.',
        },
        {
          name: 'Treatment booking web app',
          stack: 'React 18, Storybook',
          text: 'Built the first phase of Falck’s new self-service treatment booking app in React on top of an existing backend: about 20 components and a dynamic step-by-step flow. WCAG compliant and responsive, in close collaboration with Falck’s design and UX team.',
        },
      ],
    },
    {
      period: '2021',
      company: 'LEGO',
      role: 'Frontend consultant',
      keywords:
        'Gatsby JS, ES6, Typescript, Responsive design, WCAG compliant HTML5, Scrum, Remote team',
      projects: [
        {
          name: 'education.lego.com',
          stack: 'React (Gatsby), Styled components, Storybook',
          text: 'Maintenance and new development with a focus on accessibility on LEGO’s education website, used by schools primarily in the USA and China. Many CMS-driven components that had to work on all devices and in several languages, including Chinese, and withstand varying editor content.',
        },
      ],
    },
    {
      period: '2020 > 2021',
      company: 'NETS',
      role: 'Frontend consultant',
      keywords: 'Figma, Responsive design, WCAG compliant HTML5, Remote team',
      projects: [
        {
          name: 'NemLogin project',
          text: 'As part of NETS’ UX team I “translated” Figma designs into WCAG-compliant, pixel-perfect HTML and JavaScript prototypes, which the backend team took over for implementation.',
        },
      ],
    },
    {
      period: '2017 > 2018',
      company: 'Remotely',
      role: 'Senior Frontend developer',
      intro:
        'Working on full-stack development of cutting-edge web applications and intuitive website interaction. Remotely was a newly founded company with a vision of having remote developers work on all kinds of projects across the country. While I worked there, I was involved in many types of projects and prototypes, but unfortunately the company did not make it due to a lack of assignments.',
      bullets: ['bunkerone.com', '2017overview.genmab.com'],
    },
    {
      period: '2009 > 2017',
      company: 'eBay Scandinavia',
      role: 'Senior Frontend developer',
      keywords:
        'Javascript, Typescript, ES6, Responsive design, WCAG compliant HTML5, C#',
      intro:
        'Developer on an internal system for car dealers called Bilinfo. Led the frontend development during the migration from an old Windows application to a modern web application.',
    },
    {
      period: '2000 > 2009',
      company: 'BilBasen',
      role: 'Web developer',
      intro:
        'Developed a magazine website (Bil Magasinet) and the associated CMS. A CMS that ended up being the main CMS for all magazines under “Forlaget Benjamin”.',
      bullets: [
        'Took over the development and maintenance of an internal time-tracking system written in Classic ASP and MySQL.',
        'Developed countless websites and associated CMSs for various car dealers.',
        'Developed 500+ flash banners for BilBasen.',
        'And much more.',
      ],
    },
  ],
}
