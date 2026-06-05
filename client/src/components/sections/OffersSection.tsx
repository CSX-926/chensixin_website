import { motion } from 'framer-motion'
import { useLang } from '@/i18n'
import { offers } from '@/data/offers'

const OffersSection = () => {
  const { t, tl } = useLang()

  return (
    <section id="offers" className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <div className="max-w-3xl mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-5">
              {t('offers.eyebrow')}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground leading-[1.05] tracking-tight">
              {t('offers.title')}
            </h2>
            <p className="text-muted-foreground mt-4">{t('offers.subtitle')}</p>
          </div>

          <div className="flex flex-wrap gap-3">
            {offers.map((offer, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="flex items-center gap-3 bg-card border border-border rounded-lg px-4 py-3"
              >
                <span className="font-medium text-foreground text-sm">{tl(offer.company)}</span>
                <span
                  className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 rounded ${
                    offer.type === 'campus'
                      ? 'bg-accent text-accent-foreground'
                      : 'bg-secondary text-secondary-foreground'
                  }`}
                >
                  {offer.type === 'campus' ? t('offers.campus') : t('offers.intern')}
                </span>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">{tl(offer.date)}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default OffersSection
