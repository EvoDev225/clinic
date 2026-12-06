import { motion } from 'framer-motion'
import config from '../config.js'
import { useRdv } from '../rdv.jsx'
import { Fleche, Lignes, Reveal, ease } from './ui.jsx'

export default function Centres() {
  const c = config.centres
  const { allerAuRdv } = useRdv()

  return (
    <section id="centres" className="cadre pt-[var(--cadre)]" aria-labelledby="titre-centres">
      <div className="panneau bg-blanc p-[var(--cadre)]">
        <div className="flex flex-col gap-3 px-3 pt-4 pb-7 md:flex-row md:items-end md:justify-between md:px-6 md:pt-8 md:pb-10">
          <div>
            <Reveal as="p" className="t-label text-vif">
              {c.label}
            </Reveal>
            <Lignes id="titre-centres" lignes={c.titre} className="t-titre mt-4 text-[clamp(56px,16vw,84px)] md:text-[clamp(84px,8vw,124px)]" />
          </div>
          <Reveal as="p" delay={0.1} className="max-w-[340px] text-[15.5px] leading-[1.55] text-ardoise">
            Le même dossier médical dans les trois centres : consultez où cela vous arrange.
          </Reveal>
        </div>

        <div className="sans-barre -mx-[var(--cadre)] flex snap-x snap-mandatory gap-[var(--cadre)] overflow-x-auto px-[var(--cadre)] md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
          {c.liste.map((centre, i) => (
            <motion.article
              key={centre.id}
              className="group flex w-[84%] flex-none snap-center flex-col rounded-[calc(var(--rayon)-6px)] bg-glace p-[var(--cadre)] md:w-auto"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              transition={{ duration: 0.85, delay: i * 0.1, ease }}
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[calc(var(--rayon)-12px)] bg-ciel">
                <img
                  src={centre.image}
                  alt={centre.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                {i === 0 && (
                  <span className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-blanc px-3 py-1.5 text-[12px] font-semibold">
                    <span className="pouls h-2 w-2 rounded-full bg-menthe" />
                    Urgences 24 h/24
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
                <p className="t-label text-ardoise">{centre.commune}</p>
                <h3 className="t-titre mt-1.5 text-[52px] md:text-[clamp(48px,4.6vw,68px)]">{centre.nom}</h3>
                <p className="mt-3 text-[14px] leading-[1.5] text-ardoise">{centre.adresse}</p>
                <p className="mt-1 text-[14px] leading-[1.5] font-semibold">{centre.services}</p>
                <button type="button" onClick={() => allerAuRdv('centre', centre.id)} className="btn btn-marine mt-6 w-full justify-between">
                  {c.bouton}
                  <Fleche size={15} />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
