import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import config from '../config.js'
import { Compteur, IconePlus, Lignes, Reveal, ease } from './ui.jsx'

export default function Experience() {
  const e = config.experience
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section className="cadre pt-[var(--cadre)]" aria-labelledby="titre-experience">
      <div ref={ref} className="panneau grid bg-blanc lg:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col p-6 md:p-10 lg:p-14">
          <Reveal as="p" className="t-label text-vif">
            {e.label}
          </Reveal>
          <Lignes
            id="titre-experience"
            lignes={e.titre}
            className="t-titre mt-4 text-[clamp(56px,16vw,84px)] md:text-[clamp(84px,8.4vw,128px)]"
          />
          <Reveal as="p" delay={0.15} className="mt-6 max-w-[520px] text-[16px] leading-[1.6] text-ardoise md:text-[17px]">
            {e.texte}
          </Reveal>
          <ul className="mt-6 flex flex-wrap gap-2">
            {e.engagements.map((t, i) => (
              <Reveal as="li" key={t} delay={0.2 + i * 0.06} y={14} className="flex items-center gap-2 rounded-full bg-glace px-3.5 py-2 text-[13px] font-semibold">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-bleu">
                  <IconePlus size={10} />
                </span>
                {t}
              </Reveal>
            ))}
          </ul>
          <div className="mt-auto grid grid-cols-3 gap-3 border-t border-marine/10 pt-6 md:gap-6 lg:mt-12">
            {e.chiffres.map((c) => (
              <div key={c.label}>
                <Compteur valeur={c.valeur} suffixe={c.suffixe} className="t-titre block text-[clamp(38px,10vw,48px)] md:text-[64px]" />
                <p className="mt-1.5 text-[12.5px] leading-[1.35] text-ardoise md:text-[14px]">{c.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative min-h-[380px] overflow-hidden p-[var(--cadre)] pt-0 lg:min-h-[640px] lg:pt-[var(--cadre)] lg:pl-0">
          <motion.div
            className="relative h-full min-h-[370px] overflow-hidden rounded-[calc(var(--rayon)-6px)] bg-ciel"
            initial={{ clipPath: 'inset(0 0 100% 0 round 22px)' }}
            whileInView={{ clipPath: 'inset(0 0 0% 0 round 22px)' }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 1.1, ease }}
          >
            <motion.img
              src={e.image}
              alt={e.alt}
              loading="lazy"
              className="absolute inset-0 h-[116%] w-full object-cover"
              style={{ y, top: '-8%', objectPosition: '50% 75%' }}
            />
            <Reveal
              delay={0.5}
              className="absolute right-4 bottom-4 left-4 flex items-center gap-4 rounded-[18px] bg-blanc/95 p-4 backdrop-blur md:right-auto md:bottom-6 md:left-6 md:max-w-[340px]"
            >
              <span className="t-titre grid h-14 w-14 flex-none place-items-center rounded-[14px] bg-marine text-[26px] text-bleu">24h</span>
              <span className="text-[14px] leading-[1.4] font-semibold">
                {e.engagements[0]}
                <span className="block font-normal text-ardoise">envoyés par message, expliqués par votre médecin</span>
              </span>
            </Reveal>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
