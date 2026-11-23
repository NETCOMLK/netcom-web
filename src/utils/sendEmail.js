import emailjs from '@emailjs/browser'
import { siteConfig } from '../config/siteConfig'

export async function sendEmail(payload) {
  const { serviceId, templateId, publicKey } = siteConfig.emailjs
  if (!serviceId || !templateId || !publicKey) {
    // Email not configured yet
    await new Promise((r) => setTimeout(r, 900))
    if (import.meta.env.DEV) console.info('[EmailJS demo]', payload)
    return { ok: true, demo: true }
  }
  try {
    await emailjs.send(serviceId, templateId, payload, { publicKey })
    return { ok: true }
  } catch (err) {
    console.error('EmailJS error:', err)
    return { ok: false, error: err?.text || 'Send failed' }
  }
}