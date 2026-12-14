import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, Clock, ArrowRight, X } from 'lucide-react'
import { blogArticles } from '../data/blogArticles'
import { blogCategories } from '../data/blogCategories'
import useSEO from '../hooks/useSEO'
import ScrollReveal from '../components/common/ScrollReveal'

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState('')

  useSEO({
    title: 'Technology Knowledge Hub | NETCOM IT Solutions',
    description: 'Practical technology guides, industry insights and real-world IT solutions for businesses and individuals in Sri Lanka.',
    path: '/blog'
  })

  // Filter logic: Checks title, excerpt, and category
  const filteredArticles = blogArticles.filter(article => {
    const query = searchQuery.toLowerCase()
    return (
      article.title.toLowerCase().includes(query) ||
      article.excerpt.toLowerCase().includes(query) ||
      article.category.toLowerCase().includes(query)
    )
  })

  // Separate the featured article only when there is NO search query
  const featuredArticle = blogArticles.find(a => a.featured) || blogArticles[0]
  const displayArticles = searchQuery 
    ? filteredArticles 
    : blogArticles.filter(a => a.slug !== featuredArticle.slug)

  return (
    <div className="w-full bg-slate-50 overflow-hidden">
      
      <style>{`
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-up { animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards; opacity: 0; }
        .delay-200 { animation-delay: 200ms; }
      `}</style>

      {/* HERO */}
      <section className="relative bg-navy py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/hero-bg.jpg" alt="Blog Background" className="h-full w-full object-cover opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-transparent"></div>
        </div>
        
        <div className="container-px relative z-10 text-center">
          <div className="max-w-3xl mx-auto animate-fade-up">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-orange">NETCOM Knowledge Hub</p>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl mb-6">
              Technology Insights & Guides
            </h1>
            <p className="text-lg text-white/60 mb-10">
              Practical advice on CCTV, Networking, Access Control, and IT infrastructure, written by our engineering team.
            </p>

            {/* Search Bar */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
              <input 
                type="text"
                placeholder="Search articles (e.g., 'IP camera', 'cabling')..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-full border border-white/10 bg-white/5 py-4 pl-14 pr-12 text-white placeholder:text-white/40 focus:border-blue focus:outline-none focus:ring-2 focus:ring-blue/50 backdrop-blur-md transition-all"
              />
              {/* Clear Search Button */}
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* EXPLORE CATEGORIES (Hide when searching) */}
      {!searchQuery && (
        <div className="bg-white py-16 border-b border-navy/5">
          <div className="container-px">
            <ScrollReveal>
              <h2 className="text-2xl font-bold text-navy mb-8">Explore Categories</h2>
            </ScrollReveal>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
              {blogCategories.map((cat, i) => (
                <ScrollReveal key={cat.id} delay={i * 50}>
                  <button 
                    onClick={() => setSearchQuery(cat.title)}
                    className="w-full flex flex-col items-center justify-center p-4 rounded-2xl border border-navy/5 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-md hover:border-navy/20 group"
                  >
                    <div className={`h-12 w-12 rounded-xl flex items-center justify-center mb-3 ${cat.bg} ${cat.color} group-hover:scale-110 transition-transform`}>
                      <cat.icon className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-bold text-navy text-center leading-tight">{cat.title}</span>
                  </button>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* FEATURED ARTICLE (Hide when searching) */}
      {!searchQuery && featuredArticle && (
        <div className="bg-slate-50 py-20">
          <div className="container-px">
            <ScrollReveal>
              <h2 className="text-2xl font-bold text-navy mb-8">Featured Article</h2>
              <Link to={`/blog/${featuredArticle.slug}`} className="group grid lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-all duration-500 border border-navy/5">
                <div className="relative aspect-video lg:aspect-auto overflow-hidden">
                  <img src={featuredArticle.image} alt={featuredArticle.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" onError={(e) => { e.target.src = '/images/cctv.jpg'; }} />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-navy/80 backdrop-blur text-white text-xs font-bold uppercase tracking-wider">
                      {featuredArticle.category}
                    </span>
                  </div>
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center gap-4 text-xs font-semibold text-muted mb-4">
                    <span>{featuredArticle.date}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {featuredArticle.readingTime}</span>
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-navy mb-4 group-hover:text-blue transition-colors">
                    {featuredArticle.title}
                  </h3>
                  <p className="text-muted leading-relaxed mb-6">{featuredArticle.excerpt}</p>
                  <div className="flex items-center gap-2 text-sm font-bold text-blue">
                    Read Full Article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      )}

      {/* LATEST ARTICLES GRID / SEARCH RESULTS */}
      <div className={`bg-white py-20 border-t border-navy/5 ${searchQuery ? 'min-h-[50vh]' : ''}`}>
        <div className="container-px">
          <ScrollReveal>
            <h2 className="text-2xl font-bold text-navy mb-8">
              {searchQuery ? `Search Results for "${searchQuery}" (${filteredArticles.length})` : 'Latest Articles'}
            </h2>
          </ScrollReveal>
          
          {displayArticles.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-lg text-muted mb-4">No articles found matching "{searchQuery}".</p>
              <button onClick={() => setSearchQuery('')} className="text-blue font-bold hover:underline">
                Clear search and view all articles
              </button>
            </div>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {displayArticles.map((article, i) => (
                <ScrollReveal key={article.slug} delay={(i % 3) * 100} className="h-full">
                  <Link to={`/blog/${article.slug}`} className="group flex flex-col h-full bg-white rounded-2xl border border-navy/5 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue/20 transition-all duration-300">
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                      <img src={article.image} alt={article.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" onError={(e) => { e.target.src = '/images/cctv.jpg'; }} />
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur text-navy text-[10px] font-bold uppercase tracking-wider">
                          {article.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-4 text-xs font-semibold text-muted mb-3">
                        <span>{article.date}</span>
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {article.readingTime}</span>
                      </div>
                      <h3 className="text-lg font-bold text-navy mb-3 line-clamp-2 group-hover:text-blue transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-sm text-muted leading-relaxed line-clamp-3 mb-6 flex-1">
                        {article.excerpt}
                      </p>
                      <div className="mt-auto flex items-center gap-2 text-sm font-bold text-blue">
                        Read More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* CTA */}
      <div className="bg-navy py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(22,75,255,0.15),transparent_70%)]"></div>
        <ScrollReveal className="container-px max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-3xl font-bold text-white mb-4">Need Professional Advice?</h2>
          <p className="text-white/60 mb-8">Our engineering team is ready to help you design the perfect IT infrastructure for your business.</p>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl bg-orange px-8 py-4 text-lg font-bold text-white shadow-lg shadow-orange/20 transition-transform hover:scale-105">
            Contact NETCOM Today
          </Link>
        </ScrollReveal>
      </div>

    </div>
  )
}