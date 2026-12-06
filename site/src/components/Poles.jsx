import { motion } from 'framer-motion'
import config from '../config.js'
import { useRdv } from '../rdv.jsx'
import { FlecheDiag, ease } from './ui.jsx'

const teintes = {
  bleu: 'bg-bleu',
  blanc: 'bg-blanc',
  ciel: 'bg-ciel',
  menthe: 'bg-menthe',
}

// Les 4 grandes cartes colorées sous le hero (elles font partie de l'entrée du hero)
export default function Poles() {
  const { allerAuRdv } = useRdv()

  return (
    <section id="specialites" className="cadre pt-[var(--cadre)]" aria-label="Nos pôles">
      <div className="grid grid-cols-2 gap-[var(--cadre)] lg:grid-cols-4">
        {config.poles.map((p, i) => {
          const urgence = p.id === 'urgences'
          const contenu = (
            <>
              <h2 className="t-titre text-[clamp(26px,7.6vw,40px)] leading-[0.95] md:text-[44px] xl:text-[50px]">
                {p.titre.filter(Boolean).map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </h2>
              <p className="mt-3 line-clamp-3 text-[13px] leading-[1.45] text-marine/80 md:text-[14px]">{p.texte}</p>
              <span className="mt-auto flex items-end justify-between gap-3 pt-5">
                <span className="text-[12.5px] font-semibold">{urgence ? config.contact.urgences : 'Prendre RDV'}</span>
                <span className="carre-fleche">
                  <FlecheDiag size={15} />
                </span>
              </span>
            </>
          )
          const classes = `group grain flex min-h-[236px] flex-col rounded-[var(--rayon)] p-4 text-left md:min-h-[250px] md:p-6 ${teintes[p.teinte]}`
          return (
            <motion.div
              key={p.id}
              className="flex"
              initial={{ opacity: 0, y: 70 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.95 + i * 0.1, ease }}
            >
              {urgence ? (
                <a href={`tel:${config.contact.urgencesLien}`} className={`${classes} w-full`}>
                  {contenu}
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => allerAuRdv('specialite', p.id)}
                  className={`${classes} w-full`}
                  aria-label={`${p.titre.filter(Boolean).join(' ')} : prendre rendez-vous`}
                >
                  {contenu}
                </button>
              )}
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
