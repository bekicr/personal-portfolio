// All Work texts live here (ready for the PHP + MySQL admin later).
// Fields match table columns. `sample: true` marks the placeholder rows (their images have a SAMPLE badge drawn in): delete the sample rows when you add real projects.
export const workIntro = {
  kicker: 'MY PORTFOLIO',
  light: 'Selected',
  bold: 'Work',
  text: 'A selection of websites and apps I have built. Open a project to explore it.',
}

// category ids must match `projects[].category`
export const categories = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web' },
  { id: 'video', label: 'Video' },
  { id: 'graphic', label: 'Graphic' },
  { id: 'uiux', label: 'UI/UX' },
  { id: 'app', label: 'Apps' },
]

// tools: ids from src/data/tools.js (icons in /assets/icons/). video: optional mp4 URL shown in the pop-up.
export const projects = [
  { id: 1, title: 'Business Website', category: 'web', year: '2026', sample: true, published: false,
    description: 'A fast, responsive company website with a clean landing page, services and contact form.',
    image: '/assets/work/web-1.jpg', video: '', tools: ['react', 'html', 'css', 'js'],
    link: { label: 'Visit live site', url: '' } },
  { id: 2, title: 'Portfolio Template', category: 'web', year: '2026', sample: true, published: false,
    description: 'A personal portfolio built with React, smooth animations and an admin-ready content structure.',
    image: '/assets/work/web-2.jpg', video: '', tools: ['react', 'css', 'database'],
    link: { label: 'Visit live site', url: '' } },
  { id: 3, title: 'Product Promo Video', category: 'video', year: '2026', sample: true, published: false,
    description: 'A short promo video with fast cuts, motion graphics and sound design for social media.',
    image: '/assets/work/video-1.jpg', video: '', tools: ['premiere', 'aftereffects'],
    link: { label: 'Watch video', url: '' } },
  { id: 4, title: 'Reel for Social Media', category: 'video', year: '2026', sample: true, published: false,
    description: 'A vertical reel edited for Instagram and TikTok with captions and trending transitions.',
    image: '/assets/work/video-2.jpg', video: '', tools: ['capcut', 'premiere'],
    link: { label: 'Watch reel', url: '' } },
  { id: 5, title: 'Campaign Poster', category: 'graphic', year: '2026', sample: true, published: false,
    description: 'A bold poster and social post set for a product launch, built around the brand colors.',
    image: '/assets/work/graphic-1.jpg', video: '', tools: ['photoshop', 'illustrator', 'canva'],
    link: { label: 'View on Behance', url: 'https://www.behance.net/berekethailu5' } },
  { id: 6, title: 'Mobile App Interface', category: 'uiux', year: '2026', sample: true, published: false,
    description: 'A mobile app UI with wireframes, a design system and a clickable prototype.',
    image: '/assets/work/uiux-1.jpg', video: '', tools: [], link: { label: 'View in Figma', url: '' } },
  { id: 7, title: 'Addis Travel', category: 'web', year: '2026', sample: false, published: true,
    description: 'A tour-booking website for Addis Ababa experiences, with tour categories and a PHP booking flow.',
    image: '', video: '', tools: ['html', 'css', 'js', 'database'],
    link: { label: 'View source on GitHub', url: 'https://github.com/bekicr/Addis-Travel' },
    demoUrl: 'https://addis-travel.vercel.app' },
  { id: 8, title: 'E-commerce Mobile App', category: 'app', year: '2026', sample: false, published: true,
    description: 'An Expo app project organized with a mobile app, admin dashboard, and Supabase migrations.',
    image: '', video: '', tools: ['react', 'database'],
    link: { label: 'View source on GitHub', url: 'https://github.com/bekicr/E-commerce-mobile-app' } },
  { id: 9, title: 'Chilaloshade HMS', category: 'app', year: '2026', sample: false, published: true,
    description: 'A hospital management system repository with separate frontend and backend applications.',
    image: '', video: '', tools: [],
    link: { label: 'View source on GitHub', url: 'https://github.com/bekicr/Chilaloshade-HMS' } },
  { id: 10, title: 'Ping Pong Game', category: 'app', year: '2024', sample: false, published: true,
    description: 'A single-player Python and Tkinter game with mouse controls, score tracking, and increasing ball speed.',
    image: '', video: '', tools: [],
    link: { label: 'View source on GitHub', url: 'https://github.com/bekicr/Ping-pong' } },
]
