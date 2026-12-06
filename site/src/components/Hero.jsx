import { motion } from 'framer-motion'
import config from '../config.js'
import { useRdv } from '../rdv.jsx'
import { ECG, FlecheDiag, IconeTel, ease } from './ui.jsx'

// MOMENT SIGNATURE (0 → 2,6 s)
// 1. Un tracé d'électrocardiogramme se dessine sur le fond marine, avec un battement.
// 2. Le panneau photo s'ouvre depuis ce tracé, comme une paupière qui s'écarte.
// 3. Le titre monte ligne par ligne, puis les 4 cartes de pôles arrivent en cascade.
export default function Hero() {
  const { allerAuRdv } = useRdv()
  const h = config.hero

  return (
    <section className="cadre" aria-label="Accueil">
      <div className="relative h-[min(74svh,620px)] min-h-[470px] md:h-[clamp(430px,56vh,580px)]">
        {/* 1. Le tracé ECG */}
        <motion.svg
          className="pointer-events-none absolute inset-x-0 top-1/2 z-10 h-[90px] w-full -translate-y-1/2 md:h-[140px]"
          viewBox="0 0 1000 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.45, delay: 1.35 }}
        >
          <motion.path
            d={ECG}
            fill="none"
            stroke="var(--c-bleu)"
            strokeWidth="3"
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            style={{ filter: 'drop-shadow(0 0 8px rgb(135 168 250 / 0.9))' }}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.05, delay: 0.15, ease: [0.65, 0, 0.35, 1] }}
          />
        </motion.svg>

        {/* 2. Le panneau photo qui s'ouvre */}
        <motion.div
          className="absolute inset-0 overflow-hidden rounded-[var(--rayon)] bg-ciel"
          initial={{ clipPath: 'inset(49.6% 0% 49.6% 0% round 28px)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
          transition={{ duration: 1.05, delay: 1.05, ease }}
        >
          <motion.picture
            className="absolute inset-0 block"
            initial={{ scale: 1.3 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, delay: 1.05, ease }}
          >
            <source media="(max-width: 767px)" srcSet={h.imageMobile} />
            <img
              src={h.image}
              alt={h.alt}
              className="h-full w-full object-cover"
              style={{ objectPosition: h.position }}
              fetchPriority="high"
            />
          </motion.picture>
          {/* voile marine pour la lisibilité du titre */}
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(11_26_54/0.88)_0%,rgb(11_26_54/0.35)_45%,rgb(11_26_54/0.05)_70%)] md:bg-[linear-gradient(100deg,rgb(11_26_54/0.85)_0%,rgb(11_26_54/0.45)_42%,rgb(11_26_54/0)_70%)]" />

          {/* Puce urgences */}
          <motion.a
            href={`tel:${config.contact.urgencesLien}`}
            className="absolute top-4 left-4 flex items-center gap-2.5 rounded-full bg-blanc/95 py-2 pr-4 pl-3 text-[13px] font-semibold backdrop-blur md:top-6 md:left-6"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.2, ease }}
          >
            <span className="pouls h-2.5 w-2.5 rounded-full bg-menthe" />
            {h.puce} · {config.contact.urgences}
          </motion.a>

          {/* 3. Le titre */}
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 p-5 md:flex-row md:items-end md:justify-between md:p-8 lg:p-10">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:gap-7">
              <h1 className="t-titre text-[clamp(68px,19vw,96px)] text-blanc md:text-[clamp(84px,9vw,138px)]">
                {h.titre.map((l, i) => (
                  <span key={l} className="block overflow-hidden pb-[0.03em]">
                    <motion.span
                      className="block"
                      initial={{ y: '108%' }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.9, delay: 1.5 + i * 0.1, ease }}
                    >
                      {l}
                    </motion.span>
                  </span>
                ))}
              </h1>
              <motion.p
                className="t-label max-w-[260px] text-[12.5px] leading-[1.35] text-blanc md:mb-3"
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 2.0, ease }}
              >
                {h.sousTitre.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </motion.p>
            </div>
            <motion.div
              className="flex gap-2.5"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 2.1, ease }}
            >
              <button type="button" onClick={() => allerAuRdv()} className="btn btn-blanc group flex-1 md:flex-none md:px-7 md:py-[18px] md:text-[15.5px]">
                {h.bouton}
                <FlecheDiag size={15} className="transition-transform duration-300 group-hover:rotate-45" />
              </button>
              <a
                href={`tel:${config.contact.telephoneLien}`}
                className="btn bg-white/15 px-4 text-blanc backdrop-blur hover:bg-white/25 md:hidden"
                aria-label={`${config.appeler} le ${config.contact.telephone}`}
              >
                <IconeTel size={18} />
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
