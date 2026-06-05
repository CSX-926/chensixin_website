import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useLang } from '@/i18n'
import { projects } from '@/data/projects'
import type { Project } from '@/data/types'

const itemVariants = {
  hidden: { y: 28, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="font-mono text-[11px] uppercase tracking-widest text-primary mb-2">{label}</p>
      <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{value}</p>
    </div>
  )
}

function ProjectBlock({ project, index }: { project: Project; index: number }) {
  const { t, tl } = useLang()

  return (
    <motion.article
      variants={itemVariants}
      className="bg-card border border-border rounded-2xl overflow-hidden"
    >
      {/* Header */}
      <div className="p-7 sm:p-10 lg:p-12 border-b border-border">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-sm text-primary tabular-nums">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground leading-tight">
                  {tl(project.title)}
                </h3>
                {project.placeholder && (
                  <span className="font-mono text-[10px] uppercase tracking-wider text-accent-foreground bg-accent px-2 py-1 rounded">
                    placeholder
                  </span>
                )}
              </div>
              <p className="mt-2 text-base sm:text-lg text-muted-foreground max-w-2xl">
                {tl(project.tagline)}
              </p>
            </div>
          </div>

          {project.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-foreground border-b border-border hover:border-primary hover:text-primary transition-colors pb-0.5"
            >
              {t('projects.viewOnGithub')}
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          )}
        </div>
      </div>

      {/* Body */}
      <div className="grid lg:grid-cols-3">
        <div className="lg:col-span-2 p-7 sm:p-10 lg:p-12 space-y-7 lg:border-r border-border">
          <Detail label={t('projects.problem')} value={tl(project.problem)} />
          <Detail label={t('projects.approach')} value={tl(project.approach)} />
          <Detail label={t('projects.role')} value={tl(project.role)} />
        </div>

        {/* Tech stack rail */}
        <div className="p-7 sm:p-10 lg:p-12 bg-secondary/40">
          <p className="font-mono text-[11px] uppercase tracking-widest text-primary mb-4">
            {t('projects.stack')}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag, i) => (
              <span
                key={i}
                className="font-mono text-xs text-secondary-foreground bg-card border border-border px-3 py-1.5 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.article>
  )
}

const ProjectsSection = () => {
  const { t } = useLang()

  return (
    <section id="projects" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
        >
          <motion.div variants={itemVariants} className="max-w-3xl mb-16">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-5">
              {t('projects.eyebrow')}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground leading-[1.05] tracking-tight">
              {t('projects.title')}
            </h2>
          </motion.div>

          <div className="space-y-8 lg:space-y-10">
            {projects.map((project, i) => (
              <ProjectBlock key={project.id} project={project} index={i} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ProjectsSection
