import { motion } from 'framer-motion'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowUp } from '@fortawesome/free-solid-svg-icons'
import { faGithub } from '@fortawesome/free-brands-svg-icons'
import { useLang } from '@/i18n'
import { profile } from '@/data/profile'

const navLinks = [
  { labelKey: 'nav.home', href: '#home' },
  { labelKey: 'nav.about', href: '#about' },
  { labelKey: 'nav.projects', href: '#projects' },
  { labelKey: 'nav.contact', href: '#contact' },
] as const

const Footer = () => {
  const { t, tl } = useLang()

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-card border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
          <div className="col-span-2 md:col-span-1">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-2">{tl(profile.name)}</h3>
            <p className="text-sm text-muted-foreground">{tl(profile.location)}</p>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs leading-relaxed">
              {tl(profile.tagline)}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-4">
              {t('nav.home')}
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.labelKey}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-sm text-foreground hover:text-primary transition-colors"
                  >
                    {t(link.labelKey)}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground mb-4">
              {t('nav.contact')}
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href={`mailto:${profile.email}`} className="text-sm text-foreground hover:text-primary transition-colors break-all">
                  {profile.email}
                </a>
              </li>
              {profile.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-foreground hover:text-primary transition-colors inline-flex items-center gap-2"
                  >
                    <FontAwesomeIcon icon={faGithub} className="w-4 h-4" />
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground font-mono">
            © {new Date().getFullYear()} {tl(profile.name)} · {profile.aka.join(' / ')}
          </p>
          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
          >
            {t('footer.backToTop')}
            <FontAwesomeIcon icon={faArrowUp} className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
