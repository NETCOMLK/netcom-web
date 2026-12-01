import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import ContactForm from '../components/forms/ContactForm'
import { siteConfig, buildWhatsAppLink } from '../config/siteConfig'

// Custom SVG Icons for Socials
const WhatsAppIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
  </svg>
)

const FacebookIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
)

const InstagramIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
)

const LinkedinIcon = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

export default function Contact() {
  const { t } = useLang()
  const c = siteConfig.company

  return (
    <div className="w-full">
      {/* HERO WITH BACKGROUND IMAGE AND 4 SOCIAL CARDS */}
      <div className="relative bg-navy text-white py-24 lg:py-32 overflow-hidden min-h-[300px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img src="/images/hero-bg.jpg" alt="Contact Us" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-transparent"></div>
        </div>
        
        <div className="container-px relative z-10 w-full">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            
            {/* Left Side: Text */}
            <div>
              <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-orange">Contact</p>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl max-w-3xl">
                {t('contact.heroTitle') || 'Contact Us'}
              </h1>
              <p className="mt-6 max-w-2xl text-lg text-white/70">
                {t('contact.heroSub') || "We'd love to hear about your project."}
              </p>
            </div>

            {/* 👇 Right Side: 4 Social Cards (Same Layout as Services) 👇 */}
            <div className="grid gap-4 sm:grid-cols-2 lg:ml-auto lg:max-w-md">
              {/* WhatsApp */}
              <a 
                href={buildWhatsAppLink()} 
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-all duration-300 hover:bg-[#25D366] hover:-translate-y-1 hover:border-[#25D366] hover:shadow-lg hover:shadow-[#25D366]/20"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#25D366]/20 text-[#25D366] transition-colors group-hover:bg-white group-hover:text-[#25D366]">
                  <WhatsAppIcon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-white">WhatsApp</h3>
                  <p className="text-xs text-white/60 group-hover:text-white/90 mt-0.5">Chat with our team</p>
                </div>
              </a>

              {/* Facebook */}
              <a 
                href={c.social.facebook}
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-all duration-300 hover:bg-[#1877F2] hover:-translate-y-1 hover:border-[#1877F2] hover:shadow-lg hover:shadow-[#1877F2]/20"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#1877F2]/20 text-[#1877F2] transition-colors group-hover:bg-white group-hover:text-[#1877F2]">
                  <FacebookIcon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-white">Facebook</h3>
                  <p className="text-xs text-white/60 group-hover:text-white/90 mt-0.5">Follow our page</p>
                </div>
              </a>

              {/* Instagram */}
              <a 
                href={c.social.instagram}
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-all duration-300 hover:bg-[#E1306C] hover:-translate-y-1 hover:border-[#E1306C] hover:shadow-lg hover:shadow-[#E1306C]/20"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#E1306C]/20 text-[#E1306C] transition-colors group-hover:bg-white group-hover:text-[#E1306C]">
                  <InstagramIcon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-white">Instagram</h3>
                  <p className="text-xs text-white/60 group-hover:text-white/90 mt-0.5">See our latest work</p>
                </div>
              </a>

              {/* LinkedIn */}
              <a 
                href={c.social.linkedin}
                target="_blank" 
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-md transition-all duration-300 hover:bg-[#0A66C2] hover:-translate-y-1 hover:border-[#0A66C2] hover:shadow-lg hover:shadow-[#0A66C2]/20"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#0A66C2]/20 text-[#0A66C2] transition-colors group-hover:bg-white group-hover:text-[#0A66C2]">
                  <LinkedinIcon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-white">LinkedIn</h3>
                  <p className="text-xs text-white/60 group-hover:text-white/90 mt-0.5">Connect with us</p>
                </div>
              </a>
            </div>
            {/* 👆 End of Social Cards 👆 */}

          </div>
        </div>
      </div>

      {/* MAIN CONTACT SECTION */}
      <div className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-px">
          <div className="grid gap-12 lg:grid-cols-12">
            
            {/* CONTACT INFO */}
            <div className="lg:col-span-5">
              <h2 className="text-2xl font-bold text-navy">{t('contact.infoTitle') || 'Get in Touch'}</h2>
              <p className="mt-2 text-sm text-muted">Reach out to us directly via phone, email, or WhatsApp.</p>
              
              <ul className="mt-8 space-y-6">
                <li className="flex gap-4">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-blue/10 text-blue">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">{t('contact.phone') || 'Phone'}</p>
                    <p className="text-base font-medium text-navy">{c.phone}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#25D366]/10 text-[#25D366]">
                    <WhatsAppIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">{t('contact.whatsapp') || 'WhatsApp'}</p>
                    <a href={buildWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="text-base font-medium text-navy hover:text-blue">
                      Message us on WhatsApp
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-orange/10 text-orange">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">{t('contact.email') || 'Email'}</p>
                    <a href={`mailto:${c.email}`} className="text-base font-medium text-navy hover:text-blue">{c.email}</a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-navy/10 text-navy">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">{t('contact.address') || 'Office Address'}</p>
                    <p className="text-base font-medium text-navy">{c.address}</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-navy/10 text-navy">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">{t('contact.hours') || 'Business Hours'}</p>
                    <p className="text-base font-medium text-navy">{c.hours}</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* CONTACT FORM */}
            <div className="lg:col-span-7">
              <div className="rounded-xl border border-navy/10 bg-light/50 p-6 shadow-sm sm:p-8">
                <h2 className="mb-6 text-2xl font-bold text-navy">{t('contact.formTitle') || 'Send Us a Message'}</h2>
                <ContactForm />
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* GOOGLE MAP */}
      <div className="bg-light py-12">
        <div className="container-px">
          <h2 className="mb-6 text-xl font-bold text-navy text-center">{t('contact.mapTitle') || 'Find Us'}</h2>
          <div className="overflow-hidden rounded-2xl border border-navy/10 shadow-sm">
            <iframe
              title="Google Maps Location"
              src="https://maps.google.com/maps?q=Colombo,Sri%20Lanka&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="h-[400px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </div>
  )
}