import Link from 'next/link'
import { Source_Sans_3 } from 'next/font/google'
import styles from './cv.module.scss'
import PrintButton from './print-button'
import type { CvContent } from './cv-types'

const headingFont = Source_Sans_3({
  subsets: ['latin'],
  weight: ['600', '700'],
})

export default function CvView({ c }: { c: CvContent }) {
  return (
    <main
      className={styles.page}
      lang={c.lang}
      style={
        {
          '--cvheadingfont': headingFont.style.fontFamily,
        } as React.CSSProperties
      }
    >
      <div className={styles.inner}>
        <div className={styles.topbar}>
          <Link href="/" className={styles.back}>
            {c.backLabel}
          </Link>
          <div className={styles.actions}>
            <nav className={styles.langs} aria-label="Language">
              {(
                [
                  ['da', '/cv', '🇩🇰', 'Dansk'],
                  ['en', '/cv/en', '🇬🇧', 'English'],
                ] as const
              ).map(([code, href, flag, name]) =>
                code === c.lang ? (
                  <span
                    key={code}
                    className={styles.langactive}
                    aria-label={name}
                    aria-current="true"
                  >
                    {flag}
                  </span>
                ) : (
                  <Link
                    key={code}
                    href={href}
                    hrefLang={code}
                    lang={code}
                    className={styles.langlink}
                    aria-label={name}
                    title={name}
                  >
                    {flag}
                  </Link>
                ),
              )}
            </nav>
            <PrintButton label={c.printLabel} />
          </div>
        </div>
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
          <p className={styles.lead}>{c.lead}</p>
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
                linkedin.com/in/jesperkc
              </a>
            </li>
          </ul>
        </div>

        <h2 className={styles.heading}>{c.keywordsHeading}</h2>
        <dl className={styles.skills}>
          {c.skills.map(([label, items]) => (
            <div key={label} className={styles.skillRow}>
              <dt>{label}</dt>
              <dd>{items}</dd>
            </div>
          ))}
        </dl>

        <h2 className={styles.heading}>{c.languagesHeading}</h2>
        <dl className={styles.skills}>
          {c.languages.map(([label, level]) => (
            <div key={label} className={styles.skillRow}>
              <dt>{label}</dt>
              <dd>{level}</dd>
            </div>
          ))}
        </dl>

        <h2 className={`${styles.heading} ${styles.experience}`}>{c.experienceHeading}</h2>
        {c.jobs.map((job) => (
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
