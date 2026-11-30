import { useState } from 'react'
import { usePortfolio } from '../../../context/PortfolioContext'

export default function SettingsPanel({ notify }) {
  const {
    profile,
    hero,
    contactIntro,
    contactChannels,
    socialLinks,
    contactForm,
    footerData,
    updateKey,
    updatePatch,
    changePassword,
  } = usePortfolio()

  const [newPass, setNewPass] = useState('')
  const [savingPass, setSavingPass] = useState(false)

  const channelHref = (id, value) => {
    if (id === 'email') return `mailto:${value.trim()}`
    if (id === 'phone') return `tel:${value.replace(/[^\d+]/g, '')}`
    if (id === 'telegram') return `https://t.me/${value.trim().replace(/^@/, '')}`
    if (id === 'whatsapp') return `https://wa.me/${value.replace(/\D/g, '')}`
    return value
  }

  const updateChannel = (id, value) => {
    const contactChannelsNext = contactChannels.map((c) => (
      c.id === id ? { ...c, value, href: channelHref(id, value) } : c
    ))
    const email = contactChannelsNext.find((c) => c.id === 'email')
    updatePatch({
      contactChannels: contactChannelsNext,
      profile: email ? { ...profile, email: email.value } : profile,
    })
  }

  const updateSocial = (id, url) => {
    updateKey('socialLinks', socialLinks.map((s) => (s.id === id ? { ...s, url } : s)))
  }

  const handlePasswordChange = async (event) => {
    event.preventDefault()
    if (newPass.trim().length < 6) {
      notify('Use at least 6 characters')
      return
    }
    setSavingPass(true)
    try {
      await changePassword(newPass.trim())
      setNewPass('')
      notify('Password updated in database')
    } catch (err) {
      notify(err.message || 'Could not update password')
    } finally {
      setSavingPass(false)
    }
  }

  return (
    <>
      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Hero &amp; Profile</h2>
            <p className="adm-help">Controls the top Hero section and Navbar identity.</p>
          </div>
          <button type="button" className="adm-btn adm-btn-mint adm-btn-sm" onClick={() => notify('Hero settings saved')}>
            Save Changes
          </button>
        </div>
        <div className="adm-grid-2">
          <div className="adm-field">
            <label htmlFor="st-name">Brand First Name</label>
            <input id="st-name" value={profile.firstName} onChange={(e) => updateKey('profile', { ...profile, firstName: e.target.value })} />
          </div>
          <div className="adm-field">
            <label htmlFor="st-status">Availability Status</label>
            <input
              id="st-status"
              value={profile.status}
              onChange={(e) => {
                const status = e.target.value
                updatePatch({
                  profile: { ...profile, status },
                  hero: { ...hero, strip: [hero.strip[0], status.toUpperCase(), hero.strip[2]] },
                })
              }}
            />
          </div>
          <div className="adm-field">
            <label htmlFor="st-kicker">Hero Kicker</label>
            <input id="st-kicker" value={hero.kicker} onChange={(e) => updateKey('hero', { ...hero, kicker: e.target.value })} />
          </div>
          <div className="adm-field">
            <label htmlFor="st-cta">Hero CTA Label</label>
            <input id="st-cta" value={hero.cta.label} onChange={(e) => updateKey('hero', { ...hero, cta: { ...hero.cta, label: e.target.value } })} />
          </div>
          <div className="adm-field">
            <label htmlFor="st-left-big">Left headline</label>
            <input
              id="st-left-big"
              value={hero.headlineLeft.big}
              onChange={(e) => updateKey('hero', { ...hero, headlineLeft: { ...hero.headlineLeft, big: e.target.value } })}
            />
          </div>
          <div className="adm-field">
            <label htmlFor="st-left-italic">Left italic</label>
            <input
              id="st-left-italic"
              value={hero.headlineLeft.italic}
              onChange={(e) => updateKey('hero', { ...hero, headlineLeft: { ...hero.headlineLeft, italic: e.target.value } })}
            />
          </div>
          <div className="adm-field">
            <label htmlFor="st-right-big">Right headline</label>
            <input
              id="st-right-big"
              value={hero.headlineRight.big}
              onChange={(e) => updateKey('hero', { ...hero, headlineRight: { ...hero.headlineRight, big: e.target.value } })}
            />
          </div>
          <div className="adm-field">
            <label htmlFor="st-right-italic">Right italic</label>
            <input
              id="st-right-italic"
              value={hero.headlineRight.italic}
              onChange={(e) => updateKey('hero', { ...hero, headlineRight: { ...hero.headlineRight, italic: e.target.value } })}
            />
          </div>
          <div className="adm-field adm-field-full">
            <label htmlFor="st-bio">Hero Paragraph</label>
            <textarea id="st-bio" rows={2} value={hero.paragraph} onChange={(e) => updateKey('hero', { ...hero, paragraph: e.target.value })} />
          </div>
          <div className="adm-field adm-field-full">
            <label htmlFor="st-services">Service list (one per line)</label>
            <textarea
              id="st-services"
              rows={4}
              value={hero.serviceList.join('\n')}
              onChange={(e) => updateKey('hero', { ...hero, serviceList: e.target.value.split('\n') })}
            />
          </div>
          <div className="adm-field">
            <label htmlFor="st-strip-0">Bottom strip — location</label>
            <input
              id="st-strip-0"
              value={hero.strip[0]}
              onChange={(e) => updateKey('hero', { ...hero, strip: [e.target.value, hero.strip[1], hero.strip[2]] })}
            />
          </div>
          <div className="adm-field">
            <label htmlFor="st-strip-2">Bottom strip — year</label>
            <input
              id="st-strip-2"
              value={hero.strip[2]}
              onChange={(e) => updateKey('hero', { ...hero, strip: [hero.strip[0], hero.strip[1], e.target.value] })}
            />
          </div>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Contact, Channels &amp; Socials</h2>
            <p className="adm-help">Displayed in the Contact section and Footer.</p>
          </div>
        </div>
        <div className="adm-grid-2">
          <div className="adm-field">
            <label htmlFor="ct-kicker">Section Kicker</label>
            <input id="ct-kicker" value={contactIntro.kicker} onChange={(e) => updateKey('contactIntro', { ...contactIntro, kicker: e.target.value })} />
          </div>
          <div className="adm-field">
            <label htmlFor="ct-light">Italic headline</label>
            <input id="ct-light" value={contactIntro.light} onChange={(e) => updateKey('contactIntro', { ...contactIntro, light: e.target.value })} />
          </div>
          <div className="adm-field">
            <label htmlFor="ct-bold">Bold headline</label>
            <input id="ct-bold" value={contactIntro.bold} onChange={(e) => updateKey('contactIntro', { ...contactIntro, bold: e.target.value })} />
          </div>
          <div className="adm-field adm-field-full">
            <label htmlFor="ct-text">Intro</label>
            <textarea id="ct-text" rows={2} value={contactIntro.text} onChange={(e) => updateKey('contactIntro', { ...contactIntro, text: e.target.value })} />
          </div>
          <div className="adm-field">
            <label htmlFor="ct-success">Form Success Message</label>
            <input id="ct-success" value={contactForm.successText} onChange={(e) => updateKey('contactForm', { ...contactForm, successText: e.target.value })} />
          </div>

          {contactChannels.map((c) => (
            <div key={c.id} className="adm-field">
              <label>{c.label}</label>
              <input value={c.value} onChange={(e) => updateChannel(c.id, e.target.value)} />
            </div>
          ))}

          {socialLinks.map((s) => (
            <div key={s.id} className="adm-field">
              <label>{s.label} URL</label>
              <input value={s.url} onChange={(e) => updateSocial(s.id, e.target.value)} />
            </div>
          ))}

          <div className="adm-field">
            <label htmlFor="ft-tag">Footer Tagline</label>
            <input id="ft-tag" value={footerData.tagline} onChange={(e) => updateKey('footerData', { ...footerData, tagline: e.target.value })} />
          </div>
          <div className="adm-field">
            <label htmlFor="ft-copy">Footer Copyright</label>
            <input id="ft-copy" value={footerData.copyright} onChange={(e) => updateKey('footerData', { ...footerData, copyright: e.target.value })} />
          </div>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <div>
            <h2>Admin Password</h2>
            <p className="adm-help">Updates your hashed password in the MySQL <code>admin_users</code> table.</p>
          </div>
        </div>
        <form onSubmit={handlePasswordChange} style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'end' }}>
          <div className="adm-field" style={{ flex: '1 1 240px' }}>
            <label htmlFor="adm-new-pw">New Password</label>
            <input
              id="adm-new-pw"
              type="password"
              placeholder="Minimum 6 characters"
              value={newPass}
              onChange={(e) => setNewPass(e.target.value)}
            />
          </div>
          <button type="submit" className="adm-btn adm-btn-mint" disabled={savingPass}>
            {savingPass ? 'Updating…' : 'Update Password'}
          </button>
        </form>
      </div>
    </>
  )
}
