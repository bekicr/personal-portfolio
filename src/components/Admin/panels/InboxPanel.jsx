import { useEffect, useState } from 'react'
import { usePortfolio } from '../../../context/PortfolioContext'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'unread', label: 'Unread' },
  { id: 'read', label: 'Read' },
  { id: 'replied', label: 'Replied' },
]

export default function InboxPanel({ notify }) {
  const { messages, updateMessageStatus, deleteMessage } = usePortfolio()
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState(messages[0]?.id || null)

  const filtered = messages.filter((m) => {
    if (filter !== 'all' && m.status !== filter) return false
    if (!query.trim()) return true
    const q = query.toLowerCase()
    return (
      m.name.toLowerCase().includes(q) ||
      m.email.toLowerCase().includes(q) ||
      m.need.toLowerCase().includes(q) ||
      m.message.toLowerCase().includes(q)
    )
  })

  useEffect(() => {
    if (!filtered.some((m) => m.id === selectedId)) {
      setSelectedId(filtered[0]?.id || null)
    }
  }, [filtered, selectedId])

  const selected = filtered.find((m) => m.id === selectedId) || null
  const countBy = (id) => (id === 'all' ? messages.length : messages.filter((m) => m.status === id).length)

  const handleSelect = (msg) => {
    setSelectedId(msg.id)
    if (msg.status === 'unread') updateMessageStatus(msg.id, 'read')
  }

  const handleDelete = (id) => {
    deleteMessage(id)
    notify('Message deleted')
  }

  return (
    <div className="adm-card">
      <div className="adm-card-head">
        <div>
          <h2>Contact Inbox</h2>
          <p className="adm-help">Messages submitted from the Contact form appear here immediately.</p>
        </div>
        <input
          type="search"
          aria-label="Search messages"
          placeholder="Search name, email or topic..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            width: 'min(260px, 100%)',
            borderRadius: 999,
            border: '1px solid var(--border)',
            background: 'rgba(1,1,13,0.65)',
            color: '#fff',
            padding: '9px 14px',
            fontSize: 13,
          }}
        />
      </div>

      <div className="adm-filters">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`adm-chip${filter === f.id ? ' is-active' : ''}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label} ({countBy(f.id)})
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="adm-help">No messages match this filter.</p>
      ) : (
        <div className="adm-inbox">
          <div className="adm-msg-list">
            {filtered.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`adm-msg-item${selected?.id === m.id ? ' is-selected' : ''}`}
                onClick={() => handleSelect(m)}
              >
                <div className="adm-msg-top">
                  <span className="adm-msg-name">{m.name}</span>
                  <span className={`adm-status adm-status-${m.status}`}>{m.status}</span>
                </div>
                <div className="adm-msg-sub">{m.need} · {new Date(m.createdAt).toLocaleDateString()}</div>
                <div className="adm-msg-preview">{m.message}</div>
              </button>
            ))}
          </div>

          {selected && (
            <div className="adm-msg-detail">
              <div className="adm-card-head" style={{ marginBottom: 0 }}>
                <div>
                  <span className="adm-kicker" style={{ marginBottom: 4 }}>{selected.need}</span>
                  <h3>{selected.name}</h3>
                </div>
                <span className={`adm-status adm-status-${selected.status}`}>{selected.status}</span>
              </div>

              <div className="adm-grid-2" style={{ gap: 10, fontSize: 13.5 }}>
                <div>
                  <span className="adm-help">Email: </span>
                  <a href={`mailto:${selected.email}`} style={{ color: 'var(--mint)' }}>{selected.email}</a>
                </div>
                <div>
                  <span className="adm-help">Phone: </span>
                  <span>{selected.phone || 'Not provided'}</span>
                </div>
              </div>

              <div className="adm-msg-body">{selected.message}</div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <a
                  className="adm-btn adm-btn-mint adm-btn-sm"
                  href={`mailto:${selected.email}?subject=${encodeURIComponent(`Re: ${selected.need} inquiry`)}`}
                  onClick={() => updateMessageStatus(selected.id, 'replied')}
                >
                  Reply via Email &#8599;
                </a>
                {selected.phone && (
                  <a
                    className="adm-btn adm-btn-line adm-btn-sm"
                    href={`https://wa.me/${selected.phone.replace(/[^0-9]/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp &#8599;
                  </a>
                )}
                {selected.status !== 'replied' && (
                  <button
                    type="button"
                    className="adm-btn adm-btn-line adm-btn-sm"
                    onClick={() => {
                      updateMessageStatus(selected.id, 'replied')
                      notify('Marked as replied')
                    }}
                  >
                    Mark Replied
                  </button>
                )}
                {selected.status === 'read' && (
                  <button
                    type="button"
                    className="adm-btn adm-btn-line adm-btn-sm"
                    onClick={() => updateMessageStatus(selected.id, 'unread')}
                  >
                    Mark Unread
                  </button>
                )}
                <button
                  type="button"
                  className="adm-btn adm-btn-danger adm-btn-sm"
                  onClick={() => handleDelete(selected.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
