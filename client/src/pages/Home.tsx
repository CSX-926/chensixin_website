import type { ComponentType } from 'react'
import FloatingNav from '@/components/layout/FloatingNav'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/sections/HeroSection'
import AboutSection from '@/components/sections/AboutSection'
import ThinkingSection from '@/components/sections/ThinkingSection'
import SkillsSection from '@/components/sections/SkillsSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import ExperienceSection from '@/components/sections/ExperienceSection'
import OffersSection from '@/components/sections/OffersSection'
import ContactSection from '@/components/sections/ContactSection'
import { siteConfig } from '@/config/site.config'
import type { SectionId } from '@/data/types'

const sectionComponents: Record<SectionId, ComponentType> = {
  hero: HeroSection,
  about: AboutSection,
  thinking: ThinkingSection,
  skills: SkillsSection,
  projects: ProjectsSection,
  experience: ExperienceSection,
  offers: OffersSection,
  contact: ContactSection,
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <main>
        {siteConfig.sectionsOrder.map((id) => {
          if (id === 'offers' && !siteConfig.showOffers) return null
          const Section = sectionComponents[id]
          return Section ? <Section key={id} /> : null
        })}
      </main>
      <Footer />
      <FloatingNav />
    </div>
  )
}
