import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { useLang } from './context/LanguageContext'
import { siteConfig } from './config/siteConfig'
import Navbar from './components/navigation/Navbar'
import Footer from './components/navigation/Footer'
import WhatsAppFloat from './components/common/WhatsAppFloat'
import ScrollToTop from './components/common/ScrollToTop'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import ServiceDetail from './pages/ServiceDetail'
import Projects from './pages/Projects'
import Partners from './pages/Partners'
import Customers from './pages/Customers'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import Legal from './pages/Legal'

const PAGE_KEYS = {
  '/': 'home',
  '/about': 'about',
  '/services': 'services',
  '/projects': 'projects',
  '/partners': 'partners',
  '/customers': 'customers',
  '/contact': 'contact'
}

export default function App() {
  const { pathname } = useLocation()
  const { t, lang } = useLang()

  useEffect(() => {
    let title = `${siteConfig.company.name} — ${siteConfig.company.tagline}`

    if (pathname.startsWith('/services/') && pathname.split('/')[2]) {
      const slug = pathname.split('/')[2]
      title = `${t(`services.items.${slug}.title`)} | ${siteConfig.company.name}`
    } else {
      const key = PAGE_KEYS[pathname]
      if (key && pathname !== '/') {
        title = `${t(`nav.${key}`)} | ${siteConfig.company.name}`
      }
    }
    document.title = title
  }, [pathname, lang, t])

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}