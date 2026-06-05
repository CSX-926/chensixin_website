import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowDown } from 'lucide-react'
import { useLang } from '@/i18n'
import { profile, positioning, interests } from '@/data/profile'
import { skillGroups } from '@/data/skills'

const ROTATE_MS = 2400

const HeroSection = () => {
  const { t, tl } = useLang()
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % positioning.length), ROTATE_MS)
    return () => clearInterval(id)
  }, [])

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  const itemVariants = {
    hidden: { y: 24, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-background px-4 sm:px-6 lg:px-8 pt-28 pb-20 overflow-hidden"
    >
      {/* faint hairline grid for spatial depth (no heavy decoration) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--border) 1px, transparent 1px)',
          backgroundSize: '160px 100%',
          maskImage: 'linear-gradient(to bottom, transparent, black 30%, black 70%, transparent)',
        }}
      />

      <div className="relative max-w-6xl mx-auto w-full">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}
        >
          <motion.p
            variants={itemVariants}
            className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-8"
          >
            {tl(profile.location)}
          </motion.p>

          <motion.h1
            variants={itemVariants}
            className="font-serif text-6xl sm:text-7xl lg:text-8xl font-semibold text-foreground leading-[0.95] tracking-tight"
          >
            {tl(profile.name)}
          </motion.h1>

          {/* positioning — all shown, active one highlighted in coral */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-xl sm:text-2xl lg:text-3xl font-medium"
          >
            {positioning.map((p, i) => (
              <span key={i} className="flex items-center gap-3">
                {i > 0 && <span className="text-border select-none" aria-hidden>/</span>}
                <span
                  className={`transition-colors duration-500 ${
                    i === index ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {tl(p)}
                </span>
              </span>
            ))}
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mt-8 text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed"
          >
            {tl(profile.tagline)}
          </motion.p>

          {/* Areas of interest */}
          <motion.div variants={itemVariants} className="mt-7 flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
              {t('hero.interests')}
            </span>
            <span className="hidden sm:inline-block w-6 h-px bg-border" aria-hidden />
            <div className="flex flex-wrap gap-2">
              {interests.map((item, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-foreground bg-accent border border-primary/15 px-3 py-1.5 rounded-full"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden />
                  {tl(item)}
                </span>
              ))}
            </div>
          </motion.div>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="mt-10 flex flex-wrap items-center gap-4">
            <button
              onClick={() => scrollTo('#contact')}
              className="group inline-flex items-center gap-2 bg-primary text-primary-foreground font-medium px-6 py-3 rounded-md hover:opacity-90 transition-opacity"
            >
              {t('hero.ctaContact')}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </button>
            <button
              onClick={() => scrollTo('#projects')}
              className="inline-flex items-center gap-2 text-foreground font-medium px-2 py-3 border-b border-transparent hover:border-foreground transition-colors"
            >
              {t('hero.ctaProjects')}
            </button>
          </motion.div>

          {/* core capabilities map teaser */}
          <motion.div
            variants={itemVariants}
            className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-px bg-border border border-border rounded-lg overflow-hidden"
          >
            {skillGroups.map((group) => (
              <div key={group.id} className="bg-background p-5">
                <p className="font-mono text-[11px] uppercase tracking-widest text-primary mb-2">
                  {tl(group.title)}
                </p>
                <p className="text-sm text-muted-foreground leading-snug">
                  {tl(group.skills[0].name)}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <button
        onClick={() => scrollTo('#about')}
        aria-label={t('nav.about')}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors"
      >
        <ArrowDown className="w-5 h-5 animate-bounce" />
      </button>
    </section>
  )
}

export default HeroSection
