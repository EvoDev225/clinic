import { motion } from 'framer-motion'
import config from '../config.js'
import { useRdv } from '../rdv.jsx'
import { BadgeDemo, IconeTel, ease } from './ui.jsx'

// Badge démo (ordinateur) et barre d'actions en bas (téléphone)
export default function Flottants() {
  const { allerAuRdv } = useRdv()
  return (
    <>
      {/* Sur ordinateur, le badge démo vit dans la barre de navigation (toujours visible) */}
      <motion.div
        className="fixed inset-x-0 bottom-0 z-30 flex flex-wrap gap-2 bg-marine/95 p-[var(--cadre)] pt-2 backdrop-blur lg:hidden"
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, delay: 2.7, ease }}
      >
        <BadgeDemo texte={config.demo} className="w-full justify-center px-0 py-0.5 text-[9.5px] text-ciel/70" />
        <a href={`tel:${config.contact.telephoneLien}`} className="btn btn-blanc px-5" aria-label={`${config.appeler} le ${config.contact.telephone}`}>
          <IconeTel size={18} />
          {config.appeler}
        </a>
        <button type="button" onClick={() => allerAuRdv()} className="btn btn-bleu flex-1">
          {config.hero.bouton}
        </button>
      </motion.div>
    </>
  )
}
