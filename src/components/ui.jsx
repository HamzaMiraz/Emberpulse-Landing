import { motion } from 'framer-motion'

export const img = (name) => `/images/${name}`

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M17 7 7 17M8 7h9v9" />
  </svg>
)

export const LockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="5" y="11" width="14" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
)

// variant: "primary" (orange glow) or "outline"
export function Button({ children, variant = 'primary', icon, arrow, href = '#', className = '' }) {
  return (
    <a href={href} className={`btn btn-${variant} ${className}`}>
      {icon === 'lock' && <LockIcon />}
      <span>{children}</span>
      {arrow && <ArrowIcon />}
    </a>
  )
}

export function Tag({ children }) {
  return <span className="tag">{children}</span>
}

export function Sparkles() {
  return <img className="sparkles" src={img('sparkle.svg')} alt="" aria-hidden="true" />
}

// fade + slide up when the element scrolls into view
export function Reveal({ children, delay = 0, y = 40, className = '', as = 'div' }) {
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Comp>
  )
}

// The common "sparkles + tag + heading + paragraph" block used in most sections
export function SectionHead({ tag, children, text, align = 'center' }) {
  return (
    <Reveal className={`section-head ${align}`}>
      <div className="section-head__tag">
        <Sparkles />
        <Tag>{tag}</Tag>
      </div>
      <h2 className="section-title">{children}</h2>
      {text && <p className="section-text">{text}</p>}
    </Reveal>
  )
}
