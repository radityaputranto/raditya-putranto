<template>
  <dialog
    id="mobile-drawer"
    ref="drawer"
    aria-labelledby="mobile-menu-title"
    class="mobile-drawer bg-white text-on-surface shadow-2xl"
    @cancel.prevent="$emit('close')"
    @click="closeOnBackdrop"
  >
    <div class="flex h-full min-h-0 flex-col">
      <div class="flex shrink-0 items-center justify-between px-6 py-4 border-b border-outline-variant/30">
        <h2 id="mobile-menu-title" class="font-bold text-primary font-heading">Menu</h2>
        <button
          type="button"
          autofocus
          class="flex h-11 w-11 items-center justify-center rounded-full hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-secondary"
          aria-label="Close menu"
          @click="$emit('close')"
        >
          <Icon name="material-symbols:close" class="text-2xl" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Mobile navigation" class="min-h-0 flex-1 overflow-y-auto overscroll-contain drawer-links px-4 py-5 space-y-2">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.path"
          :to="link.path"
          class="flex min-h-12 items-center gap-3 rounded-xl px-4 py-3 font-medium transition-colors hover:bg-surface-container focus-visible:outline-2 focus-visible:outline-secondary"
          :class="isActive(link.path) ? 'bg-surface-container text-primary font-semibold' : 'text-on-surface-variant'"
          :aria-current="isActive(link.path) ? 'page' : undefined"
          @click="closeIfCurrentRoute(link.path)"
        >
          <Icon :name="link.icon" class="shrink-0 text-2xl" aria-hidden="true" />
          {{ link.label }}
        </NuxtLink>
      </nav>

    </div>
  </dialog>
</template>

<script setup lang="ts">
const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ close: [] }>()
const drawer = ref<HTMLDialogElement>()
const route = useRoute()
let previousOverflow: string | undefined

const navLinks = [
  { label: 'Home', path: '/', icon: 'material-symbols:home-outline' },
  { label: 'Projects', path: '/projects', icon: 'material-symbols:work-outline' },
  { label: 'About', path: '/about', icon: 'material-symbols:person-outline' },
  { label: 'Contact', path: '/contact', icon: 'material-symbols:mail-outline' },
  { label: 'Notes', path: '/notes', icon: 'material-symbols:description-outline' },
  { label: 'Freebies', path: '/freebies', icon: 'material-symbols:featured-seasonal-and-gifts' },
]

const isActive = (path: string) => path === '/'
  ? route.path === '/' : route.path === path || route.path.startsWith(`${path}/`)

function closeIfCurrentRoute(path: string) {
  // Other links close after navigation succeeds through the layout route watcher.
  if (route.path === path) emit('close')
}

function restoreScroll() {
  if (previousOverflow !== undefined) {
    document.body.style.overflow = previousOverflow
    previousOverflow = undefined
  }
}

function syncDrawer() {
  if (!drawer.value) return
  if (props.open && !drawer.value.open) {
    previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    // The native modal top layer keeps the header and page behind the menu.
    drawer.value.showModal()
  } else if (!props.open) {
    drawer.value.close()
    restoreScroll()
  }
}

function closeOnBackdrop(event: MouseEvent) {
  if (!drawer.value || event.target !== drawer.value) return
  const bounds = drawer.value.getBoundingClientRect()
  if (event.clientX < bounds.left || event.clientX > bounds.right
    || event.clientY < bounds.top || event.clientY > bounds.bottom) emit('close')
}

watch(() => props.open, syncDrawer, { flush: 'post' })
onMounted(() => {
  syncDrawer()
  const desktop = window.matchMedia('(min-width: 768px)')
  const closeOnDesktop = () => { if (desktop.matches && props.open) emit('close') }
  desktop.addEventListener('change', closeOnDesktop)
  onBeforeUnmount(() => desktop.removeEventListener('change', closeOnDesktop))
})
onBeforeUnmount(restoreScroll)
</script>

<style scoped>
.mobile-drawer {
  position: fixed;
  inset: 0 0 0 auto;
  margin: 0;
  padding: 0;
  border: 0;
  width: min(320px, 90vw);
  max-width: none;
  height: 100dvh;
  max-height: none;
  overflow: hidden;
  background: #fff;
}
.mobile-drawer::backdrop {
  background: rgb(25 28 30 / 45%);
}
.mobile-drawer[open] {
  animation: drawer-in 180ms ease-out;
}
.drawer-links {
  padding-bottom: max(1.25rem, env(safe-area-inset-bottom));
}
@keyframes drawer-in {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}
@media (prefers-reduced-motion: reduce) {
  .mobile-drawer[open] { animation: none; }
}
</style>
