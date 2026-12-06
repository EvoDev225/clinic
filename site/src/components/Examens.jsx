import { motion } from 'framer-motion'
import config from '../config.js'
import { useRdv } from '../rdv.jsx'
import { ECG, FlecheDiag, ImageRideau, Lignes, Reveal, ease } from './ui.jsx'

export default function Examens() {
  const x = config.examens
  const { allerAuRdv } = useRdv()

  return (
    <section id="examens" className="cadre pt-[var(--cadre)]" aria-labelledby="titre-examens">
      <div className="grid gap-[var(--cadre)] lg:grid-cols-[1.05fr_1fr]">
        {/* Grand panneau bleu */}
        <div className="panneau grain relative flex flex-col bg-bleu p-6 md:p-10">
          <Reveal as="p" className="t-label">
            {x.label}
          </Reveal>
          <Lignes id="titre-examens" lignes={x.titre} className="t-titre mt-4 text-[clamp(60px,17vw,90px)] md:text-[clamp(90px,9vw,140px)]" />
          <Reveal as="p" delay={0.15} className="mt-5 max-w-[380px] text-[15.5px] leading-[1.55] text-marine/85">
            {x.texte}
          </Reveal>
          {/* tracé ECG qui se dessine au passage */}
          <svg className="mt-6 h-[46px] w-full" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
            <motion.path
              d={ECG}
              fill="none"
              stroke="var(--c-marine)"
              strokeWidth="2.5"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
            />
          </svg>
          <ImageRideau src={x.image} alt={x.alt} className="mt-6 aspect-[16/10] rounded-[calc(var(--rayon)-8px)] lg:mt-auto" position="50% 50%" />
        </div>

        {/* 4 cartes blanches : la photo apparaît au survol */}
        <div className="grid grid-cols-2 gap-[var(--cadre)]">
          {x.liste.map((c, i) => (
            <motion.button
              key={c.id}
              type="button"
              onClick={() => allerAuRdv('specialite', c.id)}
              className="group panneau relative flex min-h-[230px] flex-col bg-blanc p-4 text-left md:min-h-[300px] md:p-6"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              transition={{ duration: 0.8, delay: (i % 2) * 0.1 + Math.floor(i / 2) * 0.08, ease }}
            >
              <span className="flex items-start justify-between gap-2">
                <span className="t-titre text-[clamp(26px,7.4vw,34px)] leading-[0.95] md:text-[44px]">
                  {c.titre.filter(Boolean).map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </span>
                <FlecheDiag size={18} className="mt-1 flex-none transition-transform duration-300 group-hover:rotate-45" />
              </span>
              {/* photo : s'agrandit au survol */}
              <span className="relative my-4 block min-h-[96px] flex-1 overflow-hidden rounded-[14px] bg-ciel md:min-h-[120px]">
                <img
                  src={c.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
              </span>
              <span className="text-[12.5px] leading-[1.45] text-ardoise md:text-[14px]">{c.texte}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}

// Bande de photos qui défile en continu (galerie)
export function Galerie() {
  const g = config.galerie
  const photos = [...g.photos, ...g.photos]
  return (
    <section className="pt-[var(--cadre)]" aria-label={g.label}>
      <div className="overflow-hidden">
        <div className="defile flex w-max gap-[var(--cadre)] pl-[var(--cadre)]">
          {photos.map((p, i) => (
            <figure
              key={i}
              className={`relative h-[210px] flex-none overflow-hidden rounded-[var(--rayon)] bg-ciel md:h-[300px] ${i % 3 === 1 ? 'w-[180px] md:w-[240px]' : 'w-[260px] md:w-[400px]'}`}
              aria-hidden={i >= g.photos.length}
            >
              <img src={p.src} alt={i >= g.photos.length ? '' : p.alt} loading="lazy" className="h-full w-full object-cover" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
