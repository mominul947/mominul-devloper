'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileText,
  FileCheck2,
  Download,
  Eye,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  X,
  Briefcase,
  Globe,
} from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'

interface DocumentItem {
  id: 'resume' | 'cv'
  badge: string
  badgeBn: string
  title: string
  titleBn: string
  pagesLabel: string
  pagesLabelBn: string
  subtitle: string
  subtitleBn: string
  pdfHref: string
  downloadName: string
  viewHref: string
  highlights: string[]
  highlightsBn: string[]
  bestFor: string
  bestForBn: string
}

const DOCUMENTS: DocumentItem[] = [
  {
    id: 'resume',
    badge: 'ATS-OPTIMIZED • 1 PAGE',
    badgeBn: 'ATS-অপটিমাইজড • ১ পেজ',
    title: 'Executive Resume',
    titleBn: 'প্রফেশনাল রিজিউমি (Resume)',
    pagesLabel: '1-Page A4 PDF',
    pagesLabelBn: '১ পেজ A4 PDF',
    subtitle:
      'Crisp, single-page executive summary engineered for LinkedIn Easy Apply, global remote job boards, and rapid recruiter screening.',
    subtitleBn:
      'LinkedIn জব অ্যাপ্লাই, রিমোট জব বোর্ড এবং দ্রুত রিক্রুটার স্ক্রিনিংয়ের জন্য তৈরি আধুনিক এক পেজের রিজিউমি।',
    pdfHref: '/resume.pdf',
    downloadName: 'Md_Mominul_Islam_Resume.pdf',
    viewHref: '/resume',
    bestFor: 'Best for LinkedIn & Remote Job Applications',
    bestForBn: 'LinkedIn ও রিমোট জব অ্যাপ্লাইয়ের জন্য সেরা',
    highlights: [
      'Python (FastAPI, Django, Flask) + Full-Stack (JavaScript / TypeScript)',
      'Work Mode: 100% Remote • Full-Time | Contract • Hourly Paid Ready',
      'Quantified summary: 2+ years, 50+ projects, 25+ global clients',
      'Live links: Carbook (10K+ Play Store), ZENLOOK, Repairmate Pro',
    ],
    highlightsBn: [
      'Python (FastAPI, Django, Flask) + Full-Stack (JavaScript / TypeScript)',
      'কাজের ধরন: ১০০% রিমোট • ফুল-টাইম | কন্ট্রাক্ট • আওয়ারলি পেইড রেডি',
      'প্রোফাইল সামারি: ২+ বছর অভিজ্ঞতা, ৫০+ প্রজেক্ট, ২৫+ ক্লায়েন্ট',
      'লাইভ লিংকসহ প্রজেক্ট: Carbook (10K+), ZENLOOK, Repairmate Pro',
    ],
  },
  {
    id: 'cv',
    badge: 'COMPREHENSIVE DOSSIER • 2 PAGES',
    badgeBn: 'বিস্তারিত ডসিয়ার • ২ পেজ',
    title: 'Curriculum Vitae (CV)',
    titleBn: 'পূর্ণাঙ্গ সিভি (Curriculum Vitae)',
    pagesLabel: '2-Page A4 PDF',
    pagesLabelBn: '২ পেজ A4 PDF',
    subtitle:
      'Complete 2-page technical dossier covering your full 40+ tech stack, architecture pillars, mobile/web case studies, SaaS/IoT/AI builds, and open-source work.',
    subtitleBn:
      '৪০+ টেকনোলজি স্ট্যাক, মোবাইল/ওয়েব কেস স্টাডি, SaaS/IoT/AI সল্যুশন ও ওপেন-সোর্স কাজের পূর্ণাঙ্গ ২ পেজের সিভি।',
    pdfHref: '/cv.pdf',
    downloadName: 'Md_Mominul_Islam_CV.pdf',
    viewHref: '/cv',
    bestFor: 'Best for Engineering Leads, Agencies & Full Reviews',
    bestForBn: 'টেক লিড, এজেন্সি ও বিস্তারিত রিভিউয়ের জন্য সেরা',
    highlights: [
      'Complete 6-category stack matrix (Mobile, Web, Backend, DB, Cloud, AI)',
      'Detailed production portfolio: Carbook, ZENLOOK, Amar Recharge, ArenaX',
      'Enterprise, Healthcare, Supply Chain, IoT & AI architecture table',
      'Open-source Flutter & Next.js repos, dev hardware & UTC+6 availability',
    ],
    highlightsBn: [
      '৬ ক্যাটাগরির সম্পূর্ণ টেক স্ট্যাক (Mobile, Web, Backend, DB, Cloud, AI)',
      'বিস্তারিত প্রোডাকশন প্রজেক্ট: Carbook, ZENLOOK, Amar Recharge, ArenaX',
      'এন্টারপ্রাইজ, হেলথকেয়ার, সাপ্লাই চেইন, IoT ও AI সিস্টেম তালিকা',
      'ওপেন-সোর্স গিটহাব প্রজেক্ট ও রিমোট কাজের সম্পূর্ণ তথ্য',
    ],
  },
]

