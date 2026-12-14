import { useState, useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { Clock, Calendar, ChevronRight, MessageCircle, ArrowLeft, Share2 } from 'lucide-react'
import { blogArticles } from '../data/blogArticles'
import { blogCategories } from '../data/blogCategories'
import useSEO from '../hooks/useSEO'
import { buildWhatsAppLink } from '../config/siteConfig'

export default function BlogArticle() {
  const { slug } = useParams()
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isCopied, setIsCopied] = useState(false)
  
  const article = blogArticles.find(a => a.slug === slug)
  const categoryInfo = article ? blogCategories.find(c => c.id === article.category) : null

  useEffect(() => {
    const updateScroll = () => {
      const currentScroll = window.scrollY
      const totalHeight = document.body.scrollHeight - window.innerHeight
      const progress = (currentScroll / totalHeight) * 100
      setScrollProgress(progress)
    }
    window.addEventListener('scroll', updateScroll)
    return () => window.removeEventListener('scroll', updateScroll)
  }, [])

  useSEO({
    title: article ? `${article.title} | NETCOM Knowledge Hub` : 'Article Not Found',
    description: article ? article.excerpt : 'Read our latest technology insights.',
    path: `/blog/${slug}`
  })

  if (!article) {
    return <Navigate to="/blog" replace />
  }

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }

  return (
    <div className="w-full bg-white relative">
      
      {/* READING PROGRESS BAR */}
      <div className="fixed top-0 left-0 w-full h-1 bg-navy/10 z-50">
        <div 
          className="h-full bg-gradient-to-r from-blue to-orange transition-all duration-150 ease-out"
          style={{ width: `${scrollProgress}%` }}
        ></div>
      </div>

      {/* 👇 CUSTOM EDITORIAL TYPOGRAPHY 👇 */}
      <style>{`
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-up { animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
        .delay-200 { animation-delay: 200ms; }

        /* Custom Article Typography */
        .article-content {
          font-family: 'Inter', system-ui, sans-serif;
        }
        .article-content h2 {
          font-size: 1.75rem;
          font-weight: 800;
          color: #101B32; /* Navy */
          margin-top: 3rem;
          margin-bottom: 1.25rem;
          padding-bottom: 0.5rem;
          border-bottom: 2px solid rgba(16, 27, 50, 0.1);
          letter-spacing: -0.025em;
        }
        .article-content h3 {
          font-size: 1.35rem;
          font-weight: 700;
          color: #164BFF; /* Blue */
          margin-top: 2.5rem;
          margin-bottom: 1rem;
        }
        .article-content p {
          font-size: 1.1rem;
          line-height: 1.85;
          color: #475569; /* Slate 600 */
          margin-bottom: 1.5rem;
        }
        .article-content ul {
          list-style-type: disc;
          padding-left: 1.5rem;
          margin-bottom: 1.5rem;
        }
        .article-content li {
          font-size: 1.1rem;
          line-height: 1.8;
          color: #475569;
          margin-bottom: 0.75rem;
        }
        .article-content strong {
          color: #101B32;
          font-weight: 700;
        }
        .article-content a {
          color: #164BFF;
          text-decoration: underline;
          text-underline-offset: 2px;
        }
        .article-content a:hover {
          color: #FF4B25;
        }
      `}</style>

      {/* HERO */}
      <div className="relative bg-navy pt-16 pb-32 lg:pt-24 lg:pb-40 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={article.image} 
            alt={article.title} 
            className="h-full w-full object-cover opacity-20" 
            onError={(e) => { e.target.src = '/images/cctv.jpg'; }} 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-transparent"></div>
        </div>
        
        <div className="container-px relative z-10 max-w-4xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-white/50 mb-8 animate-fade-up">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="h-4 w-4" />
            <Link to="/blog" className="hover:text-white transition-colors">Knowledge Hub</Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white/90 truncate max-w-[200px]">{article.title}</span>
          </div>

          <div className="animate-fade-up delay-200">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              {categoryInfo && (
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${categoryInfo.bg} ${categoryInfo.color}`}>
                  {categoryInfo.title}
                </span>
              )}
              <div className="flex items-center gap-4 text-xs font-semibold text-white/60">
                <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> {article.date}</span>
                <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {article.readingTime}</span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6">
              {article.title}
            </h1>
            <p className="text-lg text-white/70 leading-relaxed">
              {article.excerpt}
            </p>
          </div>
        </div>
      </div>

      {/* CONTENT AREA */}
      <div className="container-px relative z-20 -mt-16 lg:-mt-24 pb-24">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: MAIN ARTICLE CONTENT */}
          <div className="lg:col-span-8 bg-white rounded-3xl shadow-xl border border-navy/5 p-6 sm:p-10 lg:p-14">
            
            {/* Featured Image */}
            <div className="rounded-2xl overflow-hidden mb-12 aspect-[16/9] bg-light shadow-md">
              <img 
                src={article.image} 
                alt={article.title} 
                className="w-full h-full object-cover" 
                onError={(e) => { e.target.src = '/images/cctv.jpg'; }} 
              />
            </div>

            {/* Sri Lanka Context Box */}
            {article.localContext && (
              <div className="mb-12 rounded-2xl bg-blue/5 border-l-4 border-blue p-6 sm:p-8">
                <h4 className="flex items-center gap-2 text-sm font-bold text-blue uppercase tracking-wider mb-3">
                  <span className="h-2 w-2 rounded-full bg-blue animate-pulse"></span>
                  Sri Lanka Context
                </h4>
                <p className="text-slate-700 text-lg font-medium italic leading-relaxed">{article.localContext}</p>
              </div>
            )}

            {/* Render the HTML with our custom styles */}
            <div 
              className="article-content"
              dangerouslySetInnerHTML={{ __html: article.content }} 
            />

            {/* Share / Actions */}
            <div className="mt-16 pt-8 border-t border-navy/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <Link to="/blog" className="flex items-center gap-2 text-sm font-bold text-navy hover:text-blue transition-colors">
                <ArrowLeft className="h-4 w-4" /> Back to Articles
              </Link>
              <button 
                onClick={handleShare}
                className="flex items-center gap-2 rounded-full bg-light px-5 py-2.5 text-sm font-bold text-navy hover:bg-navy hover:text-white transition-colors"
              >
                <Share2 className="h-4 w-4" /> {isCopied ? 'Link Copied!' : 'Share Article'}
              </button>
            </div>
          </div>

          {/* RIGHT: STICKY SIDEBAR */}
          <div className="lg:col-span-4 sticky top-28">
            <div className="rounded-3xl bg-navy p-8 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange/20 blur-2xl rounded-full"></div>
              
              <h3 className="text-xl font-bold text-white mb-3">Need Professional Help?</h3>
              <p className="text-sm text-white/60 mb-6 leading-relaxed">
                Don't risk installing your IT infrastructure yourself. Our certified engineers are ready to help.
              </p>
              
              <a 
                href={buildWhatsAppLink(`Hello NETCOM, I just read your article on "${article.title}" and I would like some advice.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#25D366]/20 transition-transform hover:scale-105 mb-4"
              >
                <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
              </a>
              <Link 
                to="/contact"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-white hover:text-navy"
              >
                Request a Quote
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}