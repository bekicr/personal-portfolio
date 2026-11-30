/**
 * Floating hero icons.
 * The PNG files in /public/assets/icons are used exactly as delivered — never redrawn or replaced.
 *
 * float: { duration, delay } drives the endless floating loop
 * rotate / dy: base tilt and vertical offset, matching the reference layout
 * depth: 0–1 mouse parallax strength
 */
export const webStackTools = [
  { name: 'HTML', icon: '/assets/icons/html.png', size: 64, rotate: -5, dy: 6, float: { duration: 6.2, delay: -1.2 }, depth: 0.5 },
  { name: 'CSS', icon: '/assets/icons/css.png', size: 64, rotate: 4, dy: -4, float: { duration: 5.6, delay: -3.1 }, depth: 0.8 },
  { name: 'JavaScript', icon: '/assets/icons/js.png', size: 64, rotate: -3, dy: 10, float: { duration: 6.8, delay: -0.4 }, depth: 0.35 },
  { name: 'React', icon: '/assets/icons/react.png', size: 64, rotate: 6, dy: -2, float: { duration: 5.9, delay: -2.4 }, depth: 0.7 },
  { name: 'Database', icon: '/assets/icons/database.png', size: 64, rotate: -4, dy: 8, float: { duration: 6.4, delay: -4.2 }, depth: 0.55 },
]

export const designVideoTools = [
  { name: 'Premiere Pro', icon: '/assets/icons/premiere.png', size: 60, rotate: 4, dy: 0, float: { duration: 6.1, delay: -2.0 }, depth: 0.45 },
  { name: 'After Effects', icon: '/assets/icons/aftereffects.png', size: 60, rotate: -5, dy: 10, float: { duration: 5.7, delay: -0.9 }, depth: 0.75 },
  { name: 'CapCut', icon: '/assets/icons/capcut.png', size: 60, rotate: 3, dy: -4, float: { duration: 6.6, delay: -3.6 }, depth: 0.5 },
  { name: 'Photoshop', icon: '/assets/icons/photoshop.png', size: 60, rotate: -4, dy: 8, float: { duration: 5.8, delay: -1.8 }, depth: 0.65 },
  { name: 'Illustrator', icon: '/assets/icons/illustrator.png', size: 60, rotate: 5, dy: -2, float: { duration: 6.3, delay: -4.4 }, depth: 0.4 },
  { name: 'Canva', icon: '/assets/icons/canva.png', size: 60, rotate: -3, dy: 6, float: { duration: 5.5, delay: -2.9 }, depth: 0.6 },
]

/* ------------------------------------------------------------------ *
 * Tools section (below) — verbatim from the delivered package.
 * Merged into this same file because the Hero already imports
 * webStackTools / designVideoTools from here.
 * ------------------------------------------------------------------ */

// All Tools texts live here (ready for the PHP + MySQL admin later).
export const toolsIntro = {
  kicker: 'MY TOOLKIT',
  light: 'Tools I',
  bold: 'Use',
  text: 'The tools behind every website, video and design. Hover or tap an icon to see what I use it for.',
  core: ['My', 'Toolbox'],
}

// ring: 'inner' (code) or 'outer' (creative). Order = position around the ring.
export const tools = [
  { id: 'html', name: 'HTML', use: 'Page structure', icon: '/assets/icons/html.png', ring: 'inner' },
  { id: 'css', name: 'CSS', use: 'Styling & layout', icon: '/assets/icons/css.png', ring: 'inner' },
  { id: 'js', name: 'JavaScript', use: 'Interactivity', icon: '/assets/icons/js.png', ring: 'inner' },
  { id: 'react', name: 'React', use: 'Web apps & interfaces', icon: '/assets/icons/react.png', ring: 'inner' },
  { id: 'database', name: 'Database', use: 'Storing content & data', icon: '/assets/icons/database.png', ring: 'inner' },
  { id: 'premiere', name: 'Premiere Pro', use: 'Video editing', icon: '/assets/icons/premiere.png', ring: 'outer' },
  { id: 'aftereffects', name: 'After Effects', use: 'Motion graphics', icon: '/assets/icons/aftereffects.png', ring: 'outer' },
  { id: 'capcut', name: 'CapCut', use: 'Quick reels & edits', icon: '/assets/icons/capcut.png', ring: 'outer' },
  { id: 'photoshop', name: 'Photoshop', use: 'Photo editing & posters', icon: '/assets/icons/photoshop.png', ring: 'outer' },
  { id: 'illustrator', name: 'Illustrator', use: 'Logos & vector art', icon: '/assets/icons/illustrator.png', ring: 'outer' },
  { id: 'canva', name: 'Canva', use: 'Fast social designs', icon: '/assets/icons/canva.png', ring: 'outer' },
]
