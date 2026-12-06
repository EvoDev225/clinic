import { AnimatePresence, motion } from 'framer-motion'
import { useMemo } from 'react'
import config, { lienWhatsApp } from '../config.js'
import { useRdv } from '../rdv.jsx'
import { IconeMessage, Lignes, Reveal, ease } from './ui.jsx'

const r = config.rdv

// Les 10 prochains jours ouvrés (le dimanche seulement pour une urgence)
function prochainsJours(avecDimanche) {
  const jours = []
  const d = new Date()
  d.setHours(0, 0, 0, 0)
  for (let i = 0; jours.length < 10 && i < 21; i++) {
    const j = new Date(d)
    j.setDate(d.getDate() + i)
    if (j.getDay() === 0 && !avecDimanche) continue
    jours.push({
      iso: `${j.getFullYear()}-${String(j.getMonth() + 1).padStart(2, '0')}-${String(j.getDate()).padStart(2, '0')}`,
      index: i,
      date: j,
      court: new Intl.DateTimeFormat('fr-FR', { weekday: 'short' }).format(j).replace('.', ''),
      numero: j.getDate(),
      mois: new Intl.DateTimeFormat('fr-FR', { month: 'short' }).format(j).replace('.', ''),
      long: new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }).format(j),
      aujourdhui: i === 0,
    })
  }
  return jours
}

// Quelques créneaux « complets », toujours les mêmes pour un jour donné (réaliste à l'écran)
function estComplet(jour, heure, n) {
  if (!jour) return false
  if (jour.aujourdhui) {
    const [h, m] = heure.split(':').map(Number)
    const maintenant = new Date()
    if (h + m / 60 < maintenant.getHours() + maintenant.getMinutes() / 60 + 1) return true
  }
  return (jour.numero * 7 + n * 3) % 5 === 0
}

function Etape({ numero, titre, fait, children }) {
  return (
    <div className="border-t border-marine/10 py-6 first:border-t-0 first:pt-0 md:py-7">
      <div className="mb-4 flex items-center gap-3">
        <span
          className={`grid h-8 w-8 flex-none place-items-center rounded-full text-[13px] font-bold transition-colors duration-300 ${
            fait ? 'bg-menthe text-marine' : 'bg-glace text-ardoise'
          }`}
        >
          {fait ? (
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            numero
          )}
        </span>
        <h3 className="t-titre text-[26px] md:text-[30px]">{titre}</h3>
      </div>
      {children}
    </div>
  )
}

