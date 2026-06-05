import { motion } from 'framer-motion'
import { useLang } from '@/i18n'
import { skillGroups } from '@/data/skills'

const SkillsSection = () => {
  const { t, tl } = useLang()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  }
  const itemVariants = {
    hidden: { y: 24, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  }

  return (
    <section id="skills" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <motion.div variants={itemVariants} className="max-w-3xl mb-16">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-5">
              {t('skills.eyebrow')}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground leading-[1.05] tracking-tight">
              {t('skills.title')}
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {skillGroups.map((group, gi) => (
              <motion.div
                key={group.id}
                variants={itemVariants}
                className="bg-card border border-border rounded-xl p-7 lg:p-8"
              >
                <div className="flex items-baseline gap-3 mb-6 pb-5 border-b border-border">
                  <span className="font-mono text-xs text-primary tabular-nums">
                    {String(gi + 1).padStart(2, '0')}
                  </span>
                  <h3 className="font-serif text-2xl font-semibold text-foreground">{tl(group.title)}</h3>
                  {group.note && (
                    <span
                      className="ml-auto font-mono text-[10px] uppercase tracking-wider text-accent-foreground bg-accent px-2 py-1 rounded"
                      title={tl(group.note)}
                    >
                      {tl(group.note)}
                    </span>
                  )}
                </div>

                <ul className="space-y-5">
                  {group.skills.map((skill, i) => (
                    <li
                      key={i}
                      className={`group/item ${
                        skill.placeholder ? 'border-l-2 border-dashed border-primary/40 pl-4' : ''
                      }`}
                    >
                      <div className="flex items-baseline gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary translate-y-[-2px] shrink-0" aria-hidden />
                        <h4 className="font-medium text-foreground">{tl(skill.name)}</h4>
                      </div>
                      <p className="mt-1.5 ml-3.5 text-sm text-muted-foreground leading-relaxed">
                        {tl(skill.desc)}
                      </p>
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

export default SkillsSection
