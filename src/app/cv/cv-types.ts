export type Project = { name: string; stack?: string; text: string }
export type Job = {
  freelance?: boolean
  period: string
  company: string
  role?: string
  keywords?: string
  intro?: string
  projects?: Project[]
  bullets?: string[]
}

export type CvContent = {
  lang: string
  path: string
  otherPath: string
  otherLabel: string
  backLabel: string
  title: string
  description: string
  lead: string
  keywordsHeading: string
  languagesHeading: string
  experienceHeading: string
  printLabel: string
  skills: [string, string][]
  languages: [string, string][]
  jobs: Job[]
}
