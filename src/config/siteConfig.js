export const siteConfig = {
  company: {
    name: 'NETCOM IT SOLUTIONS Pvt Ltd',
    tagline: 'Smart Technology. Secure Connections.',
    domain: 'https://www.netcomlk.com',
    
    phone: '035 491 9191',
    whatsapp: '94776807940', 
    email: 'info@netcomlk.com',
    address: '90/E/1/4 New Kandy Rd Mawanella',
    hours: 'Mon – Sun: 9:00 AM – 6:00 PM',

    social: {
      facebook: 'https://www.facebook.com/Netcomitsolutions.lk/',
      instagram: 'https://www.instagram.com/netcomlk/',
      linkedin: 'https://www.linkedin.com/in/netcom-it-solutions'
    }
  },
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || ''
  }
}

export const buildWhatsAppLink = (message) => {
  const num = siteConfig.company.whatsapp
  const text = encodeURIComponent(
    message || `Hello ${siteConfig.company.name}, I would like to inquire about your services.`
  )
  return `https://wa.me/${num}?text=${text}`
}