import { useState, useEffect, useRef } from 'react'
import { X, Send, Loader2, CheckCircle2, Phone, Mail, MessageCircle, Search, ChevronDown } from 'lucide-react'
import { buildWhatsAppLink, siteConfig } from '../../config/siteConfig'
import { sendEmail } from '../../utils/sendEmail'

// List of Sri Lankan Districts/Cities
const SRI_LANKAN_CITIES = [
  'Ampara', 'Anuradhapura', 'Badulla', 'Batticaloa', 'Colombo', 
  'Galle', 'Gampaha', 'Hambantota', 'Jaffna', 'Kalutara', 
  'Kandy', 'Kegalle', 'Kilinochchi', 'Kurunegala', 'Mannar', 
  'Matale', 'Matara', 'Monaragala', 'Mullaitivu', 'Nuwara Eliya', 
  'Polonnaruwa', 'Puttalam', 'Ratnapura', 'Trincomalee', 'Vavuniya'
]

export default function WhatsAppTicketModal({ isOpen, onClose, defaultService = 'General Inquiry' }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    company: '',
    email: '',
    service: defaultService,
    message: '',
    method: 'whatsapp'
  })
  
  const [status, setStatus] = useState('idle')
  
  // State for the location searchable dropdown
  const [locationSearch, setLocationSearch] = useState('')
  const [showLocationDropdown, setShowLocationDropdown] = useState(false)
  const locationRef = useRef(null)

  useEffect(() => {
    setFormData((prev) => ({ ...prev, service: defaultService }))
  }, [defaultService])

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (locationRef.current && !locationRef.current.contains(event.target)) {
        setShowLocationDropdown(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  if (!isOpen) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.location.trim()) {
      alert("Please enter a location")
      return
    }
    
    setStatus('loading')

    const emailPayload = {
      from_name: formData.name,
      reply_to: formData.email || 'no-email-provided@netcomlk.com',
      phone: formData.phone,
      subject: `Support Ticket (${formData.method.toUpperCase()}): ${formData.service}`,
      service: formData.service,
      message: `
NEW SUPPORT TICKET REQUEST
Method: ${formData.method}
Name: ${formData.name}
Phone: ${formData.phone}
Location: ${formData.location}
Company: ${formData.company || 'N/A'}
Email: ${formData.email || 'N/A'}
Service: ${formData.service}

Issue Details:
${formData.message}
      `
    }

    if (formData.method === 'whatsapp') {
      const waText = `*NEW SUPPORT TICKET*\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Location:* ${formData.location}\n*Service:* ${formData.service}\n${formData.company ? `*Company:* ${formData.company}\n` : ''}${formData.email ? `*Email:* ${formData.email}\n` : ''}*Issue Details:* ${formData.message}`
      window.open(buildWhatsAppLink(waText), '_blank')
    }

    const emailRes = await sendEmail(emailPayload)
    setStatus(emailRes.ok ? 'success' : 'error')
  }

  const handleClose = () => {
    setStatus('idle')
    setFormData({ name: '', phone: '', location: '', company: '', email: '', service: defaultService, message: '', method: 'whatsapp' })
    setLocationSearch('')
    onClose()
  }

  // Filter cities based on search input
  const filteredCities = SRI_LANKAN_CITIES.filter(city => 
    city.toLowerCase().includes(locationSearch.toLowerCase())
  )

  const selectLocation = (city) => {
    setFormData({ ...formData, location: city })
    setLocationSearch(city)
    setShowLocationDropdown(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="relative w-full max-w-lg rounded-2xl bg-white shadow-2xl overflow-hidden animate-fade-up my-auto">
        
        {/* Header */}
        <div className="bg-navy p-6 text-white relative">
          <button onClick={handleClose} className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors">
            <X className="h-5 w-5" />
          </button>
          <h3 className="text-xl font-bold">Request for Support</h3>
          <p className="text-sm text-white/70 mt-1">Send your details directly to our team.</p>
        </div>

        {status === 'success' ? (
          <div className="p-8 flex flex-col items-center justify-center text-center space-y-5">
            <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center mb-2">
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-navy">Request Received!</h3>
              <p className="text-muted text-sm mt-2 max-w-sm mx-auto">
                {formData.method === 'whatsapp' 
                  ? "Your ticket has been recorded. If WhatsApp did not open, you can contact us directly below." 
                  : "Your ticket has been sent successfully. Our team will contact you via email shortly."}
              </p>
            </div>
            {formData.method === 'whatsapp' && (
              <div className="w-full grid grid-cols-2 gap-3 mt-4">
                <a href={`tel:${siteConfig.company.phone.replace(/\s/g, '')}`} className="flex items-center justify-center gap-2 rounded-lg border border-navy/20 bg-light px-4 py-3 text-sm font-bold text-navy transition-colors hover:bg-navy hover:text-white">
                  <Phone className="h-4 w-4" /> Call Us
                </a>
                <a href={`mailto:${siteConfig.company.email}`} className="flex items-center justify-center gap-2 rounded-lg border border-navy/20 bg-light px-4 py-3 text-sm font-bold text-navy transition-colors hover:bg-navy hover:text-white">
                  <Mail className="h-4 w-4" /> Email Us
                </a>
              </div>
            )}
            <button onClick={handleClose} className="mt-4 text-sm font-semibold text-muted hover:text-navy underline">
              Close this window
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            
            {/* Name & Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="label">Your Name *</label>
                <input required className="input" placeholder="John Silva" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
              </div>
              <div>
                <label className="label">Mobile Number *</label>
                <input required type="tel" className="input" placeholder="077 123 4567" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
              </div>
            </div>

            {/* 👇 NEW SEARCHABLE LOCATION DROPDOWN 👇 */}
            <div className="relative" ref={locationRef}>
              <label className="label">Location *</label>
              <div className="relative">
                <input 
                  required
                  className="input pl-9" 
                  placeholder="Search city or type your area..."
                  value={locationSearch}
                  onChange={(e) => {
                    setLocationSearch(e.target.value)
                    setFormData({...formData, location: e.target.value})
                    setShowLocationDropdown(true)
                  }}
                  onFocus={() => setShowLocationDropdown(true)}
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted" />
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted pointer-events-none" />
              </div>
              
              {/* Dropdown Menu */}
              {showLocationDropdown && (
                <div className="absolute z-10 mt-1 max-h-48 w-full overflow-auto rounded-lg border border-navy/10 bg-white shadow-xl">
                  {filteredCities.length > 0 ? (
                    filteredCities.map((city) => (
                      <button
                        type="button"
                        key={city}
                        onClick={() => selectLocation(city)}
                        className="flex w-full items-center px-4 py-2.5 text-sm text-navy hover:bg-light transition-colors text-left"
                      >
                        {city}
                      </button>
                    ))
                  ) : (
                    <div className="px-4 py-3 text-sm text-muted">No cities found. You can type your own.</div>
                  )}
                </div>
              )}
            </div>
            {/* 👆 END OF LOCATION DROPDOWN 👆 */}

            {/* Company */}
            <div>
              <label className="label">Company (Optional)</label>
              <input className="input" placeholder="Your Company Name" value={formData.company} onChange={(e) => setFormData({...formData, company: e.target.value})} />
            </div>

            {/* Email */}
            <div>
              <label className="label">Email Address (Optional)</label>
              <input type="email" className="input" placeholder="john@example.com" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
            </div>

            {/* Service */}
            <div>
              <label className="label">Service Required *</label>
              <select className="input" value={formData.service} onChange={(e) => setFormData({...formData, service: e.target.value})}>
                <option value="General Inquiry">General Inquiry</option>
                <option value=" SMB IT Consultancy">SMB IT Consultancy</option>
                <option value="Network Solutions">Network Solutions</option>
                <option value="CCTV Solutions">CCTV Solutions</option>
                <option value="Fire & Security">Fire & Security</option>
                <option value="Hotel Technology">Hotel Technology</option>
                <option value="Attendance & Access">Attendance & Access</option>
                <option value="Video Door Phones">Video Door Phones</option>
                <option value="Sound Systems">Sound Systems</option>
                <option value="Smart Boards">Smart Boards</option>
                <option value="Network Troubleshooting">Network Troubleshooting</option>
              </select>
            </div>

            {/* Message */}
            <div>
              <label className="label">How can we help? *</label>
              <textarea required rows={3} className="input" placeholder="Briefly describe the issue..." value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})} />
            </div>

            {/* Method Selection */}
            <div className="pt-2">
              <label className="label mb-3">Preferred Contact Method *</label>
              <div className="grid grid-cols-2 gap-3">
                <label className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg border p-3 text-sm font-semibold transition-all ${formData.method === 'whatsapp' ? 'border-[#25D366] bg-[#25D366]/10 text-[#1EBE5D]' : 'border-navy/10 bg-white text-navy hover:bg-light'}`}>
                  <input type="radio" name="method" value="whatsapp" checked={formData.method === 'whatsapp'} onChange={(e) => setFormData({...formData, method: e.target.value})} className="sr-only" />
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </label>
                <label className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg border p-3 text-sm font-semibold transition-all ${formData.method === 'email' ? 'border-blue bg-blue/10 text-blue' : 'border-navy/10 bg-white text-navy hover:bg-light'}`}>
                  <input type="radio" name="method" value="email" checked={formData.method === 'email'} onChange={(e) => setFormData({...formData, method: e.target.value})} className="sr-only" />
                  <Mail className="h-4 w-4" /> Email
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={status === 'loading'}
              className={`btn-primary w-full border-none text-white shadow-lg disabled:opacity-70 mt-2 transition-colors ${formData.method === 'whatsapp' ? 'bg-[#25D366] hover:bg-[#1EBE5D] shadow-[#25D366]/30' : 'bg-blue hover:bg-blue-dark shadow-blue/30'}`}
            >
              {status === 'loading' ? (
                <><Loader2 className="h-5 w-5 animate-spin" /> Processing...</>
              ) : formData.method === 'whatsapp' ? (
                <><Send className="h-4 w-4" /> Submit & Open WhatsApp</>
              ) : (
                <><Mail className="h-4 w-4" /> Submit & Send Email</>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}