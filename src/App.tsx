import { useEffect, useRef, useState, type ReactNode } from 'react'
import Hls from 'hls.js'
import { motion } from 'motion/react'
import { ArrowUpRight, BarChart3, Palette, Play, Shield, Zap } from 'lucide-react'

import { Button } from '@/components/ui/button'
import logoIcon from '@/assets/logo-icon.png'
import featureOne from '@/assets/feature-1.gif'
import featureTwo from '@/assets/feature-2.gif'

const heroVideo = 'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4'
const startVideo = 'https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8'
const statsVideo = 'https://stream.mux.com/NcU3HlHeF7CUL86azTTzpy3Tlb00d6iF3BmCdFslMJYM.m3u8'
const ctaVideo = 'https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8'

function HlsVideo({ src, className = '' }: { src: string; className?: string }) {
  const videoRef = useRef<HTMLVideoElement | null>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    let hls: Hls | null = null
    if (video.canPlayType('application/vnd.apple.mpegurl')) {
      video.src = src
    } else if (Hls.isSupported()) {
      hls = new Hls({ enableWorker: true, lowLatencyMode: true })
      hls.loadSource(src)
      hls.attachMedia(video)
    }

    return () => hls?.destroy()
  }, [src])

  return (
    <video
      ref={videoRef}
      className={`absolute inset-0 h-full w-full object-cover ${className}`}
      autoPlay
      loop
      muted
      playsInline
      aria-hidden="true"
    />
  )
}

function BlurText({ text, className = '', delay = 100 }: { text: string; className?: string; delay?: number }) {
  const ref = useRef<HTMLHeadingElement | null>(null)
  const [visible, setVisible] = useState(false)
  const words = text.split(' ')

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <h1 ref={ref} className={className}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="inline-block pr-[0.18em]"
          initial={{ filter: 'blur(10px)', opacity: 0, y: 50 }}
          animate={
            visible
              ? {
                  filter: ['blur(10px)', 'blur(5px)', 'blur(0px)'],
                  opacity: [0, 0.5, 1],
                  y: [50, -5, 0],
                }
              : undefined
          }
          transition={{ delay: (delay * index) / 1000, duration: 0.7, times: [0, 0.5, 1], ease: 'easeOut' }}
        >
          {word}
        </motion.span>
      ))}
    </h1>
  )
}

function FadeIn({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
      whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ delay, duration: 0.6, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

function Navbar() {
  const links = ['Home', 'Services', 'Work', 'Process', 'Pricing']
  return (
    <nav className="fixed left-0 right-0 top-4 z-50 px-8 py-3 lg:px-16">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <a href="#home" aria-label="Studio home" className="block rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-white/60">
          <img src={logoIcon} alt="Studio logo" className="h-12 w-12" />
        </a>
        <div className="liquid-glass hidden rounded-full px-1.5 py-1 md:flex md:items-center md:gap-1">
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="px-3 py-2 text-sm font-medium text-foreground/90 transition hover:text-white font-body">
              {link}
            </a>
          ))}
          <a href="#contact" className="ml-1 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-black transition hover:bg-white/85 font-body">
            Get Started <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </nav>
  )
}

