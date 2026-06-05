import { motion } from 'framer-motion'
import { useLang } from '@/i18n'
import { siteConfig } from '@/config/site.config'
import { profile } from '@/data/profile'
import { experience } from '@/data/experience'

const education = experience.find((e) => e.id === 'education')

const AboutSection = () => {
  const { t, tl } = useLang()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
  }
  const itemVariants = {
    hidden: { y: 24, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
  }

  const downloadResume = () => {
    const link = document.createElement('a')
    link.href = siteConfig.resumeUrl
    link.download = siteConfig.resumeUrl.split('/').pop() || 'resume.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <section id="about" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid lg:grid-cols-12 gap-12 lg:gap-16"
        >
          {/* Left — narrative */}
          <div className="lg:col-span-7 space-y-8">
            <motion.p variants={itemVariants} className="font-mono text-xs uppercase tracking-[0.25em] text-primary">
              {t('about.eyebrow')}
            </motion.p>

            <motion.h2
              variants={itemVariants}
              className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground leading-[1.1] tracking-tight"
            >
              {tl(profile.about.heading)}
            </motion.h2>

            <motion.div variants={itemVariants} className="space-y-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
              <p>{tl(profile.about.intro)}</p>
              <p>{tl(profile.about.howIWork)}</p>
            </motion.div>

            {siteConfig.showResumeDownload && (
              <motion.div variants={itemVariants}>
                <button
                  onClick={downloadResume}
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-medium px-6 py-3 rounded-md hover:opacity-90 transition-opacity"
                >
                  {t('resume.download')}
                </button>
              </motion.div>
            )}
          </div>

          {/* Right — philosophy + meta */}
          <div className="lg:col-span-5 space-y-8">
            <motion.figure
              variants={itemVariants}
              className="border-l-2 border-primary pl-6 py-2"
            >
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-3">
                {t('about.philosophyLabel')}
              </p>
              <blockquote className="font-serif text-2xl sm:text-3xl text-foreground leading-snug">
                “{tl(profile.about.philosophy)}”
              </blockquote>
            </motion.figure>

            <motion.dl variants={itemVariants} className="divide-y divide-border border-t border-b border-border">
              <div className="flex items-baseline justify-between gap-4 py-4">
                <dt className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground shrink-0">
                  {t('about.basedIn')}
                </dt>
                <dd className="text-sm font-medium text-foreground text-right">{tl(profile.location)}</dd>
              </div>
              {education && (
                <div className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground shrink-0">
                    {t('about.studyingAt')}
                  </dt>
                  <dd className="text-sm font-medium text-foreground text-right">{tl(education.org)}</dd>
                </div>
              )}
              <div className="flex items-baseline justify-between gap-4 py-4">
                <dt className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground shrink-0">
                  Email
                </dt>
                <dd className="text-sm font-medium text-foreground text-right break-all">
                  <a href={`mailto:${profile.email}`} className="hover:text-primary transition-colors">
                    {profile.email}
                  </a>
                </dd>
              </div>
            </motion.dl>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection
