import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import config, { lienWhatsApp } from '../config.js'
import { BadgeDemo, ECG, IconeMessage, IconePlus, IconeTel, Lignes, Logo, Reveal, ease } from './ui.jsx'

export function Faq() {
  const f = config.faq
  const [ouvert, setOuvert] = useState(0)

  return (
    <section id="faq" className="cadre pt-[var(--cadre)]" aria-labelledby="titre-faq">
      <div className="panneau grid gap-6 bg-glace p-6 md:p-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 lg:p-14">
        <div>
          <Reveal as="p" className="t-label text-vif">
            {f.label}
          </Reveal>
          <Lignes id="titre-faq" lignes={f.titre} className="t-titre mt-4 text-[clamp(56px,16vw,84px)] md:text-[clamp(84px,8vw,124px)]" />
        </div>
        <ul className="flex flex-col gap-2">
          {f.liste.map((item, i) => {
            const actif = ouvert === i
            return (
              <Reveal as="li" key={item.q} delay={i * 0.05} y={18} className="overflow-hidden rounded-[18px] bg-blanc">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-[16px] font-semibold md:px-6 md:text-[17px]"
                  aria-expanded={actif}
                  onClick={() => setOuvert(actif ? -1 : i)}
                >
                  {item.q}
                  <span
                    className={`grid h-9 w-9 flex-none place-items-center rounded-[10px] transition-colors duration-300 ${actif ? 'bg-marine text-blanc' : 'bg-glace'}`}
                  >
                    <IconePlus size={14} className={`transition-transform duration-300 ${actif ? 'rotate-45' : ''}`} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {actif && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease }}
                    >
                      <p className="px-5 pb-5 text-[15px] leading-[1.6] text-ardoise md:px-6 md:pb-6">{item.r}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function Contact() {
  const c = config.contactFinal
  return (
    <section id="contact" className="cadre pt-[var(--cadre)]" aria-labelledby="titre-contact">
      <div className="panneau grain relative bg-bleu p-6 md:p-10 lg:p-14">
        {/* tracé ECG en fond */}
        <svg className="pointer-events-none absolute inset-x-0 top-[38%] h-[120px] w-full opacity-40" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
          <motion.path
            d={ECG}
            fill="none"
            stroke="var(--c-blanc)"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: [0.65, 0, 0.35, 1] }}
          />
        </svg>
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Lignes id="titre-contact" lignes={c.titre} className="t-titre text-[clamp(64px,18vw,96px)] md:text-[clamp(96px,10vw,168px)]" />
            <Reveal as="p" delay={0.15} className="mt-5 max-w-[440px] text-[16.5px] leading-[1.55]">
              {c.texte}
            </Reveal>
          </div>
          <Reveal delay={0.2} className="flex flex-col gap-2.5 sm:flex-row lg:flex-col">
            <a
              href={lienWhatsApp(c.message)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-marine py-[20px] text-[16px] sm:flex-1 lg:min-w-[320px]"
            >
              <IconeMessage size={20} />
              {c.bouton}
            </a>
            <a href={`tel:${config.contact.telephoneLien}`} className="btn btn-blanc py-[20px] text-[16px] sm:flex-1">
              <IconeTel size={18} />
              {config.contact.telephone}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  const f = config.footer
  return (
    <footer className="cadre pt-[var(--cadre)] pb-[calc(var(--cadre)+92px)] lg:pb-[var(--cadre)]">
      <div className="panneau bg-[#0f2247] px-6 pt-10 pb-6 text-blanc md:px-10 md:pt-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <span className="inline-flex rounded-[14px] bg-blanc px-4 py-3 text-marine">
              <Logo nom={config.marque.court} />
            </span>
            <p className="mt-5 max-w-[320px] text-[14.5px] leading-[1.6] text-ciel/80">{f.texte}</p>
          </div>
          {f.colonnes.map((col) => (
            <div key={col.titre}>
              <p className="t-label text-bleu">{col.titre}</p>
              <ul className="mt-4 flex flex-col gap-2.5 text-[14.5px] text-ciel/85">
                {col.liens.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 md:col-span-1">
            <p className="t-label text-bleu">Contact</p>
            <ul className="mt-4 flex flex-col gap-2.5 text-[14.5px] text-ciel/85">
              <li>{config.contact.adresse}</li>
              <li>{config.contact.ville}</li>
              <li>
                <a href={`tel:${config.contact.telephoneLien}`} className="hover:text-blanc">
                  {config.contact.telephone}
                </a>
              </li>
              <li>{config.contact.email}</li>
            </ul>
          </div>
        </div>

        {/* Mot-symbole sur toute la largeur */}
        <p className="t-titre mt-12 flex justify-between pt-[0.08em] text-[21vw] leading-[0.8] text-bleu select-none md:mt-14 md:text-[22.5vw]" aria-hidden="true">
          {config.marque.motSymbole.map((m) => (
            <span key={m}>{m}</span>
          ))}
        </p>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-5 text-[12.5px] text-ciel/60 md:flex-row md:items-center md:justify-between">
          <span>
            © {new Date().getFullYear()} {config.marque.nom} · {f.mentions}
          </span>
          <BadgeDemo texte={config.demo} className="self-start bg-white/10 text-ciel md:self-auto" />
        </div>
      </div>
    </footer>
  )
}