export default function ResumeCvSection() {
  const { language } = useLanguage()
  const [previewDoc, setPreviewDoc] = useState<DocumentItem | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewDoc(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <section
      id="resume-cv"
      className="py-16 sm:py-24 theme-surface-bg theme-text-main border-t theme-border relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="border-b theme-border pb-5 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <p className="text-xs font-mono uppercase tracking-widest theme-text-accent font-bold mb-1.5 flex items-center gap-2">
              <Sparkles size={13} />
              <span>
                {language === 'bn'
                  ? 'ক্যারিয়ার ডকুমেন্টস • দেখুন ও ডাউনলোড করুন'
                  : 'CAREER DOCUMENTS • VIEW & DOWNLOAD'}
              </span>
            </p>
            <h2 className="font-billboard text-3xl xs:text-4xl sm:text-6xl theme-text-main tracking-wide">
              {language === 'bn' ? 'রিজিউমি ও সিভি' : 'RESUME & CURRICULUM VITAE'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono theme-text-muted">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border theme-border" style={{ backgroundColor: 'var(--bg-card)' }}>
              <Globe size={13} className="theme-text-accent" />
              <span>
                {language === 'bn'
                  ? '১০০% রিমোট • ফুল-টাইম / কন্ট্রাক্ট • আওয়ারলি পেইড রেডি'
                  : '100% REMOTE • FULL-TIME / CONTRACT • HOURLY PAID READY'}
              </span>
            </span>
          </div>
        </motion.div>

        {/* Dual Document Cards */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {DOCUMENTS.map((doc, idx) => {
            const Icon = doc.id === 'resume' ? FileCheck2 : FileText
            return (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="rounded-3xl border theme-border p-6 sm:p-8 shadow-xl flex flex-col justify-between gap-6 transition-all hover:border-emerald-500/40"
                style={{ backgroundColor: 'var(--bg-card)' }}
              >
                <div className="space-y-4">
                  {/* Top Row */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                        style={{
                          backgroundColor: 'var(--accent-subtle)',
                          color: 'var(--accent)',
                        }}
                      >
                        <Icon size={24} />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-widest theme-text-accent font-bold block">
                          {language === 'bn' ? doc.badgeBn : doc.badge}
                        </span>
                        <h3 className="font-billboard text-2xl sm:text-3xl theme-text-main tracking-wide leading-tight mt-0.5">
                          {language === 'bn' ? doc.titleBn : doc.title}
                        </h3>
                      </div>
                    </div>

                    <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold border theme-border theme-text-muted flex-shrink-0">
                      {language === 'bn' ? doc.pagesLabelBn : doc.pagesLabel}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm theme-text-muted leading-relaxed">
                    {language === 'bn' ? doc.subtitleBn : doc.subtitle}
                  </p>

                  {/* Best For Pill */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-[11px] font-mono font-semibold">
                    <Briefcase size={12} />
                    <span>{language === 'bn' ? doc.bestForBn : doc.bestFor}</span>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2 pt-1">
                    {(language === 'bn' ? doc.highlightsBn : doc.highlights).map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs theme-text-main leading-relaxed"
                      >
                        <CheckCircle2
                          size={14}
                          className="theme-text-accent mt-0.5 flex-shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="pt-4 border-t theme-border flex flex-wrap items-center gap-2.5">
                  <Link
                    href={doc.viewHref}
                    className="btn-theme-primary flex-1 min-w-[130px] px-4 py-3 rounded-xl text-xs font-mono uppercase tracking-wider font-bold flex items-center justify-center gap-2 shadow-md"
                  >
                    <Eye size={14} />
                    <span>{language === 'bn' ? 'অনলাইনে দেখুন' : 'View Online'}</span>
                  </Link>

                  <button
                    type="button"
                    onClick={() => setPreviewDoc(doc)}
                    className="btn-theme-secondary px-3.5 py-3 rounded-xl text-xs font-mono uppercase tracking-wider font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                    title={language === 'bn' ? 'PDF প্রিভিউ' : 'Quick PDF Preview'}
                  >
                    <ExternalLink size={14} />
                    <span>{language === 'bn' ? 'PDF প্রিভিউ' : 'PDF Preview'}</span>
                  </button>

                  <a
                    href={doc.pdfHref}
                    download={doc.downloadName}
                    className="px-4 py-3 rounded-xl text-xs font-mono uppercase tracking-wider font-bold border border-emerald-500/40 bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500 hover:text-black transition-all flex items-center justify-center gap-2"
                  >
                    <Download size={14} />
                    <span>{language === 'bn' ? 'ডাউনলোড PDF' : 'Download PDF'}</span>
                  </a>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Inline PDF Quick Preview Modal */}
      <AnimatePresence>
        {previewDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewDoc(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm p-3 sm:p-6 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-5xl h-[88vh] rounded-3xl border theme-border overflow-hidden shadow-2xl flex flex-col"
              style={{ backgroundColor: 'var(--bg-card)' }}
            >
              {/* Modal Top Bar */}
              <div className="px-4 sm:px-6 py-3.5 border-b theme-border flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[10px] font-mono uppercase tracking-widest theme-text-accent font-bold">
                    {language === 'bn' ? previewDoc.badgeBn : previewDoc.badge}
                  </p>
                  <h3 className="font-billboard text-xl sm:text-2xl theme-text-main truncate">
                    {language === 'bn' ? previewDoc.titleBn : previewDoc.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <Link
                    href={previewDoc.viewHref}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border theme-border text-xs font-mono font-bold theme-text-main hover:border-emerald-500 transition-colors"
                  >
                    <Eye size={13} />
                    <span>{language === 'bn' ? 'ফুল পেজ ভিউ' : 'Full Page View'}</span>
                  </Link>

                  <a
                    href={previewDoc.pdfHref}
                    download={previewDoc.downloadName}
                    className="btn-theme-primary px-3.5 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5"
                  >
                    <Download size={13} />
                    <span>{language === 'bn' ? 'ডাউনলোড' : 'Download'}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setPreviewDoc(null)}
                    aria-label="Close preview"
                    className="p-2 rounded-xl border theme-border theme-text-muted hover:theme-text-main cursor-pointer"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Embedded PDF Viewer */}
              <div className="flex-1 bg-slate-900 relative">
                <iframe
                  src={`${previewDoc.pdfHref}#view=FitH`}
                  title={previewDoc.title}
                  className="w-full h-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
