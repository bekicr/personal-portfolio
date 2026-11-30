// All Services content lives here so it can be edited in one place,
// and later loaded from the PHP + MySQL admin (same field names = table columns).

export const servicesIntro = {
  kicker: 'WHAT I DO',
  lineLight: 'My Core',
  lineBold: 'Services',
  stickerLeft: 'Fast. Clean. Modern.',
  stickerRight: 'Open for projects',
  description:
    'From the website itself to the videos, designs and scripts that promote it, I handle the whole journey so your brand looks sharp everywhere.',
  ctaLabel: "Let's work together",
  ctaHref: '#contact',
}

export const services = [
  {
    id: 'web',
    number: '01',
    titleLines: ['Web', 'Development'],
    tagline: 'Websites & web apps',
    icons: ['html', 'css', 'js', 'react', 'database'], // file names in /assets/icons (without .png)
    tags: [],
    image: '/assets/services/card-web.png',
    textColor: '#ffffff',
  },
  {
    id: 'video',
    number: '02',
    titleLines: ['Video', 'Editing'],
    tagline: 'Reels, promos & videos',
    icons: ['premiere', 'aftereffects', 'capcut'],
    tags: [],
    image: '/assets/services/card-video.png',
    textColor: '#01010D',
  },
  {
    id: 'design',
    number: '03',
    titleLines: ['Graphic', 'Design'],
    tagline: 'Posters & brand visuals',
    icons: ['photoshop', 'illustrator', 'canva'],
    tags: [],
    image: '/assets/services/card-design.png',
    textColor: '#ffffff',
  },
  {
    id: 'script',
    number: '04',
    titleLines: ['Script', 'Writing'],
    tagline: 'Scripts for videos & ads',
    icons: [],
    tags: ['Video', 'Ads', 'Social'], // shown as chips when a service has no tool icons
    image: '/assets/services/card-script.png',
    textColor: '#01010D',
  },
]
