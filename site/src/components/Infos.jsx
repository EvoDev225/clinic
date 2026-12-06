import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import config from '../config.js'
import { Fleche, IconeTel, Lignes, Reveal, ease } from './ui.jsx'

// 0 = dimanche … 6 = samedi ; la liste des horaires commence au lundi
const indexListe = (jour) => (jour + 6) % 7

function useMaintenant() {
  const [d, setD] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setD(new Date()), 60000)
    return () => clearInterval(t)
  }, [])
  return d
}

export default function Infos() {
  const f = config.infos
  const maintenant = useMaintenant()
  const plage = f.ouverture[maintenant.getDay()]
  const heure = maintenant.getHours() + maintenant.getMinutes() / 60
  const ouvert = !!plage && heure >= plage[0] && heure < plage[1]
  const aujourdhui = indexListe(maintenant.getDay())

  return (
    <section id="infos" className="cadre pt-[var(--cadre)]" aria-labelledby="titre-infos">
      <div className="grid gap-[var(--cadre)] lg:grid-cols-[1.1fr_1fr_1fr]">
        {/* Horaires */}
        <div className="panneau flex flex-col bg-blanc p-6 md:p-8">
          <Reveal as="p" className="t-label text-vif">
            {f.label}
          </Reveal>
          <Lignes id="titre-infos" lignes={f.titre} className="t-titre mt-4 text-[clamp(52px,14vw,72px)] md:text-[84px]" />
          <p className={`mt-5 flex items-center gap-2 self-start rounded-full px-3 py-1.5 text-[13px] font-semibold ${ouvert ? 'bg-menthe/25' : 'bg-glace'}`}>
            <span className={`h-2 w-2 rounded-full ${ouvert ? 'pouls bg-menthe' : 'bg-ardoise/50'}`} />
            {ouvert ? f.ouvert : f.ferme}
          </p>
          <ul className="mt-5">
            {f.horaires.map((h, i) => (
              <li
                key={h.jour}
                className={`flex justify-between gap-4 rounded-[10px] px-3 py-2.5 text-[15px] ${i === aujourdhui ? 'bg-marine font-semibold text-blanc' : ''}`}
              >
                <span>{h.jour}</span>
                <span className={i === aujourdhui ? '' : 'text-ardoise'}>{h.heures}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Urgences */}
        <div className="panneau grain flex flex-col bg-menthe p-6 md:p-8">
          <p className="t-label flex items-center gap-2">
            <span className="pouls h-2.5 w-2.5 rounded-full bg-marine" />
            Ligne d’urgence
          </p>
          <Lignes lignes={f.urgencesTitre} as="h3" className="t-titre mt-4 text-[clamp(52px,14vw,72px)] md:text-[84px]" />
          <Reveal as="p" delay={0.1} className="mt-5 max-w-[320px] text-[15.5px] leading-[1.55]">
            {f.urgencesTexte}
          </Reveal>
          <a
            href={`tel:${config.contact.urgencesLien}`}
            className="group mt-8 flex items-center lg:mt-auto justify-between gap-4 rounded-[18px] bg-marine p-5 text-blanc transition-colors hover:bg-vif"
          >
            <span>
              <span className="block text-[12.5px] text-ciel/80">Appel direct</span>
              <span className="t-titre block text-[40px] md:text-[44px]">{config.contact.urgences}</span>
            </span>
            <span className="grid h-12 w-12 place-items-center rounded-full bg-menthe text-marine transition-transform group-hover:scale-110">
              <IconeTel size={20} />
            </span>
          </a>
        </div>

        {/* Accès : plan stylisé (pas de vraie carte) */}
        <div className="panneau flex flex-col bg-ciel p-[var(--cadre)]">
          <Plan />
          <div className="flex flex-1 flex-col px-3 pt-5 pb-3 md:px-4">
            <p className="t-label text-ardoise">Siège · {config.contact.ville}</p>
            <p className="t-titre mt-2 text-[30px] leading-[0.95]">{config.contact.adresse}</p>
            <p className="mt-2 text-[14px] text-ardoise">{config.contact.repere}</p>
            <p className="mt-4 text-[13.5px] leading-[1.5]">{f.assurances}</p>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Riviera+3+Cocody+Abidjan"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-marine mt-6 w-full justify-between lg:mt-auto"
            >
              {f.plan}
              <Fleche size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

// Plan dessiné : quelques rues, la lagune et les 3 centres qui pulsent
function Plan() {
  const points = [
    { x: 252, y: 70, label: 'Riviera 3', principal: true },
    { x: 150, y: 168, label: 'Zone 4' },
    { x: 58, y: 62, label: 'Yopougon' },
  ]
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-[calc(var(--rayon)-6px)] bg-blanc">
      <svg viewBox="0 0 320 200" className="h-full w-full" aria-label="Plan schématique des trois centres">
        <rect width="320" height="200" fill="var(--c-glace)" />
        {/* lagune */}
        <motion.path
          d="M-10 120 C 40 100, 70 140, 120 128 S 200 96, 230 128 S 300 150, 330 132 L330 210 L-10 210 Z"
          fill="var(--c-ciel)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        />
        {/* rues */}
        {['M0 40 H320', 'M0 86 H320', 'M90 0 V120', 'M200 0 V112', 'M280 0 V130', 'M20 0 L140 120', 'M140 160 H320', 'M120 140 V200'].map((d, i) => (
          <motion.path
            key={d}
            d={d}
            stroke="#ffffff"
            strokeWidth={i < 2 ? 6 : 4}
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: i * 0.06, ease }}
          />
        ))}
        {/* trajet vers le siège */}
        <motion.path
          d="M58 62 C 110 40, 180 40, 252 70"
          stroke="var(--c-vif)"
          strokeWidth="2.5"
          strokeDasharray="5 6"
          fill="none"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: 0.6, ease }}
        />
        {points.map((p, i) => (
          <motion.g
            key={p.label}
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.8 + i * 0.15, ease }}
          >
            <circle cx={p.x} cy={p.y} r={p.principal ? 16 : 11} fill="var(--c-bleu)" opacity="0.35">
              <animate attributeName="r" values={p.principal ? '12;22;12' : '8;15;8'} dur="2.4s" repeatCount="indefinite" />
            </circle>
            <circle cx={p.x} cy={p.y} r={p.principal ? 8 : 6} fill="var(--c-marine)" />
            <path d={`M${p.x - 3} ${p.y}h6M${p.x} ${p.y - 3}v6`} stroke="var(--c-bleu)" strokeWidth="1.8" strokeLinecap="round" />
            <text x={p.x} y={p.y - (p.principal ? 20 : 15)} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--c-marine)" fontFamily="Figtree, sans-serif">
              {p.label}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  )
}
