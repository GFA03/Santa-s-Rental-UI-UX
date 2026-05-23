import { useEffect, useRef, useState } from 'react'
import { api } from '../api'
import { useDebounced } from '../hooks/useDebounced'

export default function ClientSearch({ selected, onSelect, onNewClient }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const debounced = useDebounced(query, 200)
  const rootRef = useRef(null)

  useEffect(() => {
    let canceled = false
    setLoading(true)
    api.searchClients(debounced).then((res) => {
      if (canceled) return
      setResults(res)
      setLoading(false)
    })
    return () => {
      canceled = true
    }
  }, [debounced])

  useEffect(() => {
    const onDocClick = (e) => {
      if (!rootRef.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  const pick = (client) => {
    onSelect(client)
    setQuery('')
    setOpen(false)
  }

  return (
    <section className="card" aria-label="Client">
      <div className="label" style={{ marginBottom: 8 }}>Client</div>

      <div className="client-row">
        <div className="combo" ref={rootRef}>
          {selected ? (
            <div className="client-chip" role="status">
              <i className="bi bi-person-check-fill"></i>
              <div className="client-chip-text">
                <div className="client-chip-name">{selected.name}</div>
                <div className="client-chip-meta">
                  {selected.cnp && <span className="mono">{selected.cnp}</span>}
                  {selected.cnp && selected.phone && <span> · </span>}
                  {selected.phone && <span>{selected.phone}</span>}
                </div>
              </div>
              <button
                type="button"
                className="link-btn"
                onClick={() => onSelect(null)}
                aria-label="Schimbă clientul"
              >
                Schimbă
              </button>
            </div>
          ) : (
            <>
              <label className="search-field">
                <i className="bi bi-search"></i>
                <input
                  type="text"
                  placeholder="Nume, telefon sau CNP..."
                  value={query}
                  onFocus={() => setOpen(true)}
                  onChange={(e) => {
                    setQuery(e.target.value)
                    setOpen(true)
                  }}
                  autoComplete="off"
                  aria-expanded={open}
                  aria-controls="client-listbox"
                  role="combobox"
                />
              </label>

              {open && (
                <ul
                  id="client-listbox"
                  className="combo-list"
                  role="listbox"
                  aria-label="Rezultate clienți"
                >
                  {loading && (
                    <li className="combo-empty" aria-disabled>
                      Caut clienți...
                    </li>
                  )}
                  {!loading && results.length === 0 && (
                    <li className="combo-empty">Niciun client găsit</li>
                  )}
                  {!loading &&
                    results.map((c) => (
                      <li
                        key={c.id}
                        role="option"
                        aria-selected={false}
                        className="combo-item"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => pick(c)}
                      >
                        <span className="combo-name">{c.name}</span>
                        <span className="combo-meta mono">{c.phone}</span>
                      </li>
                    ))}
                </ul>
              )}
            </>
          )}
        </div>

        <button type="button" className="btn" onClick={onNewClient}>
          <i className="bi bi-person-plus"></i> Client nou
        </button>
      </div>
    </section>
  )
}
