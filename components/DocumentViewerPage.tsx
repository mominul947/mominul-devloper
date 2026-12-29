'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Download,
  Printer,
  FileText,
  FileCheck2,
  ExternalLink,
  Mail,
  Phone,
  Globe,
  MapPin,
  Eye,
  FileCode2,
} from 'lucide-react'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { ThemeProvider } from '@/context/ThemeContext'
import { LanguageProvider, useLanguage } from '@/context/LanguageContext'

type DocMode = 'resume' | 'cv'
type ViewTab = 'interactive' | 'pdf'

function DocumentViewerContent({ mode }: { mode: DocMode }) {
  const [viewTab, setViewTab] = useState<ViewTab>('interactive')
  const { language, toggleLanguage } = useLanguage()

  const isResume = mode === 'resume'
  const pdfHref = isResume ? '/resume.pdf' : '/cv.pdf'
  const downloadName = isResume
    ? 'Md_Mominul_Islam_Resume.pdf'
    : 'Md_Mominul_Islam_CV.pdf'

  return (
    <div className="min-h-screen theme-main-bg theme-text-main flex flex-col">
      {/* Top Action Toolbar (hidden when printing) */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-black/60 border-b theme-border px-4 sm:px-6 lg:px-8 py-3 print:hidden">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border theme-border bg-white/5 hover:bg-emerald-500 hover:text-black transition-all text-xs font-mono font-bold"
            >
              <ArrowLeft size={14} />
              <span>{language === 'bn' ? 'পোর্টফোলিও' : 'Portfolio'}</span>
            </Link>

            <div className="flex items-center rounded-full border theme-border p-0.5 bg-white/5 text-xs font-mono">
              <Link
                href="/resume"
                className={`px-3 py-1 rounded-full font-bold transition-all flex items-center gap-1.5 ${
                  isResume
                    ? 'bg-emerald-500 text-black'
                    : 'theme-text-muted hover:theme-text-main'
                }`}
              >
                <FileCheck2 size={13} />
                <span>Resume</span>
              </Link>
              <Link
                href="/cv"
                className={`px-3 py-1 rounded-full font-bold transition-all flex items-center gap-1.5 ${
                  !isResume
                    ? 'bg-emerald-500 text-black'
                    : 'theme-text-muted hover:theme-text-main'
                }`}
              >
                <FileText size={13} />
                <span>CV (2 Pages)</span>
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Interactive vs Raw PDF toggle */}
            <div className="flex items-center rounded-full border theme-border p-0.5 bg-white/5 text-xs font-mono">
              <button
                type="button"
                onClick={() => setViewTab('interactive')}
                className={`px-3 py-1 rounded-full font-bold transition-all flex items-center gap-1 cursor-pointer ${
                  viewTab === 'interactive'
                    ? 'bg-white text-black'
                    : 'theme-text-muted hover:theme-text-main'
                }`}
              >
                <Eye size={12} />
                <span>{language === 'bn' ? 'ওয়েব ভিউ' : 'Web View'}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewTab('pdf')}
                className={`px-3 py-1 rounded-full font-bold transition-all flex items-center gap-1 cursor-pointer ${
                  viewTab === 'pdf'
                    ? 'bg-white text-black'
                    : 'theme-text-muted hover:theme-text-main'
                }`}
              >
                <FileCode2 size={12} />
                <span>PDF View</span>
              </button>
            </div>

            <button
              type="button"
              onClick={toggleLanguage}
              className="px-3 py-1.5 rounded-full border theme-border text-xs font-mono font-bold theme-text-muted hover:theme-text-main cursor-pointer"
            >
              {language === 'bn' ? 'EN' : 'বাংলা'}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border theme-border text-xs font-mono font-bold theme-text-main hover:border-emerald-500 transition-colors cursor-pointer"
            >
              <Printer size={13} />
              <span>Print</span>
            </button>

            <a
              href={pdfHref}
              download={downloadName}
              className="btn-theme-primary px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider font-bold flex items-center gap-1.5 shadow-md"
            >
              <Download size={13} />
              <span>{language === 'bn' ? 'ডাউনলোড PDF' : 'Download PDF'}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-8 sm:py-10 px-3 sm:px-6 print:p-0">
        {viewTab === 'pdf' ? (
          <div className="max-w-5xl mx-auto space-y-3">
            <div className="flex items-center justify-between text-xs font-mono theme-text-muted px-1">
              <span>{downloadName}</span>
              <a
                href={pdfHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-emerald-400 hover:underline"
              >
                <span>Open PDF in New Tab</span>
                <ExternalLink size={12} />
              </a>
            </div>
            <div className="w-full h-[82vh] rounded-2xl overflow-hidden border theme-border bg-slate-900 shadow-2xl">
              <iframe
                src={`${pdfHref}#view=FitH`}
                title={downloadName}
                className="w-full h-full border-0"
              />
            </div>
          </div>
        ) : (
          /* Crisp Executive Paper Document View */
          <article className="max-w-4xl mx-auto bg-white text-slate-900 rounded-2xl shadow-2xl border border-slate-200 overflow-hidden print:shadow-none print:border-0 print:rounded-none">
            {/* Document Header */}
            <div
              className={
                isResume
                  ? 'px-6 sm:px-10 pt-8 pb-6 border-b-2 border-teal-700 bg-white'
                  : 'px-6 sm:px-10 py-7 bg-slate-900 text-white border-l-8 border-emerald-500'
              }
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  {!isResume && (
                    <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-emerald-400 font-bold mb-1">
                      Curriculum Vitae
                    </p>
                  )}
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                    MD. MOMINUL ISLAM
                  </h1>
                  <p
                    className={`text-sm sm:text-base font-bold mt-1 ${
                      isResume ? 'text-teal-700' : 'text-slate-200'
                    }`}
                  >
                    Python &amp; Full-Stack Developer (JavaScript / TypeScript) &amp; Mobile App Architect
                  </p>
                  <p
                    className={`text-xs mt-1.5 flex items-center gap-1.5 ${
                      isResume ? 'text-slate-600' : 'text-slate-400'
                    }`}
                  >
                    <MapPin size={12} />
                    <span>
                      Bogura Sadar, Bangladesh (UTC+6) • Work Mode: 100% Remote • Employment: Full-Time | Contract • Payment: Hourly Paid
                    </span>
                  </p>
                </div>

                <div
                  className={`text-xs space-y-1 md:text-right ${
                    isResume ? 'text-slate-700' : 'text-slate-200'
                  }`}
                >
                  <div className="flex md:justify-end items-center gap-1.5">
                    <Mail size={12} className="text-teal-600" />
                    <a
                      href="mailto:mominulwebwork@gmail.com"
                      className="hover:underline font-medium"
                    >
                      mominulwebwork@gmail.com
                    </a>
                  </div>
                  <div className="flex md:justify-end items-center gap-1.5">
                    <Phone size={12} className="text-teal-600" />
                    <span>+880 1303 482412</span>
                  </div>
                  <div className="flex md:justify-end items-center gap-1.5">
                    <Globe size={12} className="text-teal-600" />
                    <a
                      href="https://mominul-devloper-bd.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline font-medium"
                    >
                      mominul-devloper-bd.vercel.app
                    </a>
                  </div>
                  <div className="flex md:justify-end items-center gap-3 pt-0.5">
                    <a
                      href="https://github.com/mominul947"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:underline"
                    >
                      <FaGithub size={12} />
                      <span>github.com/mominul947</span>
                    </a>
                    <a
                      href="https://www.linkedin.com/in/mominul-islam-b02849445"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:underline"
                    >
                      <FaLinkedinIn size={12} />
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Document Body */}
            <div className="px-6 sm:px-10 py-7 space-y-6 text-sm leading-relaxed">
              {/* Metrics Strip for CV */}
              {!isResume && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { val: '2+ Years', lbl: 'Production Experience' },
                    { val: '50+', lbl: 'Projects Delivered' },
                    { val: '25+', lbl: 'Global Clients' },
                    { val: '10K+ / 4.7★', lbl: 'Google Play Flagship' },
                  ].map((m) => (
                    <div
                      key={m.lbl}
                      className="rounded-lg border border-slate-200 border-t-2 border-t-teal-700 bg-slate-50 p-3 text-center"
                    >
                      <div className="text-lg font-extrabold text-teal-700">
                        {m.val}
                      </div>
                      <div className="text-[11px] uppercase tracking-wider font-semibold text-slate-600">
                        {m.lbl}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Summary */}
              <section>
                <h2 className="text-xs font-extrabold uppercase tracking-widest text-teal-700 border-b border-slate-200 pb-1.5 mb-2.5">
                  {isResume
                    ? 'Professional Summary'
                    : 'Executive Profile & Engineering Philosophy'}
                </h2>
                <p className="text-slate-700 text-[13px] sm:text-sm">
                  Results-driven <strong>Python &amp; Full-Stack Developer (JavaScript / TypeScript)</strong> and
                  Mobile App Architect with 2+ years of hands-on production
                  experience delivering 50+ projects for 25+ international
                  clients. Specialized in scalable Python backends (FastAPI,
                  Django, Flask), modern JavaScript/TypeScript web platforms
                  (Next.js 14, React, Node.js, Express.js), high-performance
                  60fps mobile applications (Flutter, Kotlin, React Native), and
                  PostgreSQL/MongoDB systems deployed on hardened Linux VPS &amp;
                  cloud infrastructure. Available immediately for{' '}
                  <strong>100% Remote, Full-Time / Contract, Hourly Paid</strong>{' '}
                  engineering roles.
                </p>

                {!isResume && (
                  <div className="grid sm:grid-cols-3 gap-3 mt-4">
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                      <p className="font-bold text-xs text-teal-700 mb-1">
                        60fps Mobile Engineering
                      </p>
                      <p className="text-xs text-slate-600">
                        Flutter &amp; Kotlin builds benchmarked on physical
                        Android devices with low memory footprint and offline
                        resilience.
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                      <p className="font-bold text-xs text-teal-700 mb-1">
                        Cloud &amp; Backend Systems
                      </p>
                      <p className="text-xs text-slate-600">
                        Node.js, Laravel, FastAPI &amp; Golang APIs hardened
                        behind Nginx SSL reverse proxies on dedicated Linux VPS
                        servers.
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                      <p className="font-bold text-xs text-teal-700 mb-1">
                        Payment &amp; Commerce Funnels
                      </p>
                      <p className="text-xs text-slate-600">
                        End-to-end Stripe, bKash, Nagad, and Cash-on-Delivery
                        workflows with real-time verification &amp; dispatch.
                      </p>
                    </div>
                  </div>
                )}
              </section>

              {/* Technical Skills */}
              <section>
                <h2 className="text-xs font-extrabold uppercase tracking-widest text-teal-700 border-b border-slate-200 pb-1.5 mb-2.5">
                  Technical Skills
                </h2>
                <div className="grid sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                    <span className="font-bold text-slate-900 block mb-0.5">
                      Python &amp; Backend APIs
                    </span>
                    <span className="text-slate-700">
                      Python (FastAPI, Django, Flask), Node.js, Express.js,
                      Laravel (PHP), REST APIs, WebSockets, MQTT, JWT / OAuth
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                    <span className="font-bold text-slate-900 block mb-0.5">
                      Full-Stack Frontend (JS / TS)
                    </span>
                    <span className="text-slate-700">
                      JavaScript (ES6+), TypeScript, Next.js 14, React,
                      Tailwind CSS, HTML5, CSS3, Framer Motion, Three.js, Figma
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                    <span className="font-bold text-slate-900 block mb-0.5">
                      Mobile Engineering
                    </span>
                    <span className="text-slate-700">
                      Flutter, Dart, Android Native (Kotlin, Jetpack Compose),
                      React Native, Google Play Release (AAB/APK), FCM
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                    <span className="font-bold text-slate-900 block mb-0.5">
                      Databases, DevOps &amp; AI/ML
                    </span>
                    <span className="text-slate-700">
                      PostgreSQL, MongoDB, MySQL, Firebase, Redis, Docker, Linux
                      VPS, Nginx, AWS, Azure, Vercel, Cloudflare, TensorFlow,
                      PyTorch, OpenCV
                    </span>
                  </div>
                </div>
              </section>

              {/* Experience */}
              <section>
                <h2 className="text-xs font-extrabold uppercase tracking-widest text-teal-700 border-b border-slate-200 pb-1.5 mb-3">
                  Professional Experience
                </h2>
                <div className="space-y-4">
                  <div className="border-l-2 border-teal-700 pl-3.5">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <h3 className="font-bold text-slate-900 text-sm">
                        Senior Full-Stack &amp; Mobile Developer —{' '}
                        <span className="text-teal-700">
                          TechNova Solutions &amp; Freelance (Fiverr)
                        </span>
                      </h3>
                      <span className="text-xs font-semibold text-slate-500">
                        2023 – Present | Remote (Global)
                      </span>
                    </div>
                    <ul className="list-disc pl-4 mt-1.5 space-y-1 text-xs text-slate-700">
                      <li>
                        Architected and delivered 50+ production mobile and web
                        applications for international clients with end-to-end
                        ownership from UI/UX to Linux VPS &amp; Google Play
                        Store deployment.
                      </li>
                      <li>
                        Engineered cross-platform Flutter &amp; React Native
                        applications achieving sub-120ms API response latency
                        and 99.8% crash-free user sessions.
                      </li>
                      <li>
                        Built scalable Next.js 14 platforms and payment
                        integrations (Stripe, bKash, Nagad) backed by Node.js,
                        FastAPI, PostgreSQL, and automated CI/CD workflows.
                      </li>
                    </ul>
                  </div>

                  <div className="border-l-2 border-teal-700 pl-3.5">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <h3 className="font-bold text-slate-900 text-sm">
                        Full-Stack Developer &amp; App Engineer —{' '}
                        <span className="text-teal-700">PixelCraft Agency</span>
                      </h3>
                      <span className="text-xs font-semibold text-slate-500">
                        2023 – 2024 | Bogura, Bangladesh
                      </span>
                    </div>
                    <ul className="list-disc pl-4 mt-1.5 space-y-1 text-xs text-slate-700">
                      <li>
                        Developed 25+ custom client web portals and mobile
                        applications featuring responsive UI architecture,
                        real-time messaging, and secure payment flows.
                      </li>
                      <li>
                        Implemented OAuth/biometric authentication, push
                        notification pipelines, and Redis caching, achieving 98+
                        Google Lighthouse performance scores.
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Selected Production Projects */}
              <section>
                <h2 className="text-xs font-extrabold uppercase tracking-widest text-teal-700 border-b border-slate-200 pb-1.5 mb-3">
                  {isResume
                    ? 'Selected Production Projects'
                    : 'Flagship Production Mobile & Web Portfolio'}
                </h2>
                <div className="grid sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg border border-slate-200">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-bold text-slate-900">
                        Carbook (Mobile &amp; Web)
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-50 text-teal-700 border border-emerald-200 font-semibold text-[10px]">
                        Play Store • 10K+ • 4.7★
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 font-medium mb-1">
                      Flutter, Android Native, Next.js, Node.js, Google Maps
                    </p>
                    <p className="text-slate-700">
                      On-demand car rental &amp; intercity mobility suite with
                      real-time driver GPS tracking, automated fare routing, and
                      digital invoicing (
                      <a
                        href="https://www.carbookbd.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-700 underline"
                      >
                        carbookbd.com
                      </a>
                      ).
                    </p>
                  </div>

                  <div className="p-3 rounded-lg border border-slate-200">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-bold text-slate-900">
                        ZENLOOK E-Commerce
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-50 text-teal-700 border border-emerald-200 font-semibold text-[10px]">
                        Live Store
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 font-medium mb-1">
                      WooCommerce, Custom PHP Plugins, Cloudflare SSL, LiteSpeed
                    </p>
                    <p className="text-slate-700">
                      Contemporary menswear &amp; lifestyle e-commerce platform (
                      <a
                        href="https://zenlook.shop/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-teal-700 underline"
                      >
                        zenlook.shop
                      </a>
                      ) with mobile variation drawers &amp; one-page Cash on
                      Delivery checkout.
                    </p>
                  </div>

                  <div className="p-3 rounded-lg border border-slate-200">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-bold text-slate-900">
                        Repairmate Pro
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-50 text-teal-700 border border-emerald-200 font-semibold text-[10px]">
                        Play Store • 5.0★
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 font-medium mb-1">
                      Flutter, Android Native, Firebase Cloud, REST API, Node.js
                    </p>
                    <p className="text-slate-700">
                      60fps task &amp; workflow organizer live on Google Play
                      with structured task notes, favorites/cart workflow
                      engine, and secure cloud sync.
                    </p>
                  </div>

                  <div className="p-3 rounded-lg border border-slate-200">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-bold text-slate-900">
                        Amar Recharge &amp; ArenaX Pro
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-50 text-teal-700 border border-emerald-200 font-semibold text-[10px]">
                        Android &amp; Real-Time
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 font-medium mb-1">
                      Dart, Flutter, Kotlin, Material 3, WebSockets, MongoDB
                    </p>
                    <p className="text-slate-700">
                      Compact (&lt;15MB) signed 64-bit telecom recharge Android
                      builds with biometric auth &amp; FCM, plus sub-50ms
                      WebSocket esports brackets.
                    </p>
                  </div>
                </div>
              </section>

              {/* Extra Enterprise / IoT / AI section for CV */}
              {!isResume && (
                <section>
                  <h2 className="text-xs font-extrabold uppercase tracking-widest text-teal-700 border-b border-slate-200 pb-1.5 mb-2.5">
                    Enterprise, SaaS, AI &amp; IoT Architecture Builds
                  </h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs border border-slate-200">
                      <thead className="bg-slate-100 text-slate-800 uppercase text-[11px]">
                        <tr>
                          <th className="p-2 border border-slate-200">
                            Platform
                          </th>
                          <th className="p-2 border border-slate-200">Domain</th>
                          <th className="p-2 border border-slate-200">Stack</th>
                          <th className="p-2 border border-slate-200">
                            Highlights
                          </th>
                        </tr>
                      </thead>
                      <tbody className="text-slate-700">
                        <tr>
                          <td className="p-2 border border-slate-200 font-semibold">
                            MedCare Pro
                          </td>
                          <td className="p-2 border border-slate-200">
                            Healthcare EHR
                          </td>
                          <td className="p-2 border border-slate-200">
                            Next.js 14, TS, Node.js, PostgreSQL
                          </td>
                          <td className="p-2 border border-slate-200">
                            Doctor scheduling, queue tokens, EHR &amp; billing
                          </td>
                        </tr>
                        <tr>
                          <td className="p-2 border border-slate-200 font-semibold">
                            NexusLogix &amp; StockPulse
                          </td>
                          <td className="p-2 border border-slate-200">
                            Supply Chain &amp; Retail
                          </td>
                          <td className="p-2 border border-slate-200">
                            Next.js 14, TS, PostgreSQL, Chart.js
                          </td>
                          <td className="p-2 border border-slate-200">
                            Multi-warehouse turnover &amp; sales velocity
                          </td>
                        </tr>
                        <tr>
                          <td className="p-2 border border-slate-200 font-semibold">
                            SunLytix IoT
                          </td>
                          <td className="p-2 border border-slate-200">
                            CleanTech Solar IoT
                          </td>
                          <td className="p-2 border border-slate-200">
                            Flutter, MQTT, Node.js, InfluxDB
                          </td>
                          <td className="p-2 border border-slate-200">
                            Solar kW telemetry &amp; AI load balancing
                          </td>
                        </tr>
                        <tr>
                          <td className="p-2 border border-slate-200 font-semibold">
                            StudyGenie AI &amp; PulseChat
                          </td>
                          <td className="p-2 border border-slate-200">
                            EdTech AI &amp; Messaging
                          </td>
                          <td className="p-2 border border-slate-200">
                            Flutter, FastAPI, OpenAI, WebSockets, Redis
                          </td>
                          <td className="p-2 border border-slate-200">
                            Voice lecture AI summaries &amp; encrypted chat
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* Open Source & Languages Footer */}
              <section className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200 text-xs text-slate-700">
                <div>
                  <h3 className="font-bold uppercase tracking-wider text-teal-700 mb-1">
                    Open Source &amp; Portfolio
                  </h3>
                  <p>
                    • <strong>T_Magic_NavigationMenu_Indicator:</strong>{' '}
                    Zero-dependency Flutter custom-painter animated navigation
                    bar.
                  </p>
                  <p>
                    • <strong>3D Developer Portfolio:</strong> Next.js 14,
                    Three.js, 5-theme &amp; bilingual EN/BN platform.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold uppercase tracking-wider text-teal-700 mb-1">
                    Languages &amp; Remote Readiness
                  </h3>
                  <p>
                    • <strong>Languages:</strong> English (Professional
                    Working), Bengali (Native)
                  </p>
                  <p>
                    • <strong>Work Mode &amp; Employment:</strong> 100% Remote
                    | Full-Time &amp; Contract | Hourly Paid (UTC+6, flexible
                    global overlap).
                  </p>
                </div>
              </section>
            </div>
          </article>
        )}
      </main>
    </div>
  )
}

export default function DocumentViewerPage({ mode }: { mode: DocMode }) {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <DocumentViewerContent mode={mode} />
      </LanguageProvider>
    </ThemeProvider>
  )
}
