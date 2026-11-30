import { usePortfolio } from '../../../context/PortfolioContext'
import { uploadFile } from '../../../lib/api'

export default function ServicesPanel({ notify }) {
  const { servicesIntro, services, tools, updateKey } = usePortfolio()

  const updateIntro = (field, value) => {
    updateKey('servicesIntro', { ...servicesIntro, [field]: value })
  }

  const updateCard = (index, patch) => {
    updateKey('services', services.map((s, i) => (i === index ? { ...s, ...patch } : s)))
  }

  const toggleCardIcon = (index, iconId) => {
    const current = services[index].icons || []
    const next = current.includes(iconId) ? current.filter((x) => x !== iconId) : [...current, iconId]
    updateCard(index, { icons: next })
  }

  const uploadCardImage = async (index, file) => {
    if (!file) return
    try {
      const url = await uploadFile(file)
      updateCard(index, { image: url })
    } catch (err) {
      notify(err.message || 'Upload failed')
    }
  }

  return (
    <>
      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Services Intro &amp; Stickers</h2>
            <p className="adm-help">Edit headline, speech-bubble stickers, description, and CTA button.</p>
          </div>
          <button type="button" className="adm-btn adm-btn-mint adm-btn-sm" onClick={() => notify('Services saved to preview')}>
            Save Changes
          </button>
        </div>

        <div className="adm-grid-3">
          <div className="adm-field">
            <label htmlFor="sv-kicker">Kicker</label>
            <input id="sv-kicker" value={servicesIntro.kicker} onChange={(e) => updateIntro('kicker', e.target.value)} />
          </div>
          <div className="adm-field">
            <label htmlFor="sv-light">Italic Word</label>
            <input id="sv-light" value={servicesIntro.lineLight} onChange={(e) => updateIntro('lineLight', e.target.value)} />
          </div>
          <div className="adm-field">
            <label htmlFor="sv-bold">Bold Word</label>
            <input id="sv-bold" value={servicesIntro.lineBold} onChange={(e) => updateIntro('lineBold', e.target.value)} />
          </div>
          <div className="adm-field">
            <label htmlFor="sv-sl">Left Sticker</label>
            <input id="sv-sl" value={servicesIntro.stickerLeft} onChange={(e) => updateIntro('stickerLeft', e.target.value)} />
          </div>
          <div className="adm-field">
            <label htmlFor="sv-sr">Right Sticker</label>
            <input id="sv-sr" value={servicesIntro.stickerRight} onChange={(e) => updateIntro('stickerRight', e.target.value)} />
          </div>
          <div className="adm-field">
            <label htmlFor="sv-cta">CTA Label</label>
            <input id="sv-cta" value={servicesIntro.ctaLabel} onChange={(e) => updateIntro('ctaLabel', e.target.value)} />
          </div>
          <div className="adm-field adm-field-full">
            <label htmlFor="sv-desc">Description</label>
            <textarea id="sv-desc" rows={2} value={servicesIntro.description} onChange={(e) => updateIntro('description', e.target.value)} />
          </div>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Service Cards ({services.length})</h2>
            <p className="adm-help">Edit each fanned service card, background image, and tool icons or chips.</p>
          </div>
        </div>

        {services.map((s, idx) => (
          <div key={s.id} className="adm-row-item">
            <div className="adm-grid-2">
              <div className="adm-field">
                <label>Card {s.number} Title (comma separated lines)</label>
                <input
                  value={s.titleLines.join(', ')}
                  onChange={(e) => updateCard(idx, { titleLines: e.target.value.split(',').map((v) => v.trim()).filter(Boolean) })}
                />
              </div>
              <div className="adm-field">
                <label>Tagline</label>
                <input value={s.tagline} onChange={(e) => updateCard(idx, { tagline: e.target.value })} />
              </div>
              <div className="adm-field">
                <label>Card Background Image</label>
                <div className="adm-upload-row">
                  <img src={s.image} alt="" className="adm-thumb-sm" />
                  <label className="adm-btn adm-btn-line adm-btn-sm" style={{ cursor: 'pointer' }}>
                    Change Image
                    <input
                      type="file"
                      accept="image/*"
                      hidden
                      onChange={(e) => uploadCardImage(idx, e.target.files?.[0])}
                    />
                  </label>
                </div>
              </div>
              <div className="adm-field">
                <label>Tags (shown if no icons selected, comma separated)</label>
                <input
                  value={(s.tags || []).join(', ')}
                  onChange={(e) => updateCard(idx, { tags: e.target.value.split(',').map((v) => v.trim()).filter(Boolean) })}
                />
              </div>
              <div className="adm-field adm-field-full">
                <label>Card Icons</label>
                <div className="adm-tool-picks">
                  {tools.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      className={`adm-tool-pick${s.icons.includes(t.id) ? ' is-on' : ''}`}
                      onClick={() => toggleCardIcon(idx, t.id)}
                    >
                      <img src={t.icon} alt="" />
                      {t.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