function Ligne({ label, valeur }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-white/10 py-3">
      <dt className="text-[13px] text-ciel/70">{label}</dt>
      <dd className="relative min-w-0 text-right text-[15px] font-semibold">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={valeur || 'vide'}
            className={`block truncate ${valeur ? 'text-blanc' : 'text-ciel/40'}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease }}
          >
            {valeur || r.vide}
          </motion.span>
        </AnimatePresence>
      </dd>
    </div>
  )
}

export default function RendezVous() {
  const { rdv, choisir } = useRdv()
  const jours = useMemo(() => prochainsJours(rdv.specialite === 'urgences'), [rdv.specialite])
  const jour = jours.find((j) => j.iso === rdv.jour) ?? null
  const specialite = config.specialites.find((s) => s.id === rdv.specialite)
  const centre = config.centres.liste.find((c) => c.id === rdv.centre)
  const samedi = jour?.date.getDay() === 6

  const groupes = [
    { titre: 'Matin', heures: r.creneauxMatin },
    ...(samedi ? [] : [{ titre: 'Après-midi', heures: r.creneauxApresMidi }]),
  ]

  const remplis = [specialite, centre, jour, rdv.heure, rdv.prenom.trim()].filter(Boolean).length
  const complet = remplis === 5

  const message = [
    r.intro,
    `• Spécialité : ${specialite?.label ?? ''}`,
    `• Centre : ${centre ? `${centre.nom}, ${centre.commune}` : ''}`,
    `• Jour : ${jour?.long ?? ''}`,
    `• Heure : ${rdv.heure ?? ''}`,
    `• Prénom : ${rdv.prenom.trim()}`,
    ...(rdv.motif.trim() ? [`• Motif : ${rdv.motif.trim()}`] : []),
    r.fin,
  ].join('\n')

  return (
    <section id="rdv" className="cadre pt-[var(--cadre)]" aria-labelledby="titre-rdv">
      <div className="panneau bg-glace p-[var(--cadre)]">
        {/* En-tête */}
        <div className="flex flex-col gap-5 px-3 pt-4 pb-7 md:flex-row md:items-end md:justify-between md:px-6 md:pt-8 md:pb-10">
          <div>
            <Reveal as="p" className="t-label text-vif">
              {r.label}
            </Reveal>
            <Lignes id="titre-rdv" lignes={r.titre} className="t-titre mt-4 text-[clamp(54px,15vw,80px)] md:text-[clamp(80px,8vw,120px)]" />
          </div>
          <Reveal as="p" delay={0.1} className="max-w-[360px] text-[15.5px] leading-[1.55] text-ardoise">
            {r.texte}
          </Reveal>
        </div>

        <div className="grid grid-cols-1 items-start gap-[var(--cadre)] lg:grid-cols-[minmax(0,1fr)_400px]">
          {/* Formulaire en 5 étapes */}
          <div className="min-w-0 rounded-[calc(var(--rayon)-6px)] bg-blanc p-5 md:p-8">
            <Etape numero={1} titre={r.etapes[0]} fait={!!specialite}>
              <div className="flex flex-wrap gap-2">
                {config.specialites.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className="pastille"
                    aria-pressed={rdv.specialite === s.id}
                    onClick={() => choisir('specialite', s.id)}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </Etape>

            <Etape numero={2} titre={r.etapes[1]} fait={!!centre}>
              <div className="grid gap-2 sm:grid-cols-3">
                {config.centres.liste.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className="pastille flex flex-col items-start gap-0.5 py-3 text-left"
                    aria-pressed={rdv.centre === c.id}
                    onClick={() => choisir('centre', c.id)}
                  >
                    <span className="t-titre text-[22px]">{c.nom}</span>
                    <span className="text-[12.5px] font-medium opacity-70">{c.commune}</span>
                  </button>
                ))}
              </div>
            </Etape>

            <Etape numero={3} titre={r.etapes[2]} fait={!!jour}>
              <div className="sans-barre -mx-5 flex snap-x gap-2 overflow-x-auto px-5 md:-mx-8 md:px-8">
                {jours.map((j) => (
                  <button
                    key={j.iso}
                    type="button"
                    className="pastille flex w-[68px] flex-none snap-start flex-col items-center gap-0.5 py-3"
                    aria-pressed={rdv.jour === j.iso}
                    aria-label={j.long}
                    onClick={() => choisir('jour', j.iso)}
                  >
                    <span className="text-[11.5px] font-semibold uppercase opacity-70">{j.aujourdhui ? 'Auj.' : j.court}</span>
                    <span className="t-titre text-[28px]">{j.numero}</span>
                    <span className="text-[11.5px] font-medium opacity-70">{j.mois}</span>
                  </button>
                ))}
              </div>
            </Etape>

            <Etape numero={4} titre={r.etapes[3]} fait={!!rdv.heure}>
              {jour ? (
                <div className="flex flex-col gap-4">
                  {groupes.map((g) => (
                    <div key={g.titre}>
                      <p className="t-label mb-2 text-ardoise">{g.titre}</p>
                      <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
                        {g.heures.map((h, n) => {
                          const plein = estComplet(jour, h, n + (g.titre === 'Matin' ? 0 : 8))
                          return (
                            <button
                              key={h}
                              type="button"
                              className="pastille px-0 py-2.5 text-center text-[13.5px]"
                              aria-pressed={rdv.heure === h}
                              disabled={plein}
                              title={plein ? r.complet : undefined}
                              onClick={() => choisir('heure', h)}
                            >
                              {h}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="rounded-[12px] bg-glace px-4 py-3 text-[14px] text-ardoise">Choisissez d’abord un jour pour voir les créneaux libres.</p>
              )}
            </Etape>

            <Etape numero={5} titre={r.etapes[4]} fait={!!rdv.prenom.trim()}>
              <div className="grid gap-2 sm:grid-cols-2">
                <label className="block">
                  <span className="sr-only">{r.champPrenom}</span>
                  <input
                    className="champ"
                    type="text"
                    autoComplete="given-name"
                    placeholder={r.champPrenom}
                    value={rdv.prenom}
                    maxLength={40}
                    onChange={(e) => choisir('prenom', e.target.value)}
                  />
                </label>
                <label className="block">
                  <span className="sr-only">{r.champMotif}</span>
                  <input
                    className="champ"
                    type="text"
                    placeholder={r.champMotif}
                    value={rdv.motif}
                    maxLength={80}
                    onChange={(e) => choisir('motif', e.target.value)}
                  />
                </label>
              </div>
            </Etape>
          </div>

          {/* Récapitulatif : le « ticket » marine */}
          <aside className="sticky top-[86px] rounded-[calc(var(--rayon)-6px)] bg-marine p-6 text-blanc md:p-7" aria-live="polite">
            <div className="flex items-center justify-between">
              <h3 className="t-titre text-[30px]">{r.recapTitre}</h3>
              <span className="text-[13px] font-semibold text-ciel/70">{remplis}/5</span>
            </div>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-menthe"
                animate={{ width: `${(remplis / 5) * 100}%` }}
                transition={{ duration: 0.5, ease }}
              />
            </div>
            <dl className="mt-4">
              <Ligne label={r.etapes[0]} valeur={specialite?.label} />
              <Ligne label={r.etapes[1]} valeur={centre ? `${centre.nom} · ${centre.commune}` : null} />
              <Ligne label={r.etapes[2]} valeur={jour?.long} />
              <Ligne label={r.etapes[3]} valeur={rdv.heure} />
              <Ligne label="Prénom" valeur={rdv.prenom.trim()} />
            </dl>
            {complet ? (
              <a
                href={lienWhatsApp(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn mt-6 w-full bg-menthe py-[18px] text-[15.5px] text-marine hover:bg-blanc"
              >
                <IconeMessage />
                {r.bouton}
              </a>
            ) : (
              <button type="button" disabled className="btn mt-6 w-full cursor-not-allowed bg-white/10 py-[18px] text-[15.5px] text-ciel/60">
                <IconeMessage />
                {r.bouton}
              </button>
            )}
            <p className="mt-4 text-[12.5px] leading-[1.5] text-ciel/70">{r.note}</p>
          </aside>
        </div>
      </div>
    </section>
  )
}
