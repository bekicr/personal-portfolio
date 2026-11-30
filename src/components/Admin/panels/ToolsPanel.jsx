import { useState } from 'react'
import { usePortfolio } from '../../../context/PortfolioContext'
import { uploadFile } from '../../../lib/api'

export default function ToolsPanel({ notify }) {
  const { toolsIntro, tools, updateKey } = usePortfolio()
  const [newTool, setNewTool] = useState({ name: '', use: '', ring: 'inner', icon: '/assets/icons/react.png' })

  const saveIntro = (field, value) => {
    updateKey('toolsIntro', { ...toolsIntro, [field]: value })
  }

  const updateTool = (id, patch) => {
    updateKey('tools', tools.map((t) => (t.id === id ? { ...t, ...patch } : t)))
  }

  const deleteTool = (id) => {
    updateKey('tools', tools.filter((t) => t.id !== id))
    notify('Tool removed')
  }

  const addTool = (event) => {
    event.preventDefault()
    if (!newTool.name.trim() || !newTool.use.trim()) return
    const id = newTool.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now().toString().slice(-3)
    updateKey('tools', [...tools, { ...newTool, id }])
    setNewTool({ name: '', use: '', ring: 'inner', icon: '/assets/icons/react.png' })
    notify('Tool added to orbit')
  }

  const uploadNewToolIcon = async (file) => {
    if (!file) return
    try {
      const url = await uploadFile(file)
      setNewTool((t) => ({ ...t, icon: url }))
    } catch (err) {
      notify(err.message || 'Upload failed')
    }
  }

  return (
    <>
      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Tools Section Copy</h2>
            <p className="adm-help">Text next to the rotating orbit and inside the glowing center core.</p>
          </div>
        </div>
        <div className="adm-grid-3">
          <div className="adm-field">
            <label htmlFor="tl-kicker">Kicker</label>
            <input id="tl-kicker" value={toolsIntro.kicker} onChange={(e) => saveIntro('kicker', e.target.value)} />
          </div>
          <div className="adm-field">
            <label htmlFor="tl-light">Italic Word</label>
            <input id="tl-light" value={toolsIntro.light} onChange={(e) => saveIntro('light', e.target.value)} />
          </div>
          <div className="adm-field">
            <label htmlFor="tl-bold">Bold Word</label>
            <input id="tl-bold" value={toolsIntro.bold} onChange={(e) => saveIntro('bold', e.target.value)} />
          </div>
          <div className="adm-field">
            <label htmlFor="tl-core">Core Label (2 words)</label>
            <input
              id="tl-core"
              value={toolsIntro.core.join(' ')}
              onChange={(e) => {
                const parts = e.target.value.split(' ')
                saveIntro('core', [parts[0] || '', parts.slice(1).join(' ')])
              }}
            />
          </div>
          <div className="adm-field" style={{ gridColumn: 'span 2' }}>
            <label htmlFor="tl-text">Description</label>
            <input id="tl-text" value={toolsIntro.text} onChange={(e) => saveIntro('text', e.target.value)} />
          </div>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Add New Tool</h2>
            <p className="adm-help">Assign to the Inner (code) or Outer (creative) orbit ring.</p>
          </div>
        </div>
        <form onSubmit={addTool} className="adm-grid-3" style={{ alignItems: 'end' }}>
          <div className="adm-field">
            <label htmlFor="nt-name">Tool Name</label>
            <input
              id="nt-name"
              placeholder="e.g. Figma"
              value={newTool.name}
              onChange={(e) => setNewTool({ ...newTool, name: e.target.value })}
              required
            />
          </div>
          <div className="adm-field">
            <label htmlFor="nt-use">Tooltip Label</label>
            <input
              id="nt-use"
              placeholder="e.g. UI/UX & prototypes"
              value={newTool.use}
              onChange={(e) => setNewTool({ ...newTool, use: e.target.value })}
              required
            />
          </div>
          <div className="adm-field">
            <label htmlFor="nt-ring">Orbit Ring</label>
            <select
              id="nt-ring"
              value={newTool.ring}
              onChange={(e) => setNewTool({ ...newTool, ring: e.target.value })}
            >
              <option value="inner">Inner Ring</option>
              <option value="outer">Outer Ring</option>
            </select>
          </div>
          <div className="adm-field adm-field-full">
            <div className="adm-upload-row">
              <img src={newTool.icon} alt="" className="adm-thumb-icon" />
              <label className="adm-btn adm-btn-line adm-btn-sm" style={{ cursor: 'pointer' }}>
                Upload Icon PNG
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => uploadNewToolIcon(e.target.files?.[0])}
                />
              </label>
              <button type="submit" className="adm-btn adm-btn-mint adm-btn-sm">+ Add to Orbit</button>
            </div>
          </div>
        </form>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <h2>Orbit Tools ({tools.length})</h2>
        </div>
        {tools.map((t) => (
          <div key={t.id} className="adm-row-item">
            <div className="adm-grid-3" style={{ alignItems: 'center' }}>
              <div className="adm-upload-row">
                <img src={t.icon} alt="" className="adm-thumb-icon" />
                <div className="adm-field" style={{ flex: 1 }}>
                  <label>Name</label>
                  <input value={t.name} onChange={(e) => updateTool(t.id, { name: e.target.value })} />
                </div>
              </div>
              <div className="adm-field">
                <label>Hover Tooltip Text</label>
                <input value={t.use} onChange={(e) => updateTool(t.id, { use: e.target.value })} />
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'end' }}>
                <div className="adm-field" style={{ flex: 1 }}>
                  <label>Ring</label>
                  <select value={t.ring} onChange={(e) => updateTool(t.id, { ring: e.target.value })}>
                    <option value="inner">Inner</option>
                    <option value="outer">Outer</option>
                  </select>
                </div>
                <button type="button" className="adm-btn adm-btn-danger adm-btn-sm" onClick={() => deleteTool(t.id)}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
