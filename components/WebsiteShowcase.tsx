'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Laptop,
  Tablet,
  ExternalLink,
  RotateCw,
  Sparkles,
  Globe,
  Layers,
  ArrowUpRight,
  Compass,
  CheckCircle2,
  Box,
  Lock,
  ZoomIn,
  ShoppingBag,
  Car,
} from 'lucide-react'
import { FaAndroid } from 'react-icons/fa6'
import { useLanguage } from '@/context/LanguageContext'

type DeviceMode = '3d-studio' | 'phone' | 'laptop' | 'tablet'

export interface WebsiteHighlight {
  title: string
  titleBn: string
  desc: string
  descBn: string
}

export interface WebsiteItem {
  id: string
  name: string
  nameBn: string
  brandTitle: string
  brandTitleBn: string
  tagline: string
  taglineBn: string
  category: string
  categoryBn: string
  url: string
  displayUrl: string
  badge: string
  badgeBn: string
  tabBadge: string
  tabBadgeBn: string
  icon: 'shopping' | 'travel'
  accentColor: string
  highlights: WebsiteHighlight[]
}

const websites: WebsiteItem[] = [
  {
    id: 'zenlook',
    name: 'ZENLOOK',
    nameBn: 'জেনলুক',
    brandTitle: 'ZENLOOK E-COMMERCE PLATFORM',
    brandTitleBn: 'জেনলুক ই-কমার্স প্ল্যাটফর্ম',
    tagline:
      'Contemporary Islamic lifestyle & premium menswear e-commerce store with seamless Cash on Delivery, dynamic variations, and LiteSpeed high-speed checkout.',
    taglineBn:
      'কনটেম্পোরারি ইসলামিক লাইফস্টাইল ও প্রিমিয়াম মেন্সওয়্যার ই-কমার্স স্টোর—ক্যাশ অন ডেলিভারি, ভ্যারিয়েশন সিলেক্টর ও সুপারফাস্ট চেকআউটসহ।',
    category: 'Lifestyle & Contemporary Menswear',
    categoryBn: 'লাইফস্টাইল ও প্রিমিয়াম ক্লোদিং',
    url: 'https://zenlook.shop/',
    displayUrl: 'zenlook.shop',
    badge: 'NEW LAUNCH • LIVE E-COMMERCE',
    badgeBn: 'নতুন ওয়েবসাইট • লাইভ স্টোর',
    tabBadge: 'NEW',
    tabBadgeBn: 'নতুন',
    icon: 'shopping',
    accentColor: '#10b981',
    highlights: [
      {
        title: 'Full-Stack E-Commerce',
        titleBn: 'আধুনিক ই-কমার্স আর্কিটেকচার',
        desc: 'WooCommerce & custom PHP plugins engineered for high-conversion sales, real-time cart & inventory management.',
        descBn: 'কাস্টম PHP প্লাগইন, হাই-কনভার্সন সেলস ও রিয়েল-টাইম ইনভেনটরি সম্বলিত শক্তিশালী আর্কিটেকচার।',
      },
      {
        title: '100% Mobile Responsive',
        titleBn: '১০০% মোবাইল অপটিমাইজড',
        desc: 'Pixel-perfect UI tailored for smartphone shoppers with fluid touch galleries & responsive variation drawers.',
        descBn: 'মোবাইল শপিংয়ের জন্য অপটিমাইজড ফ্লুইড টাচ গ্যালারি ও রেসপনসিভ ভ্যারিয়েশন প্যানেল।',
      },
      {
        title: 'Instant Cash On Delivery',
        titleBn: 'ক্যাশ অন ডেলিভারি ইঞ্জিন',
        desc: 'One-page streamlined fast checkout with coupon logic, automated delivery calculations, and instant validation.',
        descBn: 'ওয়ান-পেজ এক্সপ্রেস চেকআউট, প্রোমো কুপন ও অটোমেটেড সারা বাংলাদেশ ডেলিভারি হিসাব।',
      },
      {
        title: 'LiteSpeed & Cloudflare CDN',
        titleBn: 'ক্লাউডফ্লেয়ার ও লাইটস্পিড',
        desc: 'Secured with Cloudflare SSL, LiteSpeed Edge Caching, and sub-second page delivery across Bangladesh & globally.',
        descBn: 'ক্লাউডফ্লেয়ার SSL এনক্রিপশন, লাইটস্পিড এজ ক্যাশিং ও সাব-সেকেন্ড পেজ লোড পারফরম্যান্স।',
      },
    ],
  },
  {
    id: 'carbook',
    name: 'CARBOOK',
    nameBn: 'কারবুক',
    brandTitle: 'CARBOOK WEB PLATFORM',
    brandTitleBn: 'কারবুক ওয়েব প্ল্যাটফর্ম',
    tagline:
      'Next.js & Node.js high-performance web platform for on-demand car rentals, intercity travel, and automated fare routing.',
    taglineBn:
      'অন-ডিমান্ড কার রেন্টাল এবং ইন্টারসিটি ভ্রমণের জন্য Next.js ও Node.js হাই-পারফরম্যান্স ওয়েব প্ল্যাটফর্ম।',
    category: 'On-Demand Mobility & Car Rental',
    categoryBn: 'অন-ডিমান্ড কার রেন্টাল ও ট্রাভেল',
    url: 'https://www.carbookbd.com/',
    displayUrl: 'carbookbd.com',
    badge: 'ENTERPRISE • LIVE DEMO',
    badgeBn: 'এন্টারপ্রাইজ • লাইভ ডেমো',
    tabBadge: 'WEB',
    tabBadgeBn: 'ওয়েব',
    icon: 'travel',
    accentColor: '#06b6d4',
    highlights: [
      {
        title: 'Full-Stack Web',
        titleBn: 'ফুল-স্ট্যাক ওয়েব',
        desc: 'Next.js & Node.js high-performance web platform live on www.carbookbd.com with clean modular code.',
        descBn: 'www.carbookbd.com-এ লাইভ Next.js ও Node.js হাই-পারফরম্যান্স ওয়েব পোর্টাল।',
      },
      {
        title: '100% Responsive',
        titleBn: '১০০% রেসপনসিভ',
        desc: 'Pixel-perfect UI engineered for Desktop Laptop, Tablet iPad & Smartphones.',
        descBn: 'ডেস্কটপ ল্যাপটপ, ট্যাবলেট আইপ্যাড ও স্মার্টফোনের জন্য অপটিমাইজড UI।',
      },
      {
        title: 'Real-Time Engine',
        titleBn: 'রিয়েল-টাইম ইঞ্জিন',
        desc: 'Intercity car booking, multi-stop routing & automated rate calculation.',
        descBn: 'ইন্টারসিটি কার বুকিং, মাল্টি-স্টপ রাউটিং ও অটোমেটেড ফেয়ার ক্যালকুলেশন।',
      },
      {
        title: 'Cloud VPS Hosted',
        titleBn: 'ক্লাউড VPS হোস্টেড',
        desc: 'Secured with SSL, Nginx reverse proxy & 99.9% uptime cloud architecture.',
        descBn: 'SSL এনক্রিপশন, Nginx রিভার্স প্রক্সি এবং ৯৯.৯% আপটাইম ক্লাউড ক্লাস্টার।',
      },
    ],
  },
]

