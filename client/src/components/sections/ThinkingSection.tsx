import { motion } from 'framer-motion'
import { useLang } from '@/i18n'
import { thinkingPillars, perspectives } from '@/data/thinking'

const ThinkingSection = () => {
  const { t, tl } = useLang()

  const itemVariants = {
    hidden: { y: 24, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
  }

  return (
    <section id="thinking" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {/* Heading */}
          <motion.div variants={itemVariants} className="max-w-3xl mb-16 lg:mb-20">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-5">
              {t('thinking.eyebrow')}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground leading-[1.05] tracking-tight">
              {t('thinking.title')}
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              {t('thinking.subtitle')}
            </p>
          </motion.div>

          {/* Pillars — a numbered pipeline */}
          <div className="border-t border-border">
            {thinkingPillars.map((pillar) => (
              <motion.div
                key={pillar.id}
                variants={itemVariants}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 py-10 lg:py-12 border-b border-border transition-colors"
              >
                <div className="lg:col-span-3 flex items-baseline gap-4">
                  <span className="font-mono text-sm text-primary tabular-nums">{pillar.index}</span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground leading-tight">
                    {tl(pillar.title)}
                  </h3>
                </div>
                <div className="lg:col-span-9 space-y-4">
                  <p className="text-lg sm:text-xl text-foreground leading-snug max-w-3xl">
                    {tl(pillar.summary)}
                  </p>
                  <div className="flex gap-3 max-w-2xl">
                    <span className="mt-2 w-6 h-px bg-primary shrink-0" aria-hidden />
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {tl(pillar.evidence)}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Perspectives — personal convictions */}
          <motion.div variants={itemVariants} className="mt-20 lg:mt-24">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-8">
              {t('thinking.perspectivesLabel')}
            </p>
            <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
              {perspectives.map((p, i) => (
                <figure
                  key={i}
                  className="bg-card border border-border rounded-2xl p-8 lg:p-10"
                >
                  <span className="font-serif text-5xl leading-none text-primary/30 select-none" aria-hidden>
                    “
                  </span>
                  <blockquote className="-mt-4 font-serif text-xl sm:text-2xl text-foreground leading-snug">
                    {tl(p)}
                  </blockquote>
                </figure>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default ThinkingSection
