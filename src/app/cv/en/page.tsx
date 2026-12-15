import type { Metadata } from 'next'
import CvView from '../cv-view'
import { en } from '../cv-en'

export const metadata: Metadata = {
  title: en.title,
  description: en.description,
}

export default function CVEnglish() {
  return <CvView c={en} />
}
