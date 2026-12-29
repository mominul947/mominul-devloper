import type { Metadata } from 'next'
import DocumentViewerPage from '@/components/DocumentViewerPage'

export const metadata: Metadata = {
  title: 'Resume | Md. Mominul Islam — Python & Full-Stack Developer (JS/TS)',
  description:
    'View and download the ATS-friendly 1-page Resume of Md. Mominul Islam — Python & Full-Stack Developer (JavaScript/TypeScript), Mobile App Architect. Available for 100% Remote, Full-Time & Contract, Hourly Paid roles.',
}

export default function ResumePage() {
  return <DocumentViewerPage mode="resume" />
}
