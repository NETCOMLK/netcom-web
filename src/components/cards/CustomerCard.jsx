import { Building2 } from 'lucide-react'
import { useLang } from '../../context/LanguageContext'

export default function CustomerCard({ customer }) {
  const { t } = useLang()
 
  return (
    <div className="card flex h-full flex-col p-6">
      <div className="mb-4 flex items-center gap-3">
        <span className="grid h-12 w-12 place-items-center rounded-lg bg-light text-muted">
          <Building2 className="h-6 w-6" />
        </span>
        <div>
          <h3 className="text-base font-bold text-navy">{customer.name}</h3>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue">
            {t(`customers.categories.${customer.category}`)}
          </p>
        </div>
      </div>
      <p className="flex-1 text-sm leading-relaxed text-muted">{customer.description}</p>
     
      {customer.services && customer.services.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {customer.services.map((s) => (
            <span key={s} className="rounded-full bg-blue/10 px-2.5 py-1 text-[11px] font-medium text-blue">
              {t(`services.items.${s}.title`)}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}