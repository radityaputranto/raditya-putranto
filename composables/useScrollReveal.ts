import type { ObjectDirective } from 'vue'

export function useScrollReveal() {
  const observers = new WeakMap<HTMLElement, IntersectionObserver>()
  const vReveal: ObjectDirective<HTMLElement, number | { delay?: number }> = {
    mounted(el, binding) {
      // Keep server-rendered content visible, especially above the fold.
      if (!('IntersectionObserver' in window)
        || window.matchMedia('(prefers-reduced-motion: reduce)').matches
        || el.getBoundingClientRect().top < window.innerHeight) return

      const delay = typeof binding.value === 'number'
        ? binding.value * 100 : binding.value?.delay || 0
      el.style.transitionDelay = `${delay}ms`
      el.classList.add('reveal')
      const observer = new IntersectionObserver((entries) => {
        if (entries.some(entry => entry.isIntersecting)) {
          el.classList.add('revealed')
          observer.disconnect()
          observers.delete(el)
        }
      }, { threshold: 0, rootMargin: '0px 0px 40px 0px' })
      observers.set(el, observer)
      observer.observe(el)
    },
    unmounted(el) {
      observers.get(el)?.disconnect()
      observers.delete(el)
    },
  }
  return { vReveal }
}
