import { createContext, useCallback, useContext, useMemo, useState } from 'react'

// État partagé de la prise de rendez-vous : les cartes, les centres et le formulaire le remplissent
const Ctx = createContext(null)

const vide = { specialite: null, centre: null, jour: null, heure: null, prenom: '', motif: '' }

export function RdvProvider({ children }) {
  const [rdv, setRdv] = useState(vide)

  const choisir = useCallback((champ, valeur) => {
    setRdv((r) => {
      const suite = { ...r, [champ]: valeur }
      // changer de jour libère l'heure déjà choisie
      if (champ === 'jour' && r.jour !== valeur) suite.heure = null
      return suite
    })
  }, [])

  // Depuis une carte ou un centre : pré-remplit puis descend au formulaire
  const allerAuRdv = useCallback((champ, valeur) => {
    if (champ) setRdv((r) => ({ ...r, [champ]: valeur }))
    requestAnimationFrame(() => document.getElementById('rdv')?.scrollIntoView({ behavior: 'smooth' }))
  }, [])

  const valeur = useMemo(() => ({ rdv, choisir, allerAuRdv }), [rdv, choisir, allerAuRdv])
  return <Ctx.Provider value={valeur}>{children}</Ctx.Provider>
}

export const useRdv = () => useContext(Ctx)
