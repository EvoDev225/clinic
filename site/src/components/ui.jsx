import { animate, motion, useInView, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export const ease = [0.22, 1, 0.36, 1]
const vue = { once: true, margin: '0px 0px -10% 0px' }

export function Reveal({ children, delay = 0, y = 28, className = '', as = 'div', ...rest }) {
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={vue}
      transition={{ duration: 0.8, delay, ease }}
      {...rest}
    >
      {children}
    </Comp>
  )
}

// Lignes de titre qui montent derrière un masque, une par une
export function Lignes({ lignes, className = '', as = 'h2', delai = 0, id }) {
  const Comp = motion[as]
  return (
    <Comp id={id} className={className} initial="cache" whileInView="vu" viewport={vue}>
      {lignes.filter(Boolean).map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.04em]">
          <motion.span
            className="block"
            variants={{ cache: { y: '108%' }, vu: { y: 0 } }}
            transition={{ duration: 0.85, delay: delai + i * 0.08, ease }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </Comp>
  )
}

// Image qui se découvre à l'entrée dans l'écran, avec un léger dézoom
export function ImageRideau({ src, alt, className = '', position = '50% 50%', delai = 0 }) {
  return (
    <motion.div
      className={`relative overflow-hidden bg-ciel ${className}`}
      initial={{ clipPath: 'inset(0 0 100% 0)' }}
      whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
      viewport={vue}
      transition={{ duration: 1.1, delay: delai, ease }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover"
        style={{ objectPosition: position }}
        initial={{ scale: 1.15 }}
        whileInView={{ scale: 1 }}
        viewport={vue}
        transition={{ duration: 1.6, delay: delai, ease }}
      />
    </motion.div>
  )
}

// Compteur qui monte jusqu'à sa valeur quand il entre dans l'écran
export function Compteur({ valeur, suffixe = '', className = '' }) {
  const ref = useRef(null)
  const vu = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduit = useReducedMotion()
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!vu) return
    if (reduit) return setN(valeur)
    const c = animate(0, valeur, { duration: 1.8, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [vu, valeur, reduit])
  return (
    <span ref={ref} className={className}>
      {n.toLocaleString('fr-FR')}
      {suffixe}
    </span>
  )
}

// Ligne d'électrocardiogramme (chemin réutilisé par le hero et les décors)
export const ECG =
  'M0 50 H300 L318 50 L330 38 L342 50 L360 50 L372 62 L388 6 L404 92 L418 50 L440 50 L456 40 L474 50 H1000'

export function FlecheDiag({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M4 12L12 4M5.5 4H12v6.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Fleche({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function IconeTel({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M5 4h3.5l1.7 4.3-2.2 1.4a11 11 0 0 0 6.3 6.3l1.4-2.2L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  )
}

// Bulle de discussion générique (aucun logo de marque)
export function IconeMessage({ size = 18, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 3.5c4.97 0 9 3.36 9 7.5s-4.03 7.5-9 7.5c-1.1 0-2.15-.16-3.12-.46L4 20l1.3-3.7C3.88 14.97 3 13.08 3 11c0-4.14 4.03-7.5 9-7.5z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M8.5 11h7M12 7.5v7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

export function IconePlus({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

export function Etoiles({ className = '' }) {
  return (
    <span className={`flex gap-[3px] ${className}`} aria-label="5 étoiles sur 5">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M10 1.5l2.6 5.6 6.1.7-4.5 4.2 1.2 6L10 15l-5.4 3 1.2-6L1.3 7.8l6.1-.7z" fill="currentColor" />
        </svg>
      ))}
    </span>
  )
}

// Logo : croix aux angles arrondis + nom, dessiné en SVG (aucun logo réel)
export function Logo({ nom, className = '' }) {
  return (
    <span className={`flex items-center gap-2 ${className}`}>
      <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="var(--c-marine)" />
        <path d="M13 7h6v6h6v6h-6v6h-6v-6H7v-6h6z" fill="var(--c-bleu)" />
      </svg>
      <span className="t-titre text-[22px] leading-none tracking-[0.01em]">{nom}</span>
    </span>
  )
}

// Badge « Site de démonstration »
export function BadgeDemo({ texte, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.06em] uppercase ${className}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {texte}
    </span>
  )
}
