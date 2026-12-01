'use client'

import { ThemeProvider } from '@/context/ThemeContext'
import { LanguageProvider } from '@/context/LanguageContext'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import About from '@/components/About'
import ResumeCvSection from '@/components/ResumeCvSection'
import Projects from '@/components/Projects'
import AppShowcase from '@/components/AppShowcase'
import AppBannerShowcase from '@/components/AppBannerShowcase'
import WebsiteShowcase from '@/components/WebsiteShowcase'
import GitHubSection from '@/components/GitHubSection'
import BoguraCityTeaser from '@/components/BoguraCityTeaser'
import Skills from '@/components/Skills'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'
import ScrollProgress from '@/components/ScrollProgress'
import SmoothMotionBackdrop from '@/components/SmoothMotionBackdrop'
import ThemeSwitcher from '@/components/ThemeSwitcher'
import GlitchIntroPreloader from '@/components/GlitchIntroPreloader'

export default function Home() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <GlitchIntroPreloader />
        <div className="relative theme-main-bg theme-text-main min-h-screen">
          <SmoothMotionBackdrop />
          <ScrollProgress />
          <Navbar />
          <main className="relative overflow-x-hidden">
            <Hero />
            <About />
            <ResumeCvSection />
            <AppShowcase />
            <AppBannerShowcase />
            <WebsiteShowcase />
            <GitHubSection />
            <BoguraCityTeaser />
            <Projects />
            <Skills />
            <Contact />
            <Footer />
          </main>
          <ThemeSwitcher />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  )
}
