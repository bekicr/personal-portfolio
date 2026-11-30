import { useState } from 'react'
import { usePortfolio } from '../../../context/PortfolioContext'
import { uploadFile } from '../../../lib/api'

const EMPTY_PROJECT = {
  id: null,
  title: '',
  category: 'web',
  year: '2026',
  sample: false,
  description: '',
  image: '',
  video: '',
  tools: [],
  link: { label: 'Visit live site', url: '' },
  published: true,
}

export default function WorkPanel({ notify }) {
  const { workIntro, categories, projects, tools, updateKey } = usePortfolio()
  const [filter, setFilter] = useState('all')
  const [editing, setEditing] = useState(null)

  const visible = filter === 'all' ? projects : projects.filter((p) => p.category === filter)
  const sampleCount = projects.filter((p) => p.sample).length

  const saveIntro = (field, value) => {
    updateKey('workIntro', { ...workIntro, [field]: value })
  }

  const openNew = () => {
    setEditing({ ...EMPTY_PROJECT, id: Date.now() })
  }

  const openEdit = (project) => {
    setEditing({
      ...project,
      image: project.image || '',
      tools: [...(project.tools || [])],
      link: { ...(project.link || { label: 'Visit live site', url: '' }) },
    })
  }

  const saveProject = (event) => {
    event.preventDefault()
    if (!editing.title.trim()) return
    const exists = projects.some((p) => p.id === editing.id)
    const next = exists
      ? projects.map((p) => (p.id === editing.id ? editing : p))
      : [editing, ...projects]
    updateKey('projects', next)
    setEditing(null)
    notify(exists ? 'Project updated' : 'Project added')
  }

  const removeProject = (id) => {
    updateKey('projects', projects.filter((p) => p.id !== id))
    notify('Project deleted')
  }

  const removeAllSamples = () => {
    updateKey('projects', projects.filter((p) => !p.sample))
    notify('Sample projects removed')
  }

  const moveProject = (id, dir) => {
    const idx = projects.findIndex((p) => p.id === id)
    const target = idx + dir
    if (idx < 0 || target < 0 || target >= projects.length) return
    const copy = [...projects]
    ;[copy[idx], copy[target]] = [copy[target], copy[idx]]
    updateKey('projects', copy)
  }

  const toggleTool = (toolId) => {
    setEditing((prev) => {
      const has = prev.tools.includes(toolId)
      return { ...prev, tools: has ? prev.tools.filter((t) => t !== toolId) : [...prev.tools, toolId] }
    })
  }

  const handleUpload = async (file, patch) => {
    if (!file) return
    try {
      const url = await uploadFile(file)
      setEditing((p) => ({ ...p, ...patch(url) }))
    } catch (err) {
      notify(err.message || 'Upload failed')
    }
  }

  return (
    <>
      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Work Section Intro</h2>
            <p className="adm-help">Heading and subtitle displayed above the project grid.</p>
          </div>
        </div>
        <div className="adm-grid-3">
          <div className="adm-field">
            <label htmlFor="wk-kicker">Kicker</label>
            <input id="wk-kicker" value={workIntro.kicker} onChange={(e) => saveIntro('kicker', e.target.value)} />
          </div>
          <div className="adm-field">
            <label htmlFor="wk-light">Italic Word</label>
            <input id="wk-light" value={workIntro.light} onChange={(e) => saveIntro('light', e.target.value)} />
          </div>
          <div className="adm-field">
            <label htmlFor="wk-bold">Bold Headline</label>
            <input id="wk-bold" value={workIntro.bold} onChange={(e) => saveIntro('bold', e.target.value)} />
          </div>
          <div className="adm-field adm-field-full">
            <label htmlFor="wk-text">Intro Paragraph</label>
            <textarea id="wk-text" rows={2} value={workIntro.text} onChange={(e) => saveIntro('text', e.target.value)} />
          </div>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Projects ({projects.length})</h2>
            <p className="adm-help">Add, edit, reorder, or clear placeholder sample cards.</p>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {sampleCount > 0 && (
              <button type="button" className="adm-btn adm-btn-danger adm-btn-sm" onClick={removeAllSamples}>
                {`Clear all ${sampleCount} sample project${sampleCount > 1 ? 's' : ''}`}
              </button>
            )}
            <button type="button" className="adm-btn adm-btn-mint adm-btn-sm" onClick={openNew}>
              + Add Project
            </button>
          </div>
        </div>

        <div className="adm-filters">
          {categories.map((c) => {
            const count = c.id === 'all' ? projects.length : projects.filter((p) => p.category === c.id).length
            return (
              <button
                key={c.id}
                type="button"
                className={`adm-chip${filter === c.id ? ' is-active' : ''}`}
                onClick={() => setFilter(c.id)}
              >
                {c.label} ({count})
              </button>
            )
          })}
        </div>

        <div className="adm-proj-grid">
          {visible.map((p) => (
            <div key={p.id} className="adm-proj-card">
              <div className="adm-proj-img">
                {p.image ? <img src={p.image} alt={p.title} /> : <div className="adm-proj-img-empty">No cover image</div>}
                {p.sample && <span className="adm-sample-tag">SAMPLE</span>}
              </div>
              <div className="adm-proj-body">
                <span className="adm-proj-meta">
                  {p.category} · {p.year}
                  {p.published === false ? ' · Hidden' : ''}
                </span>
                <h3 className="adm-proj-title">{p.title}</h3>
                <p className="adm-help" style={{ margin: 0 }}>{p.description}</p>
                <div className="adm-proj-actions">
                  <button type="button" className="adm-btn adm-btn-line adm-btn-sm" onClick={() => openEdit(p)}>Edit</button>
                  <button type="button" className="adm-btn adm-btn-line adm-btn-sm" aria-label="Move up" onClick={() => moveProject(p.id, -1)}>&uarr;</button>
                  <button type="button" className="adm-btn adm-btn-line adm-btn-sm" aria-label="Move down" onClick={() => moveProject(p.id, 1)}>&darr;</button>
                  <button type="button" className="adm-btn adm-btn-danger adm-btn-sm" onClick={() => removeProject(p.id)}>Delete</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {editing && (
        <div className="adm-modal-bg" onClick={() => setEditing(null)}>
          <form className="adm-modal" onSubmit={saveProject} onClick={(e) => e.stopPropagation()}>
            <div className="adm-card-head">
              <h3>{projects.some((p) => p.id === editing.id) ? 'Edit Project' : 'New Project'}</h3>
              <button type="button" className="adm-btn adm-btn-line adm-btn-sm" onClick={() => setEditing(null)}>Close</button>
            </div>

            <div className="adm-grid-2">
              <div className="adm-field">
                <label htmlFor="ed-title">Project Title</label>
                <input
                  id="ed-title"
                  required
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                />
              </div>
              <div className="adm-field">
                <label htmlFor="ed-cat">Category</label>
                <select
                  id="ed-cat"
                  value={editing.category}
                  onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                >
                  {categories.filter((c) => c.id !== 'all').map((c) => (
                    <option key={c.id} value={c.id}>{c.label}</option>
                  ))}
                </select>
              </div>

              <div className="adm-field">
                <label htmlFor="ed-year">Year</label>
                <input id="ed-year" value={editing.year} onChange={(e) => setEditing({ ...editing, year: e.target.value })} />
              </div>

              <div className="adm-field">
                <label htmlFor="ed-published">Publish</label>
                <select
                  id="ed-published"
                  value={editing.published === false ? 'no' : 'yes'}
                  onChange={(e) => setEditing({ ...editing, published: e.target.value === 'yes' })}
                >
                  <option value="yes">Published</option>
                  <option value="no">Hidden</option>
                </select>
              </div>

              <div className="adm-field adm-field-full">
                <label htmlFor="ed-desc">Description</label>
                <textarea
                  id="ed-desc"
                  rows={3}
                  value={editing.description}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                />
              </div>

              <div className="adm-field adm-field-full">
                <label>Cover Image (4:3 recommended)</label>
                <div className="adm-upload-row">
                  {editing.image
                    ? <img src={editing.image} alt="" className="adm-thumb-sm" />
                    : <div className="adm-thumb-sm adm-thumb-empty">No cover</div>}
                  <input
                    type="text"
                    value={editing.image}
                    onChange={(e) => setEditing({ ...editing, image: e.target.value })}
                    style={{ flex: 1, minWidth: 180 }}
                  />
                  <label className="adm-btn adm-btn-line adm-btn-sm" style={{ cursor: 'pointer' }}>
                    Upload Image
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        handleUpload(file, (url) => ({ image: url, sample: false }))
                      }}
                    />
                  </label>
                </div>
              </div>

              <div className="adm-field adm-field-full">
                <label htmlFor="ed-video">Video URL or upload (optional)</label>
                <div className="adm-upload-row">
                  <input
                    id="ed-video"
                    placeholder="/assets/work/demo.mp4 or https://..."
                    value={editing.video?.startsWith('data:') ? 'Uploaded video preview' : (editing.video || '')}
                    onChange={(e) => setEditing({ ...editing, video: e.target.value })}
                    style={{ flex: 1, minWidth: 180 }}
                  />
                  <label className="adm-btn adm-btn-line adm-btn-sm" style={{ cursor: 'pointer' }}>
                    Upload Video
                    <input
                      type="file"
                      accept="video/mp4,video/webm,video/quicktime"
                      hidden
                      onChange={(e) => {
                        const file = e.target.files?.[0]
                        handleUpload(file, (url) => ({ video: url }))
                      }}
                    />
                  </label>
                </div>
              </div>

              <div className="adm-field">
                <label htmlFor="ed-link-lbl">Button Label</label>
                <input
                  id="ed-link-lbl"
                  value={editing.link?.label || ''}
                  onChange={(e) => setEditing({ ...editing, link: { ...editing.link, label: e.target.value } })}
                />
              </div>
              <div className="adm-field">
                <label htmlFor="ed-link-url">Project Link URL</label>
                <input
                  id="ed-link-url"
                  placeholder="https://..."
                  value={editing.link?.url || ''}
                  onChange={(e) => setEditing({ ...editing, link: { ...editing.link, url: e.target.value } })}
                />
              </div>

              <div className="adm-field adm-field-full">
                <label>Tools Used</label>
                <div className="adm-tool-picks">
                  {tools.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      className={`adm-tool-pick${editing.tools.includes(t.id) ? ' is-on' : ''}`}
                      onClick={() => toggleTool(t.id)}
                    >
                      <img src={t.icon} alt="" />
                      {t.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 22 }}>
              <button type="button" className="adm-btn adm-btn-line" onClick={() => setEditing(null)}>Cancel</button>
              <button type="submit" className="adm-btn adm-btn-mint">Save Project</button>
            </div>
          </form>
        </div>
      )}
    </>
  )
}
