import { useEffect, useState } from 'react'
import { api } from '../api'
import { useApi } from '../hooks/useApi'
import Spinner from './Spinner.jsx'
import EmptyState from './EmptyState.jsx'
import { EquipmentStatusPill } from './StatusPill.jsx'

export default function EquipmentCard({
  selected,
  onToggle,
  rentStart,
  rentEnd,
  onRentStartChange,
  onRentEndChange,
}) {
  const [category, setCategory] = useState('all')
  const [size, setSize] = useState('all')
  const [stateFilter, setStateFilter] = useState('available')

  const { data: categories } = useApi(() => api.getCategories(), [])
  const { data: sizes } = useApi(
    () => api.getSizes(category === 'all' ? undefined : category),
    [category],
  )
  const { data: equipment, loading } = useApi(
    () =>
      api.getEquipment({
        category: category === 'all' ? undefined : category,
        size: size === 'all' ? undefined : size,
        state: stateFilter,
      }),
    [category, size, stateFilter],
  )

  // reset size when category changes if previous size is invalid
  useEffect(() => {
    if (size === 'all') return
    if (sizes && !sizes.includes(size)) setSize('all')
  }, [size, sizes])

  return (
    <section className="card" aria-label="Echipament">
      <div className="card-head">
        <div className="icon-wrap"><i className="bi bi-snow2"></i></div>
        <div className="title">Echipament</div>
        <span className="pill pill-opt">Opțional</span>
        <div className="counter">
          {selected.length === 0
            ? 'niciun articol selectat'
            : `${selected.length} ${selected.length === 1 ? 'articol selectat' : 'articole selectate'}`}
        </div>
      </div>

      <div className="filter-row">
        <div className="field">
          <span className="label" id="lbl-categ">Categorie</span>
          <select
            className="select"
            aria-labelledby="lbl-categ"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">Toate</option>
            {categories?.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <div className="field">
          <span className="label" id="lbl-size">Mărime</span>
          <select
            className="select"
            aria-labelledby="lbl-size"
            value={size}
            onChange={(e) => setSize(e.target.value)}
          >
            <option value="all">Toate</option>
            {sizes?.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="field">
          <span className="label" id="lbl-state">Stare</span>
          <select
            className={`select${stateFilter === 'available' ? ' ok-text' : ''}`}
            aria-labelledby="lbl-state"
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
          >
            <option value="all">Toate</option>
            <option value="available">Disponibil</option>
            <option value="reserved">Rezervat</option>
            <option value="unavailable">Indisponibil</option>
            <option value="maintenance">Mentenanță</option>
          </select>
        </div>
        <div className="filter-btn-wrap">
          <button
            type="button"
            className="btn"
            onClick={() => {
              setCategory('all')
              setSize('all')
              setStateFilter('available')
            }}
            title="Resetează filtre"
          >
            <i className="bi bi-x-circle"></i> Resetează
          </button>
        </div>
      </div>

      {loading && !equipment ? (
        <Spinner label="Se încarcă echipamentul..." />
      ) : !equipment || equipment.length === 0 ? (
        <EmptyState
          icon="bi-snow"
          title="Niciun echipament potrivit"
          description="Schimbă criteriile de filtrare."
        />
      ) : (
        <div className="eq-table-wrap">
          <table className="eq-table">
            <thead>
              <tr>
                <th className="col-code">Cod</th>
                <th>Articol</th>
                <th className="col-size">Mărime</th>
                <th className="col-price">Preț / zi</th>
                <th className="col-status">Stare</th>
                <th className="col-action"></th>
              </tr>
            </thead>
            <tbody>
              {equipment.map((item) => {
                const isDisabled = item.state !== 'available'
                const isSelected = !isDisabled && selected.includes(item.code)
                return (
                  <tr
                    key={item.code}
                    className={isDisabled ? 'disabled' : isSelected ? 'selected' : ''}
                  >
                    <td className="mono">{item.code}</td>
                    <td>{item.name}</td>
                    <td>{item.size}</td>
                    <td className="mono">{item.dailyPrice} lei</td>
                    <td>
                      <EquipmentStatusPill
                        state={item.state}
                        override={isSelected ? 'Selectat' : undefined}
                      />
                    </td>
                    <td className="col-action">
                      {isDisabled ? null : (
                        <button
                          type="button"
                          className={`row-action ${isSelected ? 'added' : 'add'}`}
                          aria-label={isSelected ? 'Elimină' : 'Adaugă'}
                          onClick={() => onToggle(item.code)}
                        >
                          <i className={`bi ${isSelected ? 'bi-check-lg' : 'bi-plus-lg'}`}></i>
                        </button>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="date-row">
        <label className="date-picker">
          <i className="bi bi-calendar3"></i>
          <span className="dp-label">Început închiriere</span>
          <input
            type="datetime-local"
            className="dp-input mono"
            value={rentStart}
            onChange={(e) => onRentStartChange(e.target.value)}
          />
        </label>
        <label className="date-picker">
          <i className="bi bi-calendar3"></i>
          <span className="dp-label">Returnare</span>
          <input
            type="datetime-local"
            className="dp-input mono"
            value={rentEnd}
            onChange={(e) => onRentEndChange(e.target.value)}
          />
        </label>
      </div>
    </section>
  )
}
