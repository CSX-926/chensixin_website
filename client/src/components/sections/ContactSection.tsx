import { motion } from 'framer-motion'
import { Mail, Send, CheckCircle, Copy, Github } from 'lucide-react'
import { useState } from 'react'
import { trpc } from '@/lib/trpc'
import { toast } from 'sonner'
import { useLang } from '@/i18n'
import { profile } from '@/data/profile'

const ContactSection = () => {
  const { t } = useLang()
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const submitMutation = trpc.contact.submit.useMutation({
    onSuccess: () => {
      setIsSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
      toast.success(t('contact.sent'))
      setTimeout(() => setIsSubmitted(false), 3000)
    },
    onError: (error) => {
      toast.error(`${t('contact.errorSend')}: ${error.message}`)
    },
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast.error(t('contact.errorRequired'))
      return
    }
    submitMutation.mutate(formData)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      toast.success(t('contact.copied'))
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  }
  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } },
  }

  const inputClass =
    'w-full px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all'

  return (
    <section id="contact" className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-secondary/40">
      <div className="max-w-2xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-12"
        >
          <motion.div variants={itemVariants} className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary mb-5">
              {t('contact.eyebrow')}
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-foreground mb-6 leading-[1.05] tracking-tight">
              {t('contact.title')}
            </h2>
            <p className="text-lg text-muted-foreground">{t('contact.subtitle')}</p>
          </motion.div>

          <motion.div variants={itemVariants} className="max-w-2xl mx-auto">
            <div className="bg-card text-card-foreground rounded-2xl border border-border p-8 sm:p-12 shadow-lg">
              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{t('contact.sent')}</h3>
                  <p className="text-muted-foreground">{t('contact.sentNote')}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                      {t('contact.name')}
                    </label>
                    <input id="name" name="name" type="text" value={formData.name} onChange={handleChange} placeholder={t('contact.namePlaceholder')} className={inputClass} required />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                      {t('contact.email')}
                    </label>
                    <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder={t('contact.emailPlaceholder')} className={inputClass} required />
                  </div>
                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-foreground mb-2">
                      {t('contact.subject')}
                    </label>
                    <input id="subject" name="subject" type="text" value={formData.subject} onChange={handleChange} placeholder={t('contact.subjectPlaceholder')} className={inputClass} required />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                      {t('contact.message')}
                    </label>
                    <textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder={t('contact.messagePlaceholder')} rows={6} className={`${inputClass} resize-none`} required />
                  </div>
                  <button
                    type="submit"
                    disabled={submitMutation.isPending}
                    className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-lg hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-5 h-5" />
                    {submitMutation.isPending ? t('contact.sending') : t('contact.send')}
                  </button>
                </form>
              )}
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <button
              onClick={copyEmail}
              className="group bg-card text-card-foreground rounded-xl border border-border p-6 text-center hover:shadow-lg transition-all"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{t('contact.email')}</h3>
              <span className="text-primary inline-flex items-center gap-1.5 group-hover:underline">
                {profile.email}
                <Copy className="w-3.5 h-3.5 opacity-60" />
              </span>
            </button>

            {profile.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-card text-card-foreground rounded-xl border border-border p-6 text-center hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Github className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{social.label}</h3>
                <span className="text-primary hover:underline">{social.handle}</span>
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default ContactSection
