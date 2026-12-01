import type { Metadata } from 'next'
import DocumentViewerPage from '@/components/DocumentViewerPage'

export const metadata: Metadata = {
  title: 'Resume | Md. Mominul Islam — Full-Stack & Mobile App Architect',
  description:
    'View and download the ATS-friendly 1-page Resume of Md. Mominul Islam (Flutter, Kotlin, Next.js, Node.js, FastAPI).',
}

export default function ResumePage() {
  return <DocumentViewerPage mode="resume" />
}
