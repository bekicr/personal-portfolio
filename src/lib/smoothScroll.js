let lenisInstance = null

export function setLenis(instance) {
  lenisInstance = instance
}

export function getLenis() {
  return lenisInstance
}

/**
 * Scroll to a section, using Lenis when available and falling back to native smooth scroll.
 * `#top` scrolls back to the very start of the page.
 */
export function scrollToTarget(target, offset = -72) {
  if (!target) return
  if (target === '#top') {
    if (lenisInstance) lenisInstance.scrollTo(0, { duration: 1.2 })
    else window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  const element = typeof target === 'string' ? document.querySelector(target) : target
  if (!element) return

  if (lenisInstance) {
    lenisInstance.scrollTo(element, { offset, duration: 1.2 })
  } else {
    const top = element.getBoundingClientRect().top + window.scrollY + offset
    window.scrollTo({ top, behavior: 'smooth' })
  }
}
