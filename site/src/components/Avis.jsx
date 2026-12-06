import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import config from '../config.js'
import { Etoiles, Lignes, Reveal, ease } from './ui.jsx'

export default function Avis() {
  const a = config.avis
  const [onglet, setOnglet] = useState(a.onglets[0].id)
  const avis = a.liste.filter((x) => x.onglet === onglet)

  return (
    <section id="avis" className="cadre pt-[var(--cadre)]" aria-labelledby="titre-avis">
      <div className="panneau bg-blanc p-[var(--cadre)]">
        <div className="flex flex-col gap-6 px-3 pt-4 pb-7 lg:flex-row lg:items-end lg:justify-between lg:px-6 lg:pt-8 lg:pb-10">
          <div>
            <Reveal as="p" className="t-label text-vif">
              {a.label}
            </Reveal>
            <Lignes id="titre-avis" lignes={a.titre} className="t-titre mt-4 text-[clamp(56px,16vw,84px)] md:text-[clamp(84px,8vw,124px)]" />
            <Reveal delay={0.15} className="mt-5 flex items-center gap-3">
              <span className="t-titre text-[44px]">{a.note}</span>
              <span>
                <Etoiles className="text-vif" />
                <span className="mt-1 block text-[13px] text-ardoise">{a.noteTexte}</span>
              </span>
            </Reveal>
          </div>
          {/* Onglets */}
          <Reveal delay={0.1} className="sans-barre -mx-3 overflow-x-auto px-3">
            <div className="flex gap-2" role="tablist" aria-label="Filtrer les avis">
              {a.onglets.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  role="tab"
                  aria-selected={onglet === o.id}
                  aria-pressed={onglet === o.id}
                  className="pastille flex-none px-5 py-3"
                  onClick={() => setOnglet(o.id)}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="grid gap-[var(--cadre)] lg:grid-cols-[1fr_1.25fr]">
          {/* 2 photos qui changent avec l'onglet */}
          <div className="grid grid-cols-2 gap-[var(--cadre)]">
            {a.images[onglet].map((src, i) => (
              <div key={i} className="relative aspect-[4/5] overflow-hidden rounded-[calc(var(--rayon)-6px)] bg-ciel lg:aspect-auto lg:min-h-[440px]">
                <AnimatePresence initial={false}>
                  <motion.img
                    key={src}
                    src={src}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                    initial={{ clipPath: 'inset(0 0 0 100%)' }}
                    animate={{ clipPath: 'inset(0 0 0 0%)' }}
                    exit={{ opacity: 0.999 }}
                    transition={{ duration: 0.8, delay: i * 0.08, ease }}
                  />
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* 3 avis */}
          <div className="flex flex-col gap-[var(--cadre)]" role="tabpanel">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={onglet}
                className="flex flex-col gap-[var(--cadre)]"
                initial="cache"
                animate="vu"
                exit="sortie"
              >
                {avis.map((x, i) => (
                  <motion.figure
                    key={x.nom}
                    className="flex flex-col gap-4 rounded-[calc(var(--rayon)-6px)] bg-glace p-5 md:flex-row md:items-start md:gap-6 md:p-6"
                    variants={{
                      cache: { opacity: 0, y: 24 },
                      vu: { opacity: 1, y: 0, transition: { duration: 0.55, delay: i * 0.08, ease } },
                      sortie: { opacity: 0, y: -12, transition: { duration: 0.2 } },
                    }}
                  >
                    <span className="t-titre grid h-12 w-12 flex-none place-items-center rounded-[14px] bg-bleu text-[22px]" aria-hidden="true">
                      {x.nom[0]}
                    </span>
                    <div>
                      <Etoiles className="text-vif" />
                      <blockquote className="mt-2 text-[15.5px] leading-[1.55]">« {x.texte} »</blockquote>
                      <figcaption className="mt-3 text-[13px] font-semibold">
                        {x.nom} <span className="font-normal text-ardoise">· {x.lieu}</span>
                      </figcaption>
                    </div>
                  </motion.figure>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