export default function WebsiteShowcase() {
  const [selectedWebsiteId, setSelectedWebsiteId] = useState<string>('zenlook')
  const [activeMode, setActiveMode] = useState<DeviceMode>('3d-studio')
  const [iframeKey, setIframeKey] = useState<number>(0)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const { language, t } = useLanguage()

  const currentWebsite = websites.find((w) => w.id === selectedWebsiteId) || websites[0]
  const liveUrl = currentWebsite.url

  // Dynamic Scale calculation for pixel-perfect non-clipped responsiveness
  const laptopRef = useRef<HTMLDivElement>(null)
  const tabletRef = useRef<HTMLDivElement>(null)
  const phoneRef = useRef<HTMLDivElement>(null)
  const studioPhoneRef = useRef<HTMLDivElement>(null)
  const studioTabletRef = useRef<HTMLDivElement>(null)

  const [laptopScale, setLaptopScale] = useState<number>(0.65)
  const [tabletScale, setTabletScale] = useState<number>(0.65)
  const [phoneScale, setPhoneScale] = useState<number>(0.85)
  const [studioPhoneScale, setStudioPhoneScale] = useState<number>(0.56)
  const [studioTabletScale, setStudioTabletScale] = useState<number>(0.34)

  const handleSelectWebsite = (id: string) => {
    if (id === selectedWebsiteId) return
    setSelectedWebsiteId(id)
    setIsLoading(true)
    setIframeKey((prev) => prev + 1)
  }

  const reloadIframe = () => {
    setIsLoading(true)
    setIframeKey((prev) => prev + 1)
  }

  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      setActiveMode('phone')
    }
  }, [])

  const calcScales = useCallback(() => {
    if (laptopRef.current) {
      const w = laptopRef.current.clientWidth
      if (w > 0) setLaptopScale(Math.min(1, Math.max(0.3, w / 1280)))
    }
    if (tabletRef.current) {
      const w = tabletRef.current.clientWidth
      if (w > 0) setTabletScale(Math.min(1, Math.max(0.4, w / 768)))
    }
    if (phoneRef.current) {
      const w = phoneRef.current.clientWidth
      if (w > 0) setPhoneScale(Math.min(1, Math.max(0.65, w / 390)))
    }
    if (studioPhoneRef.current) {
      const w = studioPhoneRef.current.clientWidth
      if (w > 0) setStudioPhoneScale(w / 390)
    }
    if (studioTabletRef.current) {
      const w = studioTabletRef.current.clientWidth
      if (w > 0) setStudioTabletScale(w / 768)
    }
  }, [])

  useEffect(() => {
    calcScales()
    window.addEventListener('resize', calcScales)
    const t1 = setTimeout(calcScales, 150)
    const t2 = setTimeout(calcScales, 500)
    return () => {
      window.removeEventListener('resize', calcScales)
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [activeMode, selectedWebsiteId, calcScales])

  return (
    <section id="website" className="relative py-20 sm:py-28 overflow-hidden theme-main-bg theme-text-main border-t theme-border">
      {/* Subtle 3D Ambient Backdrop Glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] sm:w-[900px] sm:h-[900px] rounded-full opacity-10 pointer-events-none blur-3xl transition-colors duration-700"
        style={{
          background: `radial-gradient(circle, ${currentWebsite.accentColor} 0%, transparent 70%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Website Selector Tabs Bar */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-6 p-2 rounded-2xl bg-black/50 border theme-border backdrop-blur-md">
          <div className="text-[11px] font-mono uppercase tracking-wider text-slate-400 px-2 py-1 flex items-center gap-1.5 shrink-0">
            <Globe size={13} className="text-emerald-400" />
            <span>{language === 'bn' ? 'পোর্টফোলিও ওয়েবসাইট:' : 'PORTFOLIO WEBSITES:'}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {websites.map((site) => {
              const isSelected = site.id === currentWebsite.id
              return (
                <button
                  key={site.id}
                  onClick={() => handleSelectWebsite(site.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-gradient-to-r from-emerald-500/25 via-emerald-500/15 to-transparent border-emerald-400 text-white shadow-lg shadow-emerald-500/20 scale-[1.02]'
                      : 'border-white/10 bg-white/5 text-slate-400 hover:text-white hover:border-white/25 hover:bg-white/10'
                  }`}
                >
                  {site.icon === 'shopping' ? (
                    <ShoppingBag size={14} className={isSelected ? 'text-emerald-400' : 'text-slate-400'} />
                  ) : (
                    <Car size={14} className={isSelected ? 'text-cyan-400' : 'text-slate-400'} />
                  )}
                  <span className="font-semibold text-xs sm:text-sm">
                    {language === 'bn' ? site.nameBn : site.name}
                  </span>
                  <span
                    className={`text-[9px] uppercase font-bold px-1.5 py-0.5 rounded-full ${
                      isSelected
                        ? 'bg-emerald-500 text-slate-950 font-black'
                        : 'bg-white/10 text-slate-400'
                    }`}
                  >
                    {language === 'bn' ? site.tabBadgeBn : site.tabBadge}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Section Header */}
        <motion.div
          key={`header-${currentWebsite.id}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10 border-b theme-border pb-5"
        >
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold flex items-center gap-1.5">
                <Globe size={13} />
                <span>{language === 'bn' ? currentWebsite.badgeBn : currentWebsite.badge}</span>
              </p>
            </div>
            <h2 className="font-billboard text-3xl xs:text-4xl sm:text-5xl theme-text-main tracking-wide">
              {language === 'bn' ? currentWebsite.brandTitleBn : currentWebsite.brandTitle}
            </h2>
            <p className="text-xs sm:text-sm theme-text-muted max-w-2xl mt-1.5 font-mono">
              {language === 'bn' ? currentWebsite.taglineBn : currentWebsite.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-theme-primary px-4 py-2.5 rounded-xl text-xs uppercase tracking-wider font-bold flex items-center gap-1.5 shadow-lg group cursor-pointer"
            >
              <span>{t.website.visitSite}</span>
              <ArrowUpRight
                size={14}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </a>

            <button
              onClick={reloadIframe}
              className="btn-theme-secondary px-3.5 py-2.5 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 cursor-pointer hover:bg-white/10"
              title="Refresh Live Preview"
            >
              <RotateCw size={13} className={isLoading ? 'animate-spin' : ''} />
              <span className="hidden xs:inline">{language === 'bn' ? 'রিফ্রেশ' : 'Reload'}</span>
            </button>
          </div>
        </motion.div>

        {/* 3D Mode Selector Pills */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 p-2 rounded-2xl bg-black/60 border border-white/10 backdrop-blur-md">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            <button
              onClick={() => setActiveMode('3d-studio')}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                activeMode === '3d-studio'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 font-black shadow-lg shadow-emerald-500/20 scale-[1.02]'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Box size={14} />
              <span>3D Multi-Device Studio</span>
            </button>

            <button
              onClick={() => setActiveMode('phone')}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                activeMode === 'phone'
                  ? 'bg-emerald-500 text-slate-950 font-black shadow-md scale-[1.02]'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <FaAndroid size={14} className={activeMode === 'phone' ? 'text-black' : 'text-[#3ddc84]'} />
              <span>Android Phone (3D)</span>
            </button>

            <button
              onClick={() => setActiveMode('laptop')}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                activeMode === 'laptop'
                  ? 'bg-emerald-500 text-slate-950 font-black shadow-md scale-[1.02]'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Laptop size={14} />
              <span>Laptop (1280px)</span>
            </button>

            <button
              onClick={() => setActiveMode('tablet')}
              className={`px-3.5 py-2 rounded-xl text-xs font-mono font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                activeMode === 'tablet'
                  ? 'bg-emerald-500 text-slate-950 font-black shadow-md scale-[1.02]'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Tablet size={14} />
              <span>Tablet (768px)</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400 px-2 truncate">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="text-slate-500">Live URL:</span>
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:underline truncate font-semibold"
            >
              {currentWebsite.url}
            </a>
          </div>
        </div>

        {/* ------------------------------------------------------------------ */}
        {/* MODE 1: 3D MULTI-DEVICE STUDIO (Isometric Depth & Overlap)         */}
        {/* ------------------------------------------------------------------ */}
        {activeMode === '3d-studio' && (
          <motion.div
            key={`studio-${currentWebsite.id}-${iframeKey}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative w-full py-4 sm:py-8 flex items-center justify-center"
            style={{ perspective: 1400 }}
          >
            {/* Unified 3D Stage */}
            <div className="relative w-full max-w-5xl flex items-center justify-center">
              {/* BACKDROP/CENTER: 3D LAPTOP FRAME */}
              <div
                className="relative z-10 w-full max-w-4xl rounded-t-[26px] sm:rounded-t-[34px] border-[5px] sm:border-[7px] border-[#27272a] bg-[#0c0c0e] p-2 sm:p-3 shadow-[0_25px_60px_rgba(0,0,0,0.85)] transition-transform duration-500 hover:scale-[1.01]"
                style={{
                  transform: 'rotateX(3deg)',
                  transformOrigin: 'bottom center',
                }}
              >
                {/* Laptop Camera Notch */}
                <div className="w-2.5 h-2.5 rounded-full bg-black border border-neutral-700 mx-auto mb-2 flex items-center justify-center">
                  <span className="w-1 h-1 rounded-full bg-blue-500/80" />
                </div>

                {/* Browser Navigation Bar */}
                <div className="w-full h-8 bg-[#18181b] rounded-t-xl px-3 flex items-center justify-between text-xs text-slate-400 border-b border-white/5 select-none mb-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-black/60 border border-white/10 text-[10px] font-mono text-slate-300 truncate max-w-[260px] sm:max-w-xs">
                    <Lock size={10} className="text-emerald-400 shrink-0" />
                    <span className="truncate">{currentWebsite.url}</span>
                  </div>
                  <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white" title="Open Full">
                    <ExternalLink size={12} />
                  </a>
                </div>

                {/* Scaled Desktop Iframe Viewport (Zero Scrollbar) */}
                <div
                  ref={laptopRef}
                  className="w-full overflow-hidden bg-white relative rounded-b-xl"
                  style={{ height: `${800 * laptopScale}px` }}
                >
                  <iframe
                    key={`studio-laptop-${currentWebsite.id}-${iframeKey}`}
                    src={liveUrl}
                    scrolling="no"
                    title={`${currentWebsite.name} 3D Studio Desktop View`}
                    className="absolute top-0 left-0 border-0 pointer-events-auto"
                    style={{
                      width: '1280px',
                      height: '800px',
                      transform: `scale(${laptopScale})`,
                      transformOrigin: 'top left',
                      overflow: 'hidden',
                      scrollbarWidth: 'none',
                      msOverflowStyle: 'none',
                    }}
                    loading="lazy"
                  />
                </div>

                {/* Laptop Lower Hinge Strip */}
                <div className="w-full h-3 bg-gradient-to-b from-[#27272a] to-[#121214] rounded-b-xl border-t border-white/5 flex items-center justify-center">
                  <div className="w-24 h-1 rounded-full bg-neutral-600" />
                </div>
              </div>

              {/* FOREGROUND RIGHT: 3D FLOATING ANDROID FLAGSHIP PHONE (Zero Scrollbar, Edge-to-Edge) */}
              <motion.div
                initial={{ opacity: 0, x: 30, y: 30 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                onClick={() => setActiveMode('phone')}
                className="absolute -bottom-8 -right-2 xs:-right-4 sm:-right-8 lg:-right-4 z-30 w-[170px] xs:w-[200px] sm:w-[235px] cursor-pointer group"
                style={{
                  transform: 'rotateY(-8deg) rotateX(3deg) translateZ(50px)',
                  transformStyle: 'preserve-3d',
                }}
                title="Click to view in Android Phone Mode"
              >
                {/* Modern Android Flagship Frame */}
                <div className="w-full rounded-[38px] sm:rounded-[44px] border-[3.5px] sm:border-[4.5px] border-[#2c2d30] bg-[#0c0d0e] p-1.5 sm:p-2 shadow-[0_30px_70px_rgba(0,0,0,0.95)] ring-1 ring-emerald-500/30 group-hover:ring-emerald-400 group-hover:scale-105 transition-all duration-300 relative">
                  {/* Android Hardware Side Buttons */}
                  <div className="absolute -right-[4.5px] top-14 w-[2.5px] h-7 rounded-r bg-[#3f3f46]" />
                  <div className="absolute -right-[4.5px] top-24 w-[2.5px] h-12 rounded-r bg-[#3f3f46]" />

                  {/* Micro Speaker Ear-Piece */}
                  <div className="w-10 sm:w-12 h-[2px] rounded-full bg-neutral-700/80 mx-auto mb-1" />

                  {/* Inner Screen Display */}
                  <div className="w-full rounded-[28px] sm:rounded-[34px] overflow-hidden bg-white flex flex-col relative shadow-inner">
                    {/* Native Android Status Bar with Centered Punch-Hole Camera */}
                    <div className="w-full h-5 sm:h-5.5 px-3 flex items-center justify-between text-[9px] font-mono select-none bg-white text-stone-800 z-20 flex-shrink-0 pt-0.5 border-b border-stone-100">
                      <span className="font-bold text-[9px] text-stone-800">9:41</span>

                      {/* Centered Android Punch-Hole Camera Dot */}
                      <div className="w-2.5 h-2.5 rounded-full bg-black flex items-center justify-center border border-neutral-700 shadow-inner">
                        <span className="w-1 h-1 rounded-full bg-[#18181b]" />
                      </div>

                      <div className="flex items-center gap-1 text-stone-700">
                        <span className="text-[8px] font-bold">5G</span>
                        <div className="w-3 h-1.5 rounded-[1px] border border-stone-700 flex items-center p-0.2">
                          <div className="w-full h-full bg-stone-700 rounded-[0.5px]" />
                        </div>
                      </div>
                    </div>

                    {/* Pixel-Perfect Scaled Mobile Viewport with Zero Scrollbar */}
                    <div
                      ref={studioPhoneRef}
                      className="w-full overflow-hidden bg-white relative"
                      style={{
                        height: `${780 * studioPhoneScale}px`,
                      }}
                    >
                      <iframe
                        src={liveUrl}
                        scrolling="no"
                        title={`${currentWebsite.name} 3D Studio Android View`}
                        className="absolute top-0 left-0 border-0 pointer-events-none"
                        style={{
                          width: '390px',
                          height: '780px',
                          transform: `scale(${studioPhoneScale})`,
                          transformOrigin: 'top left',
                          overflow: 'hidden',
                          scrollbarWidth: 'none',
                          msOverflowStyle: 'none',
                        }}
                        loading="lazy"
                      />

                      {/* Hover Click-to-Zoom Indicator */}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-2 text-center pointer-events-none">
                        <span className="px-2.5 py-1 rounded-full bg-emerald-500 text-slate-950 font-bold text-[9px] font-mono uppercase tracking-wider mb-1 flex items-center gap-1 shadow-md">
                          <FaAndroid size={11} />
                          <span>Tap to Zoom</span>
                        </span>
                        <span className="text-white font-bold text-xs font-billboard">
                          Android Mode
                        </span>
                      </div>
                    </div>

                    {/* Android Gesture Navigation Line */}
                    <div className="w-full h-3 bg-white flex items-center justify-center flex-shrink-0 z-20 pb-0.5">
                      <div className="w-16 h-0.5 rounded-full bg-stone-300" />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* FOREGROUND LEFT: 3D FLOATING TABLET (Zero Scrollbar) */}
              <motion.div
                initial={{ opacity: 0, x: -30, y: 30 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                onClick={() => setActiveMode('tablet')}
                className="hidden md:block absolute -bottom-6 -left-6 sm:-left-10 z-20 w-[220px] sm:w-[270px] cursor-pointer group"
                style={{
                  transform: 'rotateY(8deg) rotateX(3deg) translateZ(30px)',
                  transformStyle: 'preserve-3d',
                }}
                title="Click to zoom in Tablet Mode"
              >
                <div className="w-full rounded-[32px] sm:rounded-[38px] border-[5px] border-[#27272a] bg-[#0c0c0e] p-2 shadow-[0_30px_60px_rgba(0,0,0,0.85)] ring-1 ring-white/10 group-hover:ring-emerald-400 group-hover:scale-105 transition-all duration-300">
                  <div className="w-2 h-2 rounded-full bg-black border border-neutral-700 mx-auto mb-1.5" />

                  <div
                    ref={studioTabletRef}
                    className="w-full overflow-hidden bg-white relative rounded-[20px]"
                    style={{
                      height: `${850 * studioTabletScale}px`,
                    }}
                  >
                    <iframe
                      src={liveUrl}
                      scrolling="no"
                      title={`${currentWebsite.name} 3D Studio Tablet View`}
                      className="absolute top-0 left-0 border-0 pointer-events-none"
                      style={{
                        width: '768px',
                        height: '850px',
                        transform: `scale(${studioTabletScale})`,
                        transformOrigin: 'top left',
                        overflow: 'hidden',
                        scrollbarWidth: 'none',
                        msOverflowStyle: 'none',
                      }}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-2 text-center pointer-events-none">
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500 text-slate-950 font-bold text-[9px] font-mono uppercase tracking-wider mb-1 flex items-center gap-1">
                        <ZoomIn size={10} /> Tap to Zoom
                      </span>
                      <span className="text-white font-bold text-xs">
                        Tablet Mode
                      </span>
                    </div>
                  </div>
                  <div className="w-20 h-1 rounded-full bg-neutral-600 mx-auto mt-1.5" />
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* MODE 2: ANDROID PHONE MODE (Full-Height Flagship Android Smartphone)*/}
        {/* ------------------------------------------------------------------ */}
        {activeMode === 'phone' && (
          <motion.div
            key={`phone-${currentWebsite.id}-${iframeKey}`}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center w-full py-4"
          >
            {/* Flagship Android Smartphone Frame */}
            <div
              className="relative w-full max-w-[340px] xs:max-w-[365px] sm:max-w-[385px] rounded-[42px] sm:rounded-[48px] border-[4.5px] sm:border-[6px] border-[#27272a] bg-[#09090b] p-2 sm:p-2.5 shadow-[0_30px_70px_rgba(0,0,0,0.85)] ring-1 ring-emerald-500/20"
              style={{
                transform: 'rotateX(2deg)',
              }}
            >
              {/* Android Hardware Side Buttons */}
              <div className="absolute -right-[6px] top-24 w-[2.5px] h-10 rounded-r bg-[#3f3f46]" />
              <div className="absolute -right-[6px] top-38 w-[2.5px] h-14 rounded-r bg-[#3f3f46]" />

              {/* Top Speaker Ear-piece Slit */}
              <div className="w-14 sm:w-16 h-[2px] rounded-full bg-neutral-700/80 mx-auto mb-1.5" />

              {/* Inner Screen */}
              <div className="w-full rounded-[32px] sm:rounded-[38px] overflow-hidden bg-white flex flex-col relative shadow-inner">
                {/* Android Status Bar with Centered Punch-Hole Camera */}
                <div className="w-full h-6 px-3.5 flex items-center justify-between text-[10px] font-mono select-none bg-white text-stone-800 z-20 flex-shrink-0 border-b border-stone-100">
                  <span className="font-bold text-[10px] text-stone-900">9:41</span>

                  {/* Centered Android Punch-Hole Camera */}
                  <div className="w-3 h-3 rounded-full bg-black flex items-center justify-center border border-neutral-700 shadow-inner">
                    <span className="w-1 h-1 rounded-full bg-[#1e293b]" />
                  </div>

                  <div className="flex items-center gap-1.5 text-stone-700">
                    <span className="text-[9px] font-bold">5G</span>
                    <div className="w-3.5 h-1.5 rounded-[1px] border border-stone-700 flex items-center p-0.2">
                      <div className="w-full h-full bg-stone-700 rounded-[0.5px]" />
                    </div>
                  </div>
                </div>

                {/* Real Mobile Scaled Viewport - Zero Scrollbar */}
                <div
                  ref={phoneRef}
                  className="w-full overflow-hidden bg-white relative"
                  style={{
                    height: `${780 * phoneScale}px`,
                  }}
                >
                  <iframe
                    key={`phone-mode-${currentWebsite.id}-${iframeKey}`}
                    src={liveUrl}
                    scrolling="no"
                    title={`${currentWebsite.name} Mobile Website Live`}
                    onLoad={() => setIsLoading(false)}
                    className="absolute top-0 left-0 border-0 pointer-events-auto"
                    style={{
                      width: '390px',
                      height: '780px',
                      transform: `scale(${phoneScale})`,
                      transformOrigin: 'top left',
                      overflow: 'hidden',
                      scrollbarWidth: 'none',
                      msOverflowStyle: 'none',
                    }}
                    loading="lazy"
                  />
                </div>

                {/* Android Bottom Gesture Navigation Line */}
                <div className="w-full h-3.5 bg-white flex items-center justify-center flex-shrink-0 z-20 pb-0.5">
                  <div className="w-20 h-0.5 rounded-full bg-stone-300" />
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs font-mono text-slate-400 flex items-center gap-2">
              <FaAndroid className="text-[#3ddc84]" size={14} />
              <span>
                {language === 'bn'
                  ? 'অ্যান্ড্রয়েড ফোন মোড • লাইভ রেসপনসিভ মোবাইল ইন্টারফেস'
                  : 'Flagship Android View • Live Interactive Mobile Responsive Engine'}
              </span>
            </p>
          </motion.div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* MODE 3: LAPTOP MODE (1280px Desktop MacBook Pro)                   */}
        {/* ------------------------------------------------------------------ */}
        {activeMode === 'laptop' && (
          <motion.div
            key={`laptop-${currentWebsite.id}-${iframeKey}`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center w-full py-4"
          >
            <div className="w-full max-w-5xl rounded-t-[30px] sm:rounded-t-[36px] border-[5px] sm:border-[7px] border-[#27272a] bg-[#0c0c0e] p-2.5 sm:p-3 shadow-2xl relative">
              <div className="w-2.5 h-2.5 rounded-full bg-black border border-neutral-700 mx-auto mb-2 flex items-center justify-center">
                <span className="w-1 h-1 rounded-full bg-blue-500/80" />
              </div>

              <div className="w-full h-8 bg-[#18181b] rounded-t-xl px-3 flex items-center justify-between border-b border-white/5 text-xs text-slate-400 select-none mb-0.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block" />
                </div>
                <div className="flex items-center gap-1.5 px-4 py-0.5 rounded-full bg-black/60 border border-white/10 text-[10px] font-mono text-slate-300 max-w-md truncate">
                  <Lock size={10} className="text-emerald-400 shrink-0" />
                  <span className="truncate">{currentWebsite.url}</span>
                </div>
                <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white" title="Open in new tab">
                  <ExternalLink size={12} />
                </a>
              </div>

              <div
                ref={laptopRef}
                className="w-full overflow-hidden bg-white relative rounded-b-xl"
                style={{ height: `${780 * laptopScale}px` }}
              >
                <iframe
                  key={`laptop-mode-${currentWebsite.id}-${iframeKey}`}
                  src={liveUrl}
                  scrolling="no"
                  title={`${currentWebsite.name} Desktop Website Live`}
                  onLoad={() => setIsLoading(false)}
                  className="absolute top-0 left-0 border-0 pointer-events-auto"
                  style={{
                    width: '1280px',
                    height: '780px',
                    transform: `scale(${laptopScale})`,
                    transformOrigin: 'top left',
                    overflow: 'hidden',
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none',
                  }}
                  loading="lazy"
                />
              </div>
            </div>

            <div className="w-full max-w-[104%] h-3.5 sm:h-4.5 bg-gradient-to-b from-[#27272a] via-[#1c1c1f] to-[#121214] rounded-b-2xl border-t border-white/10 shadow-2xl flex items-center justify-center">
              <div className="w-24 sm:w-32 h-1 rounded-full bg-[#3f3f46]" />
            </div>
          </motion.div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* MODE 4: TABLET MODE (768px iPad Pro)                               */}
        {/* ------------------------------------------------------------------ */}
        {activeMode === 'tablet' && (
          <motion.div
            key={`tablet-${currentWebsite.id}-${iframeKey}`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center w-full py-4"
          >
            <div className="w-full max-w-xl rounded-[38px] sm:rounded-[44px] border-[6px] sm:border-[8px] border-[#27272a] bg-[#0c0c0e] p-3 shadow-2xl relative">
              <div className="w-2.5 h-2.5 rounded-full bg-black border border-neutral-700 mx-auto mb-2 flex items-center justify-center">
                <span className="w-1 h-1 rounded-full bg-blue-500/80" />
              </div>

              <div className="w-full h-7 bg-[#18181b] rounded-t-xl px-3 flex items-center justify-between text-[10px] font-mono text-slate-400 mb-1">
                <span className="text-emerald-400 flex items-center gap-1">
                  <Lock size={10} /> {currentWebsite.displayUrl}
                </span>
                <span className="text-[9px] text-slate-500 uppercase font-bold">iPad Pro (768px)</span>
              </div>

              <div
                ref={tabletRef}
                className="w-full overflow-hidden bg-white relative rounded-xl"
                style={{ height: `${940 * tabletScale}px` }}
              >
                <iframe
                  key={`tablet-mode-${currentWebsite.id}-${iframeKey}`}
                  src={liveUrl}
                  scrolling="no"
                  title={`${currentWebsite.name} Tablet Live`}
                  onLoad={() => setIsLoading(false)}
                  className="absolute top-0 left-0 border-0 pointer-events-auto"
                  style={{
                    width: '768px',
                    height: '940px',
                    transform: `scale(${tabletScale})`,
                    transformOrigin: 'top left',
                    overflow: 'hidden',
                    scrollbarWidth: 'none',
                    msOverflowStyle: 'none',
                  }}
                  loading="lazy"
                />
              </div>

              <div className="w-28 h-1 rounded-full bg-neutral-600 mx-auto mt-2.5" />
            </div>
          </motion.div>
        )}

        {/* Architecture Highlights Below Devices */}
        <div className="mt-8 sm:mt-12 grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {currentWebsite.highlights.map((h, index) => (
            <div key={index} className="p-4 rounded-2xl border theme-border bg-black/40 space-y-1 hover:border-emerald-500/30 transition-colors">
              <span className="text-emerald-400 font-bold text-xs font-mono uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 size={13} />
                <span>{language === 'bn' ? h.titleBn : h.title}</span>
              </span>
              <p className="text-xs theme-text-muted leading-relaxed">
                {language === 'bn' ? h.descBn : h.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
