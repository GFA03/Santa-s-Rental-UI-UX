import { useEffect, useState } from 'react'

function readHash() {
  return window.location.hash.replace(/^#\/?/, '')
}

export function useRoute(defaultRoute) {
  const [route, setRoute] = useState(() => readHash() || defaultRoute)
  useEffect(() => {
    const onChange = () => setRoute(readHash() || defaultRoute)
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [defaultRoute])
  return route
}

export function navigate(route) {
  if (readHash() === route) return
  window.location.hash = `#/${route}`
}
