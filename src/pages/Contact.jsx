import { Phone, Mail, MapPin, Clock, MessageCircle, Linkedin, Facebook, Instagram } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import ContactForm from '../components/forms/ContactForm'
import ScrollReveal from '../components/common/ScrollReveal'
import useSEO from '../hooks/useSEO'
import { siteConfig, buildWhatsAppLink } from '../config/siteConfig'

export default function Contact() {
  const { t } = useLang()
  const c = siteConfig.company

  useSEO({
    title: 'Contact Us | NETCOM IT Solutions Sri Lanka',
    description: 'Get in touch with NETCOM IT Solutions. Call us, message us on WhatsApp, or visit our office in Malabe for professional IT support.',
    path: '/contact'
  })

  return (
    <div className="w-full overflow-hidden">
      
      <style>{`
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-up { animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
        .delay-200 { animation-delay: 200ms; }
      `}</style>

      {/* HERO */}
      <div className="relative bg-navy text-white py-24 lg:py-32 overflow-hidden min-h-[300px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img src="/images/hero-bg.jpg" alt="Contact Us" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-transparent"></div>
        </div>
        
        <div className="container-px relative z-10 w-full">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="animate-fade-up">
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-orange">Contact</p>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl max-w-3xl">
                {t('contact.heroTitle') || 'Contact Us'}
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-white/70">
                {t('contact.heroSub') || "We'd love to hear about your project."}
              </p>
            </div>

            {/* 4 Social Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:ml-auto lg:max-w-md animate-fade-up delay-200">
              <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-all duration-300 hover:bg-[#25D366] hover:-translate-y-1 hover:border-[#25D366] hover:shadow-lg hover:shadow-[#25D366]/20">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#25D366]/20 text-[#25D366] transition-colors group-hover:bg-white group-hover:text-[#25D366]"><MessageCircle className="h-6 w-6" /></span>
                <div><h3 className="text-sm font-bold text-white">WhatsApp</h3><p className="text-xs text-white/60 group-hover:text-white/90 mt-0.5">Chat with our team</p></div>
              </a>
              <a href={c.social.facebook} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-all duration-300 hover:bg-[#1877F2] hover:-translate-y-1 hover:border-[#1877F2] hover:shadow-lg hover:shadow-[#1877F2]/20">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#1877F2]/20 text-[#1877F2] transition-colors group-hover:bg-white group-hover:text-[#1877F2]"><Facebook className="h-6 w-6" /></span>
                <div><h3 className="text-sm font-bold text-white">Facebook</h3><p className="text-xs text-white/60 group-hover:text-white/90 mt-0.5">Follow our page</p></div>
              </a>
              <a href={c.social.instagram} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-all duration-300 hover:bg-[#E1306C] hover:-translate-y-1 hover:border-[#E1306C] hover:shadow-lg hover:shadow-[#E1306C]/20">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#E1306C]/20 text-[#E1306C] transition-colors group-hover:bg-white group-hover:text-[#E1306C]"><Instagram className="h-6 w-6" /></span>
                <div><h3 className="text-sm font-bold text-white">Instagram</h3><p className="text-xs text-white/60 group-hover:text-white/90 mt-0.5">See our latest work</p></div>
              </a>
              <a href={c.social.linkedin} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-all duration-300 hover:bg-[#0A66C2] hover:-translate-y-1 hover:border-[#0A66C2] hover:shadow-lg hover:shadow-[#0A66C2]/20">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#0A66C2]/20 text-[#0A66C2] transition-colors group-hover:bg-white group-hover:text-[#0A66C2]"><Linkedin className="h-6 w-6" /></span>
                <div><h3 className="text-sm font-bold text-white">LinkedIn</h3><p className="text-xs text-white/60 group-hover:text-white/90 mt-0.5">Connect with us</p></div>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 👇 PREMIUM CONTACT SECTION 👇 */}
      <div className="relative bg-navy py-20 lg:py-28 overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="container-px relative z-10">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            
            {/* LEFT SIDE: Info */}
            <div className="lg:col-span-5 pt-8">
              <h2 className="text-3xl font-bold text-white mb-4">{t('contact.infoTitle') || 'Get in Touch'}</h2>
              <p className="text-white/60 mb-10 text-lg">Reach out to us directly via phone, email, or WhatsApp. Our team is ready to assist you with any inquiries.</p>
              
              <div className="grid gap-4 sm:grid-cols-2">
                <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="group flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:bg-white/10 hover:border-blue/40">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue/20 text-blue group-hover:bg-blue group-hover:text-white transition-colors"><Phone className="h-5 w-5" /></div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/50">{t('contact.phone') || 'Phone'}</p>
                    <p className="text-base font-medium text-white mt-1">{c.phone}</p>
                  </div>
                </a>

                <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="group flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:bg-white/10 hover:border-[#25D366]/40">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#25D366]/20 text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white transition-colors"><MessageCircle className="h-5 w-5" /></div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/50">{t('contact.whatsapp') || 'WhatsApp'}</p>
                    <p className="text-base font-medium text-white mt-1">Chat with us</p>
                  </div>
                </a>

                <a href={`mailto:${c.email}`} className="group flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:bg-white/10 hover:border-orange/40">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange/20 text-orange group-hover:bg-orange group-hover:text-white transition-colors"><Mail className="h-5 w-5" /></div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/50">{t('contact.email') || 'Email'}</p>
                    <p className="text-base font-medium text-white mt-1">{c.email}</p>
                  </div>
                </a>

                <div className="group flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:bg-white/10">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-white"><MapPin className="h-5 w-5" /></div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-white/50">{t('contact.address') || 'Office'}</p>
                    <p className="text-sm font-medium text-white mt-1 leading-relaxed">{c.address}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-5">
                <Clock className="h-6 w-6 text-orange shrink-0" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-white/50">{t('contact.hours') || 'Business Hours'}</p>
                  <p className="text-sm font-medium text-white mt-1">{c.hours}</p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE: Form Card */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-white p-8 sm:p-10 shadow-2xl relative">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue via-orange to-blue rounded-t-3xl"></div>
                <h2 className="text-3xl font-bold text-navy mb-2">{t('contact.formTitle') || 'Send Us a Message'}</h2>
                <p className="text-sm text-muted mb-8">Fill out the form below and our team will get back to you within 24 hours.</p>
                
                {/* The form component handles its own styling */}
                <ContactForm />
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* GOOGLE MAP */}
      <div className="bg-light py-12">
        <ScrollReveal className="container-px">
          <h2 className="mb-6 text-xl font-bold text-navy text-center">{t('contact.mapTitle') || 'Find Us'}</h2>
          <div className="overflow-hidden rounded-2xl border border-navy/10 shadow-sm">
            <iframe title="Google Maps Location" src="https://maps.google.com/maps?q=Malabe,Sri%20Lanka&t=&z=13&ie=UTF8&iwloc=&output=embed" className="h-[400px] w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}