import { createContext, useContext, useMemo, useState } from 'react'
import { currentUser, neighbourhoods } from '../mock/data'

const AppContext = createContext(null)
export const useApp = () => useContext(AppContext)

export function AppProvider({ children }) {
  const [user, setUser] = useState(currentUser)
  const [neighbourhood, setNeighbourhood] = useState(neighbourhoods[0])
  const [saved, setSaved] = useState(() => new Set())
  const [radius, setRadius] = useState(3)
  const [businessMode, setBusinessMode] = useState(false)

  const toggleSaved = (id) =>
    setSaved((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  const value = useMemo(
    () => ({
      user,
      setUser,
      neighbourhood,
      setNeighbourhood,
      saved,
      toggleSaved,
      isSaved: (id) => saved.has(id),
      radius,
      setRadius,
      businessMode,
      setBusinessMode,
    }),
    [user, neighbourhood, saved, radius, businessMode],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
