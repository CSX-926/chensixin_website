import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { useLang } from '@/i18n'
import { experience, stats } from '@/data/experience'

function useCountUp(target: number, run: boolean, duration = 1600) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!run) return
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      setValue(Math.floor(target * progress))
      if (progress < 1) raf = requestAnimationFrame(tick)
      else setValue(target)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, run, duration])
  return value
}

const StatCard = ({ stat, run }: { stat: (typeof stats)[number]; run: boolean }) => {
  const { tl } = useLang()
  const value = useCountUp(stat.value, run)
  return (
    <div className="py-2">
      <div className="font-serif text-4xl sm:text-5xl font-semibold text-primary mb-2 tabular-nums">
        {value}
        {stat.suffix}
      </div>
      <p className="text-sm text-muted-foreground leading-snug">{tl(stat.label)}</p>
    </div>
  )
}

const ExperienceSection = () => {
  const { t, tl } = useLang()
  const [run, setRun] = useState(false)
  const statsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = statsRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setRun(true)
          observer.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const itemVariants = {
    hidden: { y: 24, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
  }

  return (
    <section id="experience" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          <motion.div variants={itemVariants} className="max-w-3xl mb-14">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-5">
              {t('experience.eyebrow')}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground leading-[1.05] tracking-tight">
              {t('experience.title')}
            </h2>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            ref={statsRef}
            variants={itemVariants}
            className="grid grid-cols-3 gap-6 sm:gap-10 mb-20 py-8 border-t border-b border-border"
          >
            {stats.map((stat, i) => (
              <StatCard key={i} stat={stat} run={run} />
            ))}
          </motion.div>

          {/* Timeline */}
          <div className="relative border-l border-border pl-6 sm:pl-10 space-y-12">
            {experience.map((entry) => (
              <motion.div key={entry.id} variants={itemVariants} className="relative">
                <span className="absolute -left-[27px] sm:-left-[43px] top-2 w-3 h-3 rounded-full bg-primary ring-4 ring-card" />
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1.5">
                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-foreground">{tl(entry.role)}</h3>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums shrink-0">{tl(entry.period)}</span>
                </div>
                <p className="text-primary font-medium mb-3">{tl(entry.org)}</p>
                <p className="text-muted-foreground mb-4 leading-relaxed">{tl(entry.summary)}</p>
                <ul className="space-y-2">
                  {tl(entry.highlights).map((h, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                      <span className="w-1.5 h-1.5 bg-primary/60 rounded-full mt-2 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ExperienceSection
