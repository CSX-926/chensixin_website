import { useState } from 'react'
import { motion } from 'framer-motion'
import { Home, FolderOpen, User, Mail, Languages } from 'lucide-react'
import { useLang } from '@/i18n'

const navItems = [
  { id: 'home', icon: Home, href: '#home', labelKey: 'nav.home' },
  { id: 'about', icon: User, href: '#about', labelKey: 'nav.about' },
  { id: 'projects', icon: FolderOpen, href: '#projects', labelKey: 'nav.projects' },
  { id: 'contact', icon: Mail, href: '#contact', labelKey: 'nav.contact' },
] as const

const FloatingNav = () => {
  const { t, lang, toggle } = useLang()
  const [activeSection, setActiveSection] = useState('home')

  const handleNavClick = (item: (typeof navItems)[number]) => {
    setActiveSection(item.id)
    const element = document.querySelector(item.href)
    if (element) element.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <motion.nav
      className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <div className="bg-card/85 backdrop-blur-md rounded-full shadow-lg shadow-black/5 border border-border px-2 py-2">
        <div className="flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item)}
              aria-label={t(item.labelKey)}
              title={t(item.labelKey)}
              className={`relative p-3 rounded-full transition-all duration-200 ${
                activeSection === item.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-primary hover:bg-secondary'
              }`}
            >
              <item.icon className="w-5 h-5" />
            </button>
          ))}

          <span className="mx-1 h-6 w-px bg-border" aria-hidden />

          <button
            onClick={toggle}
            aria-label={t('common.language')}
            title={t('common.language')}
            className="relative flex items-center gap-1.5 px-3.5 py-3 rounded-full text-muted-foreground hover:text-primary hover:bg-secondary transition-all duration-200"
          >
            <Languages className="w-4 h-4" />
            <span className="font-mono text-sm font-medium">{lang === 'en' ? '中' : 'EN'}</span>
          </button>
        </div>
      </div>
    </motion.nav>
  )
}

export default FloatingNav
