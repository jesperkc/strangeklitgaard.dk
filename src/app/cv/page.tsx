import type { Metadata } from 'next'
import CvView from './cv-view'
import { da } from './cv-da'

export const metadata: Metadata = {
  title: da.title,
  description: da.description,
}

export default function CV() {
  return <CvView c={da} />
}
