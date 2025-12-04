import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const CalendarContext = createContext()

function loadFromStorage() {
  try {
    return JSON.parse(localStorage.getItem('calendar_data')||'{}')
  } catch {return {}}
}
function saveToStorage(data) {
  localStorage.setItem('calendar_data', JSON.stringify(data))
}

export function CalendarProvider({children}) {
  const [data, setData] = useState(loadFromStorage)
  useEffect(()=>{saveToStorage(data)},[data])

  const addEntry = useCallback((date, entry) => {
    setData(cur => {
      const key = date
      const next = {...cur}
      next[key] = next[key] || []
      // every new entry starts as not done
      next[key] = [...next[key], {...entry, id: Date.now() + Math.random(), done:false}]
      return next
    })
  },[])

  const toggleDone = useCallback((date,id)=>{
    setData(cur=>{
      const next = {...cur}
      if(!next[date]) return cur
      next[date] = next[date].map(e=>e.id===id ? {...e, done: !e.done} : e)
      return next
    })
  },[])

  const search = useCallback((filterFn)=>{
    // Returns: {date:[entries]} filtered
    const res = {}
    Object.entries(data).forEach(([date, arr])=>{
      const hits=arr.filter(filterFn)
      if(hits.length) res[date]=hits
    })
    return res
  },[data])

  return <CalendarContext.Provider value={{data, addEntry, toggleDone, search}}>{children}</CalendarContext.Provider>
}

export function useCalendar() {
  return useContext(CalendarContext)
}


