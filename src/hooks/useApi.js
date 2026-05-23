import { useEffect, useRef, useState } from 'react'

export function useApi(loader, deps = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [reloadKey, setReloadKey] = useState(0)
  const mounted = useRef(true)

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
    }
  }, [])

  useEffect(() => {
    let canceled = false
    setLoading(true)
    setError(null)
    Promise.resolve(loader())
      .then((value) => {
        if (canceled || !mounted.current) return
        setData(value)
        setLoading(false)
      })
      .catch((err) => {
        if (canceled || !mounted.current) return
        setError(err)
        setLoading(false)
      })
    return () => {
      canceled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, reloadKey])

  const reload = () => setReloadKey((k) => k + 1)

  return { data, loading, error, reload }
}
