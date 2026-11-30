import { usePortfolio } from '../../../context/PortfolioContext'
import { uploadFile } from '../../../lib/api'

export default function AboutPanel({ notify }) {
  const { about, updateKey } = usePortfolio()

  const saveField = (field, value) => {
    updateKey('about', { ...about, [field]: value })
  }

  const updateChip = (idx, patch) => {
    saveField('chips', about.chips.map((c, i) => (i === idx ? { ...c, ...patch } : c)))
  }

  const updateFact = (idx, patch) => {
    saveField('facts', about.facts.map((f, i) => (i === idx ? { ...f, ...patch } : f)))
  }

  const uploadPortrait = async (file) => {
    if (!file) return
    try {
      const url = await uploadFile(file)
      saveField('photo', url)
      notify('Portrait updated')
    } catch (err) {
      notify(err.message || 'Upload failed')
    }
  }

  const handleCvUpload = async (file) => {
    if (!file) return
    try {
      const url = await uploadFile(file)
      saveField('cvButton', { ...about.cvButton, href: url, filename: file.name })
      notify(`Updated CV to ${file.name}`)
    } catch (err) {
      notify(err.message || 'Upload failed')
    }
  }

  return (
    <>
      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>About Me Content</h2>
            <p className="adm-help">Edit headline, bio, portrait, and Download CV PDF.</p>
          </div>
          <button type="button" className="adm-btn adm-btn-mint adm-btn-sm" onClick={() => notify('About section saved to preview')}>
            Save Changes
          </button>
        </div>

        <div className="adm-grid-2">
          <div className="adm-field">
            <label htmlFor="ab-kicker">Kicker</label>
            <input id="ab-kicker" value={about.kicker} onChange={(e) => saveField('kicker', e.target.value)} />
          </div>
          <div className="adm-field">
            <label>Portrait &amp; CV PDF</label>
            <div className="adm-upload-row">
              <img src={about.photo} alt="" className="adm-thumb-sm" />
              <label className="adm-btn adm-btn-line adm-btn-sm" style={{ cursor: 'pointer' }}>
                Upload Portrait
                <input
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(e) => uploadPortrait(e.target.files?.[0])}
                />
              </label>
              <label className="adm-btn adm-btn-mint adm-btn-sm" style={{ cursor: 'pointer' }}>
                Upload CV (PDF)
                <input
                  type="file"
                  accept="application/pdf"
                  hidden
                  onChange={(e) => handleCvUpload(e.target.files?.[0])}
                />
              </label>
            </div>
            <span className="adm-help">Current CV: {about.cvButton.filename}</span>
          </div>

          <div className="adm-field adm-field-full">
            <label htmlFor="ab-intro">Lead Intro</label>
            <textarea id="ab-intro" rows={2} value={about.intro} onChange={(e) => saveField('intro', e.target.value)} />
          </div>

          {about.bio.map((paragraph, i) => (
            <div key={i} className="adm-field adm-field-full">
              <label htmlFor={`ab-bio-${i}`}>Bio Paragraph {i + 1}</label>
              <textarea
                id={`ab-bio-${i}`}
                rows={3}
                value={paragraph}
                onChange={(e) => saveField('bio', about.bio.map((b, j) => (j === i ? e.target.value : b)))}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <h3>Pillars (Build / Create / Connect)</h3>
        </div>
        <div className="adm-grid-3">
          {about.chips.map((c, i) => (
            <div key={i} className="adm-row-item" style={{ marginTop: 0 }}>
              <div className="adm-field" style={{ marginBottom: 10 }}>
                <label>Title</label>
                <input value={c.word} onChange={(e) => updateChip(i, { word: e.target.value })} />
              </div>
              <div className="adm-field">
                <label>Text</label>
                <textarea rows={2} value={c.text} onChange={(e) => updateChip(i, { text: e.target.value })} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <h3>Quick Facts Card</h3>
        </div>
        <div className="adm-grid-2">
          {about.facts.map((f, i) => (
            <div key={i} className="adm-row-item" style={{ marginTop: 0 }}>
              <div className="adm-field" style={{ marginBottom: 10 }}>
                <label>Label</label>
                <input value={f.label} onChange={(e) => updateFact(i, { label: e.target.value })} />
              </div>
              <div className="adm-field">
                <label>Value</label>
                <input value={f.value} onChange={(e) => updateFact(i, { value: e.target.value })} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
