/**
 * All editable site content lives here.
 * Change the copy, links and lists in this file — no component edits required.
 */

export const profile = {
  name: 'Bereket Hailu',
  firstName: 'Bereket',
  role: 'Website Developer & Digital Marketer',
  location: 'Addis Ababa, Ethiopia',
  status: 'Available for projects',
  email: 'berekethailu26@gmail.com',
  bio: 'I build fast, beautiful websites, then create the videos, graphics and scripts that help them get seen.',
}

export const navLinks = [
  { label: 'WORK', href: '#work' },
  { label: 'SERVICES', href: '#services' },
  { label: 'TOOLS', href: '#tools' },
  { label: 'ABOUT', href: '#about' },
  { label: 'CONTACT', href: '#contact' },
]

export const hero = {
  headlineLeft: { big: 'BUILD', italic: 'websites' },
  headlineRight: { big: 'GROW', italic: 'brands' },
  kicker: 'WEBSITE DEVELOPER & DIGITAL MARKETER',
  paragraph: profile.bio,
  cta: { label: 'VIEW MY WORK', href: '#work' },
  serviceList: ['WEB DEVELOPMENT', 'VIDEO EDITING', 'GRAPHIC DESIGN', 'SCRIPT WRITING'],
  strip: [profile.location.toUpperCase(), profile.status.toUpperCase(), 'PORTFOLIO 2026'],
}
