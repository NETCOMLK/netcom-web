import { useState } from 'react'
import { Loader2, CheckCircle2, AlertCircle } from 'lucide-react'
import { sendEmail } from '../../utils/sendEmail'
import { useLang } from '../../context/LanguageContext'

export default function PartnerForm() {
  const { t } = useLang()
  const [form, setForm] = useState({ company: '', contact: '', email: '', phone: '', category: '', message: '', honeypot: '' })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.company.trim()) e.company = 'Required'
    if (!form.contact.trim()) e.contact = 'Required'
    if (!form.email.trim()) e.email = t('contact.validation.emailRequired')
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t('contact.validation.emailInvalid')
    if (!form.phone.trim()) e.phone = t('contact.validation.phoneRequired')
    if (!form.category) e.category = 'Required'
    if (!form.message.trim()) e.message = t('contact.validation.messageRequired')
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
      from_name: form.contact, reply_to: form.email, phone: form.phone,
      company: form.company, category: form.category,
      subject: 'Partnership Inquiry', message: form.message
    })
    setStatus(res.ok ? 'success' : 'error')
    if (res.ok) setForm({ company: '', contact: '', email: '', phone: '', category: '', message: '', honeypot: '' })
  }

  const field = (k, label, type = 'text', as = 'input') => {
    const El = as === 'textarea' ? 'textarea' : 'input'
    const props = { id: k, className: 'input', value: form[k], onChange: set(k), 'aria-invalid': !!errors[k] }
    if (type) props.type = type
    if (as === 'textarea') props.rows = 4
    return (
      <div>
        <label className="label" htmlFor={k}>{label}</label>
        <El {...props} />
        {errors[k] && <p className="err">{errors[k]}</p>}
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <input type="text" tabIndex={-1} value={form.honeypot} onChange={set('honeypot')} className="hidden" aria-hidden="true" />
      {status === 'success' && <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800"><CheckCircle2 className="mr-1 inline h-4 w-4" />{t('contact.success')}</div>}
      {status === 'error' && <div className="rounded-lg border border-orange/30 bg-orange/5 p-3 text-sm text-orange-dark"><AlertCircle className="mr-1 inline h-4 w-4" />{t('contact.error')}</div>}
      <div className="grid gap-4 sm:grid-cols-2">
        {field('company', t('partners.form.company'))}
        {field('contact', t('partners.form.contact'))}
        {field('email', t('partners.form.email'), 'email')}
        {field('phone', t('partners.form.phone'), 'tel')}
      </div>
      {field('category', t('partners.form.category'))}
      {field('message', t('partners.form.message'), null, 'textarea')}
      <button type="submit" disabled={status === 'loading'} className="btn-primary disabled:opacity-70">
        {status === 'loading' ? <><Loader2 className="h-4 w-4 animate-spin" />{t('common.sending')}</> : t('partners.form.submit')}
      </button>
    </form>
  )
}