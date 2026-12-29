import type { Metadata } from 'next'
import DocumentViewerPage from '@/components/DocumentViewerPage'

export const metadata: Metadata = {
  title: 'Curriculum Vitae (CV) | Md. Mominul Islam — Python & Full-Stack Developer',
  description:
    'View and download the comprehensive 2-page Curriculum Vitae (CV) of Md. Mominul Islam — Python & Full-Stack Developer (JavaScript/TypeScript) & Mobile App Architect. Available 100% Remote, Full-Time | Contract, Hourly Paid.',
}

export default function CvPage() {
  return <DocumentViewerPage mode="cv" />
}