function Hero() {
  const partners = ['Stripe', 'Vercel', 'Linear', 'Notion', 'Figma']
  return (
    <section id="home" className="relative h-[1000px] overflow-visible bg-black">
      <video
        className="absolute left-0 z-0 h-auto w-full object-contain"
        style={{ top: '20%' }}
        src={heroVideo}
        poster="/images/hero_bg.jpeg"
        autoPlay
        loop
        muted
        playsInline
        aria-hidden="true"
      />
      <div className="absolute inset-0 z-0 bg-black/5" />
      <div className="pointer-events-none absolute bottom-0 z-[1] h-[300px] w-full bg-gradient-to-b from-transparent to-black" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-center px-6 text-center" style={{ paddingTop: 150 }}>
        <FadeIn>
          <div className="liquid-glass inline-flex items-center gap-3 rounded-full px-1 py-1 text-xs text-white/80 font-body">
            <span className="rounded-full bg-white px-3 py-1 font-semibold text-black">New</span>
            <span className="pr-3">Introducing AI-powered web design.</span>
          </div>
        </FadeIn>

        <BlurText
          text="The Website Your Brand Deserves"
          delay={100}
          className="mt-8 max-w-2xl text-6xl font-heading italic leading-[0.8] tracking-[-4px] text-foreground md:text-7xl lg:text-[5.5rem]"
        />

        <motion.p
          className="mt-7 max-w-xl text-sm font-light leading-tight text-white font-body md:text-base"
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6, ease: 'easeOut' }}
        >
          Stunning design. Blazing performance. Built by AI, refined by experts. This is web design, wildly reimagined.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-col items-center gap-4 sm:flex-row"
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6, ease: 'easeOut' }}
        >
          <Button className="px-5 py-2.5">
            Get Started <ArrowUpRight className="h-4 w-4" />
          </Button>
          <button className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white/90 transition hover:text-white font-body">
            <Play className="h-4 w-4 fill-white" /> Watch the Film
          </button>
        </motion.div>

        <div className="mt-auto w-full pb-8 pt-16">
          <div className="mb-8 flex justify-center">
            <div className="liquid-glass rounded-full px-3.5 py-1 text-xs font-medium text-white/70 font-body">Trusted by the teams behind</div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16">
            {partners.map((partner) => (
              <span key={partner} className="text-2xl font-heading italic text-white md:text-3xl">
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function StartSection() {
  return (
    <section id="process" className="relative min-h-[500px] overflow-hidden bg-black py-32">
      <HlsVideo src={startVideo} />
      <VideoFades />
      <div className="relative z-10 mx-auto flex min-h-[500px] max-w-4xl flex-col items-center justify-center px-6 text-center">
        <FadeIn><span className="section-badge">How It Works</span></FadeIn>
        <FadeIn delay={0.1}><h2 className="section-heading mt-6">You dream it. We ship it.</h2></FadeIn>
        <FadeIn delay={0.2} className="mt-5 max-w-2xl">
          <p className="body-copy">Share your vision. Our AI handles the rest—wireframes, design, code, launch. All in days, not quarters.</p>
        </FadeIn>
        <FadeIn delay={0.3} className="mt-8">
          <Button className="px-6 py-3">Get Started <ArrowUpRight className="h-4 w-4" /></Button>
        </FadeIn>
      </div>
    </section>
  )
}

function VideoFades() {
  return (
    <>
      <div className="pointer-events-none absolute left-0 right-0 top-0 z-[1] h-[200px] bg-gradient-to-b from-black to-transparent" />
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-[1] h-[200px] bg-gradient-to-t from-black to-transparent" />
      <div className="absolute inset-0 z-[1] bg-black/35" />
    </>
  )
}

function SectionHeader({ badge, title }: { badge: string; title: string }) {
  return (
    <div className="mx-auto mb-16 max-w-3xl text-center">
      <span className="section-badge">{badge}</span>
      <h2 className="section-heading mt-6">{title}</h2>
    </div>
  )
}

function FeaturesChess() {
  const rows = [
    {
      title: 'Designed to convert. Built to perform.',
      body: 'Every pixel is intentional. Our AI studies what works across thousands of top sites—then builds yours to outperform them all.',
      button: 'Learn more',
      image: featureOne,
      reverse: false,
    },
    {
      title: 'It gets smarter. Automatically.',
      body: 'Your site evolves on its own. AI monitors every click, scroll, and conversion—then optimizes in real time. No manual updates. Ever.',
      button: 'See how it works',
      image: featureTwo,
      reverse: true,
    },
  ]

  return (
    <section id="services" className="bg-black px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader badge="Capabilities" title="Pro features. Zero complexity." />
        <div className="space-y-12">
          {rows.map((row) => (
            <FadeIn key={row.title}>
              <div className={`flex flex-col gap-8 lg:items-center ${row.reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
                <div className="flex-1 px-2 lg:px-8">
                  <h3 className="max-w-lg text-4xl font-heading italic leading-[0.9] tracking-tight text-white md:text-5xl">{row.title}</h3>
                  <p className="mt-5 max-w-xl text-sm font-light leading-relaxed text-white/60 font-body md:text-base">{row.body}</p>
                  <Button className="mt-8">{row.button} <ArrowUpRight className="h-4 w-4" /></Button>
                </div>
                <div className="liquid-glass flex-1 rounded-2xl p-2">
                  <img src={row.image} alt="Feature preview" className="h-full w-full rounded-[1rem] object-cover" />
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

function FeaturesGrid() {
  const cards = [
    { icon: Zap, title: 'Days, Not Months', body: "Concept to launch at a pace that redefines fast. Because waiting isn't a strategy." },
    { icon: Palette, title: 'Obsessively Crafted', body: 'Every detail considered. Every element refined. Design so precise, it feels inevitable.' },
    { icon: BarChart3, title: 'Built to Convert', body: 'Layouts informed by data. Decisions backed by performance. Results you can measure.' },
    { icon: Shield, title: 'Secure by Default', body: 'Enterprise-grade protection comes standard. SSL, DDoS mitigation, compliance. All included.' },
  ]
  return (
    <section id="work" className="bg-black px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader badge="Why Us" title="The difference is everything." />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon
            return (
              <FadeIn key={card.title}>
                <article className="liquid-glass h-full rounded-2xl p-6">
                  <div className="liquid-glass-strong mb-8 flex h-10 w-10 items-center justify-center rounded-full">
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-xl font-heading italic text-white">{card.title}</h3>
                  <p className="mt-4 text-sm font-light leading-relaxed text-white/60 font-body">{card.body}</p>
                </article>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Stats() {
  const stats = [
    ['200+', 'Sites launched'],
    ['98%', 'Client satisfaction'],
    ['3.2x', 'More conversions'],
    ['5 days', 'Average delivery'],
  ]
  return (
    <section className="relative overflow-hidden bg-black px-6 py-36">
      <HlsVideo src={statsVideo} className="saturate-0" />
      <VideoFades />
      <div className="relative z-10 mx-auto max-w-7xl">
        <FadeIn>
          <div className="liquid-glass rounded-3xl p-12 md:p-16">
            <div className="grid grid-cols-1 gap-10 text-center md:grid-cols-4">
              {stats.map(([value, label]) => (
                <div key={label}>
                  <div className="text-4xl font-heading italic text-white md:text-5xl lg:text-6xl">{value}</div>
                  <div className="mt-3 text-sm font-light text-white/60 font-body">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

function Testimonials() {
  const testimonials = [
    ['A complete rebuild in five days. The result outperformed everything we’d spent months building before.', 'Sarah Chen', 'CEO, Luminary'],
    ["Conversions up 4x. That's not a typo. The design just works differently when it's built on real data.", 'Marcus Webb', 'Head of Growth, Arcline'],
    ["They didn't just design our site. They defined our brand. World-class doesn't begin to cover it.", 'Elena Voss', 'Brand Director, Helix'],
  ]
  return (
    <section className="bg-black px-6 py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeader badge="What They Say" title="Don’t take our word for it." />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map(([quote, name, role]) => (
            <FadeIn key={name}>
              <article className="liquid-glass h-full rounded-2xl p-8">
                <p className="text-sm font-light italic leading-relaxed text-white/80 font-body">“{quote}”</p>
                <div className="mt-8">
                  <div className="text-sm font-medium text-white font-body">{name}</div>
                  <div className="mt-1 text-xs font-light text-white/50 font-body">{role}</div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

function CtaFooter() {
  return (
    <section id="contact" className="relative overflow-hidden bg-black px-6 py-36">
      <HlsVideo src={ctaVideo} />
      <VideoFades />
      <div className="relative z-10 mx-auto max-w-7xl text-center">
        <FadeIn>
          <h2 className="mx-auto max-w-3xl text-5xl font-heading italic leading-[0.85] tracking-tight text-white md:text-6xl lg:text-7xl">Your next website starts here.</h2>
        </FadeIn>
        <FadeIn delay={0.1}>
          <p className="mx-auto mt-6 max-w-xl text-sm font-light leading-relaxed text-white/60 font-body md:text-base">Book a free strategy call. See what AI-powered design can do. No commitment, no pressure. Just possibilities.</p>
        </FadeIn>
        <FadeIn delay={0.2} className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
          <Button>Book a Call <ArrowUpRight className="h-4 w-4" /></Button>
          <Button variant="secondary">View Pricing</Button>
        </FadeIn>

        <footer className="mt-32 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 md:flex-row">
          <p className="text-xs text-white/40 font-body">(c) 2026 Studio. All rights reserved.</p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Contact'].map((link) => (
              <a key={link} href="#contact" className="text-xs text-white/40 transition hover:text-white font-body">{link}</a>
            ))}
          </div>
        </footer>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <div className="bg-black">
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <div className="bg-black">
          <StartSection />
          <FeaturesChess />
          <FeaturesGrid />
          <Stats />
          <Testimonials />
          <CtaFooter />
        </div>
      </div>
    </div>
  )
}
