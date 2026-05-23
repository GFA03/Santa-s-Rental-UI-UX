import { useState } from 'react'
import { api } from '../api'

export default function NewClientForm({ onCreated, onCancel }) {
  const [name, setName] = useState('')
  const [cnp, setCnp] = useState('')
  const [phone, setPhone] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  const canSubmit = name.trim().length > 1 && !submitting

  async function onSubmit(e) {
    e.preventDefault()
    if (!canSubmit) return
    setSubmitting(true)
    setError(null)
    try {
      const created = await api.createClient({ name, cnp, phone })
      onCreated?.(created)
    } catch (err) {
      setError(err.message || 'A apărut o eroare')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form className="form-stack" onSubmit={onSubmit}>
      <div className="field">
        <label className="label" htmlFor="nc-name">
          Nume <span className="req">*</span>
        </label>
        <input
          id="nc-name"
          className="input"
          autoComplete="off"
          placeholder="ex. Familia Popescu"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div className="field">
        <label className="label" htmlFor="nc-cnp">CNP / Act</label>
        <input
          id="nc-cnp"
          className="input mono"
          autoComplete="off"
          placeholder="13 cifre"
          inputMode="numeric"
          pattern="[0-9]*"
          value={cnp}
          onChange={(e) => setCnp(e.target.value.replace(/[^0-9]/g, '').slice(0, 13))}
        />
      </div>
      <div className="field">
        <label className="label" htmlFor="nc-phone">Telefon</label>
        <input
          id="nc-phone"
          className="input"
          autoComplete="off"
          placeholder="+40 7XX XXX XXX"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </div>

      {error && <div className="form-error">{error}</div>}

      <div className="form-actions">
        <button type="button" className="btn" onClick={onCancel} disabled={submitting}>
          Renunță
        </button>
        <button type="submit" className="btn btn-primary" disabled={!canSubmit}>
          {submitting ? 'Se salvează...' : 'Adaugă client'}
        </button>
      </div>
    </form>
  )
}
