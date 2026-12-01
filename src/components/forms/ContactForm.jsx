import { useState } from 'react'
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import { sendEmail } from '../../utils/sendEmail'
import { useLang } from '../../context/LanguageContext'

// 👇 UPDATED SERVICE KEYS TO MATCH THE NEW 10 SERVICES 👇
const SERVICE_KEYS = [
  'itConsultancy', 
  'networkSolutions', 
  'cctvSolutions', 
  'fireSecurity', 
  'hotelTechnology', 
  'attendanceAccess', 
  'videoDoorPhones', 
  'soundSystems', 
  'smartBoards', 
  'troubleshooting'
]

// Fallback names in case translation fails
const SERVICE_NAMES = {
  itConsultancy: 'SMB IT Consultancy',
  networkSolutions: 'Network Solutions',
  cctvSolutions: 'CCTV Solutions',
  fireSecurity: 'Fire & Security',
  hotelTechnology: 'Hotel Technology',
  attendanceAccess: 'Attendance & Access',
  videoDoorPhones: 'Video Door Phones',
  soundSystems: 'Sound Systems',
  smartBoards: 'Smart Board & Displays',
  troubleshooting: 'Network Troubleshooting'
}

export default function ContactForm() {
  const { t } = useLang()
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', subject: '', message: '', honeypot: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const validate = () => {
    const v = t('contact.validation') || {}
    const e = {}
    if (!form.name.trim()) e.name = v.nameRequired || 'Name required'
    if (!form.email.trim()) e.email = v.emailRequired || 'Email required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = v.emailInvalid || 'Invalid email'
    if (!form.phone.trim()) e.phone = v.phoneRequired || 'Phone required'
    if (!form.service) e.service = v.serviceRequired || 'Service required'
    if (!form.subject.trim()) e.subject = v.subjectRequired || 'Subject required'
    if (!form.message.trim()) e.message = v.messageRequired || 'Message required'
    return e
  }

  const onSubmit = async (ev) => {
    ev.preventDefault()
    if (form.honeypot) return
    const errs = validate()
    setErrors(errs)
    if (Object.keys(errs).length) return
    
    setStatus('loading')
    
    const res = await sendEmail({
      from_name: form.name, 
      reply_to: form.email, 
      phone: form.phone,
      service: SERVICE_NAMES[form.service] || form.service, // Use fallback name
      subject: form.subject, 
      message: form.message
    })
    
    setStatus(res.ok ? 'success' : 'error')
    if (res.ok) {
      setForm({ name: '', email: '', phone: '', service: '', subject: '', message: '', honeypot: '' })
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <input type="text" tabIndex={-1} autoComplete="off" value={form.honeypot} onChange={set('honeypot')} className="hidden" aria-hidden="true" />

      {status === 'success' && (
        <div role="status" className="flex items-start gap-2 rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> {t('contact.success') || 'Message sent successfully!'}
        </div>
      )}
      {status === 'error' && (
        <div role="alert" className="flex items-start gap-2 rounded-lg border border-orange/30 bg-orange/5 p-3 text-sm text-orange-dark">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" /> {t('contact.error') || 'Something went wrong.'}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="name">{t('contact.form.name') || 'Full Name'}</label>
          <input id="name" className="input" value={form.name} onChange={set('name')} aria-invalid={!!errors.name} />
          {errors.name && <p className="err">{errors.name}</p>}
        </div>
        <div>
          <label className="label" htmlFor="email">{t('contact.form.email') || 'Email'}</label>
          <input id="email" type="email" className="input" value={form.email} onChange={set('email')} aria-invalid={!!errors.email} />
          {errors.email && <p className="err">{errors.email}</p>}
        </div>
        <div>
          <label className="label" htmlFor="phone">{t('contact.form.phone') || 'Phone'}</label>
          <input id="phone" type="tel" className="input" value={form.phone} onChange={set('phone')} aria-invalid={!!errors.phone} />
          {errors.phone && <p className="err">{errors.phone}</p>}
        </div>
        <div>
          <label className="label" htmlFor="service">{t('contact.form.service') || 'Service'}</label>
          <select id="service" className="input" value={form.service} onChange={set('service')} aria-invalid={!!errors.service}>
            <option value="">{t('contact.form.select') || 'Select a service'}</option>
            {SERVICE_KEYS.map((k) => {
              // Check if translation exists, otherwise use fallback name
              const translated = t(`services.items.${k}.title`)
              const title = translated.includes('services.items') ? SERVICE_NAMES[k] : translated
              
              return (
                <option key={k} value={k}>{title}</option>
              )
            })}
          </select>
          {errors.service && <p className="err">{errors.service}</p>}
        </div>
      </div>

      <div>
        <label className="label" htmlFor="subject">{t('contact.form.subject') || 'Subject'}</label>
        <input id="subject" className="input" value={form.subject} onChange={set('subject')} aria-invalid={!!errors.subject} />
        {errors.subject && <p className="err">{errors.subject}</p>}
      </div>

      <div>
        <label className="label" htmlFor="message">{t('contact.form.message') || 'Message'}</label>
        <textarea id="message" rows={5} className="input" value={form.message} onChange={set('message')} aria-invalid={!!errors.message} />
        {errors.message && <p className="err">{errors.message}</p>}
      </div>

      <button type="submit" disabled={status === 'loading'} className="btn-primary w-full sm:w-auto disabled:opacity-70">
        {status === 'loading' ? (<><Loader2 className="h-4 w-4 animate-spin" />{t('common.sending') || 'Sending...'}</>) : t('contact.form.submit') || 'Send Message'}
      </button>
    </form>
  )
}