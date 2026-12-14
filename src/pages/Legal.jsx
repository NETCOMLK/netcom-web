import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShieldCheck, FileText, ArrowLeft } from 'lucide-react'
import useSEO from '../hooks/useSEO'

export default function Legal() {
  const [activeTab, setActiveTab] = useState('privacy')

  return (
    <div className="w-full bg-light min-h-screen">
      
      {/* HERO */}
      <div className="relative bg-navy text-white py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/hero-bg.jpg" alt="Legal" className="h-full w-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-transparent"></div>
        </div>
        <div className="container-px relative z-10">
          <Link to="/" className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-white/60 hover:text-white transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-orange">Legal</p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl max-w-3xl">
            Policies & Terms
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-white/70">
            Please read our Privacy Policy and Terms of Service carefully before using our website or services.
          </p>
        </div>
      </div>

      {/* CONTENT */}
      <div className="container-px py-16 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-12">
          
          {/* SIDEBAR NAVIGATION */}
          <div className="lg:col-span-4">
            <div className="sticky top-28 rounded-2xl border border-navy/10 bg-white p-4 shadow-sm">
              <button
                onClick={() => setActiveTab('privacy')}
                className={`flex w-full items-center gap-3 rounded-xl p-4 text-left transition-colors ${activeTab === 'privacy' ? 'bg-blue text-white shadow-md' : 'text-navy hover:bg-light'}`}
              >
                <ShieldCheck className="h-5 w-5" />
                <span className="font-bold">Privacy Policy</span>
              </button>
              
              <button
                onClick={() => setActiveTab('terms')}
                className={`mt-2 flex w-full items-center gap-3 rounded-xl p-4 text-left transition-colors ${activeTab === 'terms' ? 'bg-blue text-white shadow-md' : 'text-navy hover:bg-light'}`}
              >
                <FileText className="h-5 w-5" />
                <span className="font-bold">Terms of Service</span>
              </button>
            </div>
          </div>

          {/* TEXT CONTENT */}
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-navy/10 bg-white p-8 sm:p-12 shadow-sm min-h-[600px]">
              
              {/* PRIVACY POLICY */}
              {activeTab === 'privacy' && (
                <div className="animate-fade-up">
                  <h2 className="text-3xl font-bold text-navy mb-6">Privacy Policy</h2>
                  <p className="text-sm text-muted mb-8">Last updated: {new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</p>
                  
                  <div className="space-y-6 text-navy/80 text-sm leading-relaxed">
                    <p>At NETCOM IT SOLUTIONS, we take your privacy seriously. This policy explains how we collect, use, and protect your personal information when you visit our website or use our services.</p>
                    
                    <h3 className="text-lg font-bold text-navy mt-8 mb-3">1. Information We Collect</h3>
                    <p>We may collect personal information such as your name, phone number, email address, and location when you fill out our contact forms, request a service ticket, or interact with our WhatsApp support.</p>
                    
                    <h3 className="text-lg font-bold text-navy mt-8 mb-3">2. How We Use Your Information</h3>
                    <p>Your information is used strictly to respond to your inquiries, provide technical support, process service requests, and improve our website and services. We do not sell your data to third parties.</p>
                    
                    <h3 className="text-lg font-bold text-navy mt-8 mb-3">3. Data Security</h3>
                    <p>We implement appropriate security measures to protect your personal information from unauthorized access, alteration, or disclosure.</p>
                    
                    <h3 className="text-lg font-bold text-navy mt-8 mb-3">4. Contact Us</h3>
                    <p>If you have any questions about this Privacy Policy, please contact us at info@netcomlk.com.</p>
                  </div>
                </div>
              )}

              {/* TERMS OF SERVICE */}
              {activeTab === 'terms' && (
                <div className="animate-fade-up">
                  <h2 className="text-3xl font-bold text-navy mb-6">Terms of Service</h2>
                  <p className="text-sm text-muted mb-8">Last updated: {new Date().toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</p>
                  
                  <div className="space-y-6 text-navy/80 text-sm leading-relaxed">
                    <p>Welcome to the NETCOM IT SOLUTIONS website. By accessing or using our website and services, you agree to comply with and be bound by the following terms and conditions.</p>
                    
                    <h3 className="text-lg font-bold text-navy mt-8 mb-3">1. Services</h3>
                    <p>NETCOM provides IT infrastructure, CCTV, networking, and other technology solutions. While we strive for accuracy, the information on this website is for general informational purposes and does not constitute a binding contract until a formal agreement is signed.</p>
                    
                    <h3 className="text-lg font-bold text-navy mt-8 mb-3">2. Intellectual Property</h3>
                    <p>All content on this website, including text, logos, graphics, and images, is the property of NETCOM IT SOLUTIONS and is protected by copyright laws. You may not reproduce or use our content without explicit permission.</p>
                    
                    <h3 className="text-lg font-bold text-navy mt-8 mb-3">3. User Conduct</h3>
                    <p>You agree not to use this website for any unlawful purpose or to submit false information through our contact forms or service tickets.</p>
                    
                    <h3 className="text-lg font-bold text-navy mt-8 mb-3">4. Limitation of Liability</h3>
                    <p>NETCOM shall not be liable for any indirect, incidental, or consequential damages arising from the use of our website or reliance on its content.</p>

                    <h3 className="text-lg font-bold text-navy mt-8 mb-3">5. Governing Law</h3>
                    <p>These terms are governed by the laws of Sri Lanka. Any disputes shall be subject to the exclusive jurisdiction of the courts of Sri Lanka.</p>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  )
}