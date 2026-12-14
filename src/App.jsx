import BlogArticle from './pages/BlogArticle'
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
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'
import Blog from './pages/Blog'
import AreaPage from './pages/AreaPage' 

const PAGE_TITLES = {
  '/': 'Smart Technology. Secure Connections.',
  '/about': 'About Us',
  '/services': 'Our Services',
  '/projects': 'Our Projects',
  '/partners': 'Technology Partners',
  '/customers': 'Our Customers',
  '/contact': 'Contact Us',
  '/legal': 'Privacy & Terms'
}

export default function App() {
  const { pathname } = useLocation()
  const { t } = useLang()

  // 👇 Dynamic Page Title Logic 👇
  useEffect(() => {
    let title = `${siteConfig.company.name} | CCTV & Networking Sri Lanka`
    
    if (pathname.startsWith('/services/')) {
      // If it's a service detail page, use a generic title or fetch the service name
      title = `Service Details | ${siteConfig.company.name}`
    } else if (PAGE_TITLES[pathname]) {
      title = `${PAGE_TITLES[pathname]} | ${siteConfig.company.name}`
    }

    document.title = title
  }, [pathname])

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
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogArticle />} />
          <Route path="/areas/:city" element={<AreaPage />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}