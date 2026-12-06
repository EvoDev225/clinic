import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import config from '../config.js'
import { useRdv } from '../rdv.jsx'
import { BadgeDemo, IconeTel, Logo, ease } from './ui.jsx'

export default function Nav() {
  const { allerAuRdv } = useRdv()
  const [ouvert, setOuvert] = useState(false)

  useEffect(() => {
    document.body.style.overflow = ouvert ? 'hidden' : ''
    const echap = (e) => e.key === 'Escape' && setOuvert(false)
    window.addEventListener('keydown', echap)
    return () => window.removeEventListener('keydown', echap)
  }, [ouvert])

  return (
    <>
      <motion.header
        className="cadre sticky top-0 z-40 bg-marine pt-[var(--cadre)] pb-[var(--cadre)]"
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.1, ease }}
      >
        <div className="flex h-[52px] items-stretch gap-[var(--cadre)] md:h-[56px]">
          {/* Logo */}
          <a href="#haut" className="flex items-center rounded-[14px] bg-blanc px-4 md:px-5" aria-label={`${config.marque.nom}, haut de page`}>
            <Logo nom={config.marque.court} />
          </a>

          {/* Liens (ordinateur) */}
          <nav className="hidden flex-1 items-center justify-center gap-1 rounded-[14px] bg-blanc px-3 lg:flex" aria-label="Navigation principale">
            {config.navigation.map((l) => (
              <a
                key={l.ancre}
                href={l.ancre}
                className="rounded-[10px] px-4 py-2 text-[14px] font-semibold transition-colors hover:bg-glace hover:text-vif xl:px-5"
              >
                {l.label}
              </a>
            ))}
            <BadgeDemo texte={config.demo} className="ml-3 bg-glace text-ardoise" />
          </nav>
          <div className="flex-1 lg:hidden" />

          {/* Appeler + RDV */}
          <a
            href={`tel:${config.contact.telephoneLien}`}
            className="hidden items-center gap-2 rounded-[14px] bg-blanc px-5 text-[14px] font-semibold transition-colors hover:bg-ciel md:flex"
          >
            <IconeTel size={17} />
            {config.contact.telephone}
          </a>
          <button
            type="button"
            onClick={() => allerAuRdv()}
            className="flex items-center gap-2 rounded-[14px] bg-bleu px-4 text-[14px] font-bold transition-colors hover:bg-blanc md:px-6"
          >
            {config.boutonNav}
          </button>

          {/* Menu (téléphone / tablette) */}
          <button
            type="button"
            onClick={() => setOuvert(true)}
            className="grid w-[52px] place-items-center rounded-[14px] bg-blanc lg:hidden"
            aria-label="Ouvrir le menu"
            aria-expanded={ouvert}
          >
            <span className="flex w-5 flex-col gap-[5px]">
              <span className="h-[2px] rounded bg-marine" />
              <span className="h-[2px] rounded bg-marine" />
              <span className="ml-auto h-[2px] w-3 rounded bg-marine" />
            </span>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {ouvert && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col bg-marine p-[var(--cadre)] text-blanc lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease }}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
          >
            <div className="flex h-[52px] items-stretch justify-between gap-[var(--cadre)]">
              <span className="flex items-center rounded-[14px] bg-blanc px-4 text-marine">
                <Logo nom={config.marque.court} />
              </span>
              <button
                type="button"
                onClick={() => setOuvert(false)}
                className="grid w-[52px] place-items-center rounded-[14px] bg-blanc text-marine"
                aria-label="Fermer le menu"
              >
                <svg width="18" height="18" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <nav className="mt-8 flex flex-col" aria-label="Navigation mobile">
              {config.navigation.map((l, i) => (
                <motion.a
                  key={l.ancre}
                  href={l.ancre}
                  onClick={() => setOuvert(false)}
                  className="t-titre border-b border-white/10 py-3 text-[46px]"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.25 + i * 0.06, ease }}
                >
                  {l.label}
                </motion.a>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-[var(--cadre)]">
              <BadgeDemo texte={config.demo} className="self-start bg-white/10 text-ciel" />
              <a href={`tel:${config.contact.telephoneLien}`} className="btn btn-blanc w-full">
                <IconeTel size={17} />
                {config.appeler} · {config.contact.telephone}
              </a>
              <button
                type="button"
                className="btn btn-bleu w-full"
                onClick={() => {
                  setOuvert(false)
                  allerAuRdv()
                }}
              >
                {config.hero.bouton}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
