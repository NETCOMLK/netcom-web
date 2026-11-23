import { Link } from 'react-router-dom'

export default function Button({ to, href, variant = 'primary', size = 'md', className = '', children, ...props }) {
  const base = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    outline: 'btn-outline',
    orange: 'btn-orange'
  }[variant]
  const sz = size === 'lg' ? 'px-7 py-3.5 text-base' : ''
  const cls = `${base} ${sz} ${className}`
  if (to) return <Link to={to} className={cls} {...props}>{children}</Link>
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...props}>{children}</a>
  return <button className={cls} {...props}>{children}</button>
}