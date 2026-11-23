import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react'
import { useLang } from '../context/LanguageContext'
import ContactForm from '../components/forms/ContactForm'
import { siteConfig, buildWhatsAppLink } from '../config/siteConfig'

export default function Contact() {
  const { t } = useLang()
  const c = siteConfig.company

  return (
    <div className="w-full">
      {/* HERO WITH BACKGROUND IMAGE */}
      <div className="relative bg-navy text-white py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/hero-bg.jpg" alt="Contact Us" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent"></div>
        </div>
        <div className="container-px relative z-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-orange">Contact</p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl max-w-3xl">
            {t('contact.heroTitle') || 'Contact Us'}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/70">
            {t('contact.heroSub') || "We'd love to hear about your project."}
          </p>
        </div>
      </div>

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
                    <MessageCircle className="h-5 w-5" />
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