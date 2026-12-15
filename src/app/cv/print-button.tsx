'use client'

import styles from './cv.module.scss'

// Opens the browser's print dialog; the page's print styles make the printout
// the CV, so "Save as PDF" there gives a PDF of this same page.
export default function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      className={styles.printbutton}
      onClick={() => window.print()}
    >
      {label}
    </button>
  )
}
