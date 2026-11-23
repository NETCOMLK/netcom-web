import { useLang } from '../context/LanguageContext'
import PartnerCard from '../components/cards/PartnerCard'
import PartnerForm from '../components/forms/PartnerForm'
import { partners, brands } from '../data/partners'

export default function Partners() {
  const { t } = useLang()
  
  return (
    <div className="w-full">
      {/* HERO */}
      <div className="relative bg-navy text-white py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/images/hero-bg.jpg" alt="Partners" className="h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/80 to-transparent"></div>
        </div>
        <div className="container-px relative z-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-orange">Partners & Brands</p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl max-w-3xl">
            {t('partners.heroTitle') || 'Technology Partners'}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-white/70">
            {t('partners.heroSub') || 'Working with trusted technology providers to deliver reliable solutions.'}
          </p>
        </div>
      </div>

      {/* OFFICIAL PARTNERS GRID */}
      <div className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-px">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-navy">Our Trusted Partners</h2>
            <p className="mt-4 text-muted max-w-2xl mx-auto">
              We are proud to be authorized partners with these global industry leaders.
            </p>
          </div>
          
          {/* Grid set to 4 columns to fit 8 partners perfectly */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {partners.map((p) => <PartnerCard key={p.id} partner={p} />)}
          </div>
        </div>
      </div>

      {/* BRANDS WE SUPPLY */}
      <div className="bg-light py-16 sm:py-20 lg:py-24 border-t border-navy/5">
        <div className="container-px">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-navy">{t('partners.brandsTitle') || 'Brands We Supply'}</h2>
            <p className="mt-4 text-muted max-w-2xl mx-auto">
              {t('partners.brandsText') || 'We supply and install high-quality IT hardware, networking equipment, and accessories from these trusted global brands.'}
            </p>
          </div>
          
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4">
            {brands.map((b) => (
              <div 
                key={b.id} 
                className="group flex h-28 items-center justify-center rounded-xl border border-navy/5 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue/30 hover:shadow-md cursor-pointer"
              >
                {b.image ? (
                  <img 
                    src={b.image} 
                    alt={b.name} 
                    className="max-h-12 w-auto max-w-full object-contain opacity-70 grayscale transition-all duration-300 group-hover:scale-110 group-hover:opacity-100 group-hover:grayscale-0" 
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.parentElement.innerHTML = `<span class="text-lg font-bold text-navy/50 group-hover:text-blue transition-colors">${b.name}</span>`;
                    }}
                  />
                ) : (
                  <span className="text-lg font-bold uppercase tracking-wider text-navy/50 group-hover:text-blue transition-colors">{b.name}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BECOME A PARTNER FORM */}
      <div className="bg-white py-16 sm:py-20 lg:py-24">
        <div className="container-px max-w-3xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-navy">{t('partners.becomeTitle') || 'Become a Partner'}</h2>
            <p className="mt-4 text-muted">{t('partners.becomeText') || "Interested in partnering with NETCOM? We're open to working with technology providers who share our commitment to quality."}</p>
          </div>
          <div className="card p-6 sm:p-8">
            <h3 className="mb-6 text-xl font-bold text-navy">{t('partners.formTitle') || 'Partnership Inquiry'}</h3>
            <PartnerForm />
          </div>
        </div>
      </div>
    </div>
  )
}