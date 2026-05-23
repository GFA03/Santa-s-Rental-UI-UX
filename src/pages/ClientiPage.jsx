import { useState } from 'react'
import TopBar from '../components/TopBar.jsx'
import Sidebar from '../components/Sidebar.jsx'
import Spinner from '../components/Spinner.jsx'
import EmptyState from '../components/EmptyState.jsx'
import { api } from '../api'
import { useApi } from '../hooks/useApi'
import { useDebounced } from '../hooks/useDebounced'

import { NAV } from '../nav.js'

function initials(name) {
  return name.split(' ').slice(0, 2).map((n) => n[0]).join('')
}

export default function ClientiPage() {
  const [query, setQuery] = useState('')
  const debounced = useDebounced(query, 250)

  const { data: clients, loading } = useApi(
    () => api.searchClients(debounced),
    [debounced],
  )

  return (
    <div className="shell">
      <TopBar location="Toate locațiile" userName="Andrei T." userRole="Administrator" avatarText="AT" avatarTone="info" />
      <div className="body">
        <Sidebar items={NAV} active="clienti" />
        <main className="main">

          <div className="gx-page-head">
            <div>
              <div className="crumbs">Clienți · Predeal</div>
              <h1>Clienți</h1>
            </div>
            <div className="actions">
              <button className="btn"><i className="bi bi-download"></i> Export CSV</button>
              <button className="btn btn-primary"><i className="bi bi-plus-lg"></i> Adaugă client</button>
            </div>
          </div>

          <div className="card" style={{ padding: 0 }}>
            <div style={{ padding: '16px 16px 0' }}>
              <div className="gx-toolbar">
                <div className="gx-toolbar-left">
                  <div className="gx-search">
                    <i className="bi bi-search"></i>
                    <input
                      placeholder="Caută după nume, telefon sau CNP"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>

            {loading && !clients ? (
              <Spinner label="Se încarcă clienții..." />
            ) : !clients || clients.length === 0 ? (
              <EmptyState icon="bi-people" title="Niciun client găsit" description="Încearcă un alt termen de căutare." />
            ) : (
              <div style={{ padding: '0 8px 8px' }}>
                <table className="gx-table">
                  <thead>
                    <tr>
                      <th style={{ width: 42 }}></th>
                      <th>Client</th>
                      <th>Telefon</th>
                      <th>CNP</th>
                      <th style={{ width: 36 }}></th>
                    </tr>
                  </thead>
                  <tbody>
                    {clients.map((c) => (
                      <tr key={c.id}>
                        <td>
                          <div className="gx-avatar" style={{ background: 'var(--bg)', color: 'var(--text)', border: '1px solid var(--border)' }}>
                            {initials(c.name)}
                          </div>
                        </td>
                        <td style={{ fontWeight: 500 }}>{c.name}</td>
                        <td className="mono">{c.phone}</td>
                        <td className="mono" style={{ color: 'var(--text-2)' }}>{c.cnp}</td>
                        <td>
                          <i className="bi bi-three-dots" style={{ color: 'var(--text-2)' }}></i>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </main>
      </div>
    </div>
  )
}
