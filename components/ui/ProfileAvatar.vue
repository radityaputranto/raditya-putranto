<template>
  <div class="profile-avatar-shell relative flex items-center justify-center">
  <div class="profile-avatar relative flex items-center justify-center">
    <!-- Floating Icons Orbit Container -->
    <div class="absolute inset-0 z-20 pointer-events-none animate-[spin_60s_linear_infinite]">
      <div 
        v-for="(icon, index) in icons" 
        :key="index"
        class="orbit-anchor absolute left-1/2 top-1/2 pointer-events-auto"
        :style="{ transform: `rotate(${index * (360 / icons.length)}deg)` }"
      >
        <div class="orbit-distance">
          <div class="animate-[spin_60s_linear_infinite_reverse]">
            <div :style="{ transform: `rotate(-${index * (360 / icons.length)}deg)` }">
               
              <!-- Hover Interaction Wrapper -->
              <div 
                class="orbit-hover transition-transform duration-1000 ease-out cursor-pointer"
                :style="{ '--offset-x': icon.offsetX, '--offset-y': icon.offsetY }"
                @mouseenter="moveIcon(index)"
              >
                <div class="orbit-card w-14 h-14 bg-white/90 rounded-2xl shadow-lg border border-white/50 backdrop-blur-md flex items-center justify-center hover:scale-110 transition-transform duration-300">
                  <Icon :name="icon.name" class="orbit-icon" :class="[icon.sizeClass || 'text-3xl', icon.colorClass]" />
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Avatar -->
    <div class="w-full h-full rounded-full bg-[#E5E5EA] avatar-image border-[8px] border-white shadow-[0_8px_30px_rgba(0,0,0,0.08)] overflow-hidden relative z-10 pointer-events-none">
      <NuxtImg alt="Raditya Putranto Avatar" class="w-full h-full object-cover" src="/profile.png" width="320" height="320" sizes="260px md:320px" loading="eager" fetchpriority="high" preload />
    </div>
  </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const icons = ref([
  { name: 'logos:vue', colorClass: '', sizeClass: '', offsetX: 0, offsetY: 0 },
  { name: 'logos:react', colorClass: '', sizeClass: '', offsetX: 0, offsetY: 0 },
  { name: 'logos:javascript', colorClass: '', sizeClass: '', offsetX: 0, offsetY: 0 },
  { name: 'logos:typescript-icon', colorClass: '', sizeClass: '', offsetX: 0, offsetY: 0 },
  { name: 'logos:tailwindcss-icon', colorClass: '', sizeClass: 'text-2xl orbit-icon-small', offsetX: 0, offsetY: 0 },
  { name: 'logos:nuxt-icon', colorClass: '', sizeClass: 'text-2xl orbit-icon-small', offsetX: 0, offsetY: 0 },
  { name: 'logos:nextjs-icon', colorClass: '', sizeClass: '', offsetX: 0, offsetY: 0 },
  { name: 'logos:laravel', colorClass: '', sizeClass: '', offsetX: 0, offsetY: 0 },
  { name: 'vscode-icons:file-type-photoshop', colorClass: '', sizeClass: '', offsetX: 0, offsetY: 0 },
  { name: 'simple-icons:adobelightroom', colorClass: 'text-[#31A8FF]', sizeClass: '', offsetX: 0, offsetY: 0 },
  { name: 'logos:figma', colorClass: '', sizeClass: '', offsetX: 0, offsetY: 0 },
])

const moveIcon = (index: number) => {
  // Cegah trigger ganda jika animasi masih berjalan agar pergerakannya smooth
  if (icons.value[index].offsetX !== 0 || icons.value[index].offsetY !== 0) return

  // Pergerakan acak ke arah luar secara halus
  const signX = Math.random() > 0.5 ? 1 : -1
  const signY = Math.random() > 0.5 ? 1 : -1
  const randomX = signX * (20 + Math.random() * 20)
  const randomY = signY * (20 + Math.random() * 20)
  
  icons.value[index].offsetX = randomX
  icons.value[index].offsetY = randomY
  
  // Kembali ke posisi semula secara perlahan setelah 1.5 detik
  setTimeout(() => {
    icons.value[index].offsetX = 0
    icons.value[index].offsetY = 0
  }, 1500)
}
</script>

<style scoped>
/* Preserve the existing mobile dimensions and orbit. */
.profile-avatar-shell,
.profile-avatar {
  width: 260px;
  height: 260px;
  flex-shrink: 0;
}
.orbit-anchor {
  margin-left: -28px;
  margin-top: -28px;
}
.orbit-distance {
  transform: translateY(-170px);
}
.orbit-hover {
  transform: translate(calc(var(--offset-x) * 1px), calc(var(--offset-y) * 1px));
}
@media (min-width: 768px) {
  /* Reserve the full orbit, including icon corners and hover movement.
     All dimensions scale together against a 672px reference canvas. */
  .profile-avatar-shell {
    container-type: inline-size;
    width: 100%;
    max-width: 672px;
    height: auto;
    aspect-ratio: 1;
  }
  .profile-avatar {
    width: 47.619cqw;
    height: 47.619cqw;
  }
  .orbit-anchor {
    margin-left: -4.762cqw;
    margin-top: -4.762cqw;
  }
  .orbit-distance {
    transform: translateY(-32.738cqw);
  }
  .orbit-hover {
    transform: translate(calc(var(--offset-x) * 0.14881cqw), calc(var(--offset-y) * 0.14881cqw));
  }
  .orbit-card {
    width: 9.524cqw;
    height: 9.524cqw;
    border-radius: 2.381cqw;
  }
  .orbit-icon { font-size: 5.357cqw; }
  .orbit-icon-small { font-size: 4.464cqw; }
  .avatar-image { border-width: 1.786cqw; }
}
</style>
