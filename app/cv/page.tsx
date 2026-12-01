import type { Metadata } from 'next'
import DocumentViewerPage from '@/components/DocumentViewerPage'

export const metadata: Metadata = {
  title: 'Curriculum Vitae (CV) | Md. Mominul Islam',
  description:
    'View and download the comprehensive 2-page Curriculum Vitae (CV) of Md. Mominul Islam — Full-Stack & Mobile App Architect.',
}

export default function CvPage() {
  return <DocumentViewerPage mode="cv" />
}
