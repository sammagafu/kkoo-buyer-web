<template>
  <div class="seat-picker" :class="`seat-picker--${mode}`">
    <div v-if="label" class="seat-picker__head">
      <p class="seat-picker__label">{{ label }}</p>
      <span class="seat-picker__badge">
        {{ overflow ? `${current} · 32+` : current }}
        {{ mode === 'room' ? (current === 1 ? 'guest' : 'guests') : current === 1 ? 'seat' : 'seats' }}
      </span>
    </div>

    <!-- ROOM / BED VISUALIZER -->
    <svg
      v-if="mode === 'room'"
      class="seat-picker__canvas seat-picker__canvas--room"
      viewBox="0 0 320 176"
      role="img"
      :aria-label="label || `${current} guests`"
    >
      <defs>
        <linearGradient :id="`roomFloor-${uid}`" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="currentColor" stop-opacity="0.04" />
          <stop offset="100%" stop-color="currentColor" stop-opacity="0.09" />
        </linearGradient>
        <linearGradient :id="`duvet-${uid}`" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#6f3da8" />
          <stop offset="100%" stop-color="#4e247d" />
        </linearGradient>
      </defs>

      <!-- Room outline & subtle rug -->
      <rect x="6" y="6" width="308" height="164" rx="16" :fill="`url(#roomFloor-${uid})`" class="room-svg__wall" />
      <rect x="44" y="18" width="232" height="140" rx="14" class="room-svg__rug" />

      <!-- 1–2 GUESTS: King / Queen Bed Layout -->
      <g v-if="current <= 2">
        <!-- Nightstands + warm bedside lamps -->
        <rect x="52" y="34" width="28" height="28" rx="6" class="room-svg__nightstand" />
        <circle cx="66" cy="48" r="6.5" class="room-svg__lamp" />
        <rect x="240" y="34" width="28" height="28" rx="6" class="room-svg__nightstand" />
        <circle cx="254" cy="48" r="6.5" class="room-svg__lamp" />

        <!-- Headboard -->
        <rect x="88" y="24" width="144" height="14" rx="5" class="room-svg__headboard" />
        <!-- Bed shadow & frame -->
        <rect x="92" y="39" width="136" height="114" rx="10" class="room-svg__shadow" />
        <rect x="90" y="36" width="140" height="112" rx="10" class="room-svg__mattress" />

        <!-- Pillows (1 centered for 1 guest, 2 side-by-side for 2 guests) -->
        <rect
          v-if="current === 1"
          x="130"
          y="44"
          width="60"
          height="20"
          rx="7"
          class="room-svg__pillow room-svg__pillow--active"
        />
        <template v-else>
          <rect x="102" y="44" width="52" height="20" rx="7" class="room-svg__pillow room-svg__pillow--active" />
          <rect x="166" y="44" width="52" height="20" rx="7" class="room-svg__pillow room-svg__pillow--active" />
        </template>

        <!-- Duvet fold & main duvet -->
        <rect x="94" y="70" width="132" height="10" rx="4" class="room-svg__sheet-fold" />
        <rect x="94" y="78" width="132" height="66" rx="8" :fill="`url(#duvet-${uid})`" class="room-svg__duvet" />
        <!-- Foot runner -->
        <rect x="98" y="128" width="124" height="10" rx="4" class="room-svg__runner" />

        <!-- Guest count badge on duvet -->
        <text x="160" y="114" text-anchor="middle" class="seat-picker__count">{{ current }}</text>
        <text x="160" y="125" text-anchor="middle" class="seat-picker__sub">
          {{ current === 1 ? 'GUEST' : 'GUESTS' }}
        </text>
      </g>

      <!-- 3+ GUESTS: Twin / Family Suite Layout -->
      <g v-else>
        <!-- Left Bed -->
        <rect x="34" y="24" width="102" height="12" rx="4" class="room-svg__headboard" />
        <rect x="38" y="37" width="94" height="108" rx="9" class="room-svg__shadow" />
        <rect x="36" y="34" width="98" height="106" rx="9" class="room-svg__mattress" />
        <rect x="44" y="42" width="38" height="17" rx="6" class="room-svg__pillow room-svg__pillow--active" />
        <rect x="88" y="42" width="38" height="17" rx="6" class="room-svg__pillow room-svg__pillow--active" />
        <rect x="40" y="65" width="90" height="8" rx="3" class="room-svg__sheet-fold" />
        <rect x="40" y="71" width="90" height="65" rx="7" :fill="`url(#duvet-${uid})`" class="room-svg__duvet" />
        <rect x="44" y="122" width="82" height="8" rx="3" class="room-svg__runner" />

        <!-- Shared center nightstand -->
        <rect x="146" y="34" width="28" height="28" rx="6" class="room-svg__nightstand" />
        <circle cx="160" cy="48" r="6" class="room-svg__lamp" />

        <!-- Right Bed -->
        <rect x="184" y="24" width="102" height="12" rx="4" class="room-svg__headboard" />
        <rect x="188" y="37" width="94" height="108" rx="9" class="room-svg__shadow" />
        <rect x="186" y="34" width="98" height="106" rx="9" class="room-svg__mattress" />
        <rect x="194" y="42" width="38" height="17" rx="6" class="room-svg__pillow room-svg__pillow--active" />
        <rect
          x="238"
          y="42"
          width="38"
          height="17"
          rx="6"
          class="room-svg__pillow"
          :class="{ 'room-svg__pillow--active': current >= 4 }"
        />
        <rect x="190" y="65" width="90" height="8" rx="3" class="room-svg__sheet-fold" />
        <rect x="190" y="71" width="90" height="65" rx="7" :fill="`url(#duvet-${uid})`" class="room-svg__duvet" />
        <rect x="194" y="122" width="82" height="8" rx="3" class="room-svg__runner" />

        <!-- Center guest count pill -->
        <rect x="122" y="84" width="76" height="44" rx="22" class="room-svg__center-pill" />
        <text x="160" y="108" text-anchor="middle" class="seat-picker__count seat-picker__count--pill">
          {{ overflow ? '32+' : current }}
        </text>
        <text x="160" y="121" text-anchor="middle" class="seat-picker__sub seat-picker__sub--pill">GUESTS</text>

        <!-- Extra guest indicator dots for 5+ guests -->
        <g v-if="current > 4" class="room-svg__extra-dots">
          <circle
            v-for="idx in Math.min(current - 4, 8)"
            :key="idx"
            :cx="160 + (idx - (Math.min(current - 4, 8) + 1) / 2) * 14"
            cy="154"
            r="4.2"
            class="room-svg__dot"
          />
        </g>
      </g>
    </svg>

    <!-- DINING TABLE VISUALIZER -->
    <svg
      v-else
      class="seat-picker__canvas seat-picker__canvas--table"
      :viewBox="`0 0 ${layout.w} ${layout.h}`"
      role="img"
      :aria-label="label || `${current} seats`"
    >
      <defs>
        <linearGradient :id="`tableTop-${uid}`" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#6f3da8" />
          <stop offset="100%" stop-color="#4c237a" />
        </linearGradient>
      </defs>

      <rect x="1" y="1" :width="layout.w - 2" :height="layout.h - 2" rx="16" class="seat-picker__floor" />

      <!-- Chairs with cushion + backrest facing table -->
      <g
        v-for="(chair, i) in layout.chairs"
        :key="i"
        :transform="`translate(${chair.x} ${chair.y}) rotate(${chair.rot})`"
      >
        <!-- Backrest (outer edge away from table) -->
        <rect
          :x="-chair.w * 0.56"
          :y="-chair.h * 0.62"
          :width="chair.w * 1.12"
          :height="chair.h * 0.42"
          rx="3"
          class="seat-picker__chair-back"
        />
        <!-- Seat cushion -->
        <rect
          :x="-chair.w / 2"
          :y="-chair.h * 0.25"
          :width="chair.w"
          :height="chair.h * 0.85"
          rx="3.5"
          class="seat-picker__chair"
        />
      </g>

      <!-- Table shadow, tabletop & inner rim -->
      <ellipse
        :cx="layout.cx"
        :cy="layout.cy + 4"
        :rx="layout.tableRx"
        :ry="layout.tableRy"
        class="seat-picker__top-shadow"
      />
      <ellipse
        :cx="layout.cx"
        :cy="layout.cy"
        :rx="layout.tableRx"
        :ry="layout.tableRy"
        :fill="`url(#tableTop-${uid})`"
        class="seat-picker__top"
      />
      <ellipse
        v-if="layout.tableRx > 30 && layout.tableRy > 22"
        :cx="layout.cx"
        :cy="layout.cy"
        :rx="layout.tableRx - 5"
        :ry="layout.tableRy - 5"
        class="seat-picker__top-rim"
      />

      <text :x="layout.cx" :y="layout.tableRy >= 32 ? layout.cy + 4 : layout.cy + 7" text-anchor="middle" class="seat-picker__count">
        {{ overflow ? '32+' : current }}
      </text>
      <text
        v-if="layout.tableRy >= 32"
        :x="layout.cx"
        :y="layout.cy + 18"
        text-anchor="middle"
        class="seat-picker__sub"
      >
        {{ current === 1 ? 'SEAT' : 'SEATS' }}
      </text>
    </svg>

    <div class="seat-picker__stepper">
      <button type="button" aria-label="Decrease" :disabled="current <= 1" @click="setCount(current - 1)">−</button>
      <strong>{{ overflow ? `${current} · 32+` : current }}</strong>
      <button type="button" aria-label="Increase" :disabled="current >= ceiling" @click="setCount(current + 1)">+</button>
    </div>
    <div class="seat-picker__chips" role="group">
      <button
        v-for="n in quick"
        :key="n"
        type="button"
        :class="{ 'is-selected': current === n }"
        @click="setCount(n)"
      >
        {{ n }}
      </button>
      <button
        v-if="allowAboveMax && cap >= 32"
        type="button"
        :class="{ 'is-selected': overflow }"
        @click="setCount(33)"
      >
        32+
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const DRAW_CAP = 32
const uid = `sp-${Math.random().toString(36).slice(2, 9)}`

const props = withDefaults(
  defineProps<{
    modelValue: number
    mode?: 'table' | 'room'
    maxSeats?: number
    allowAboveMax?: boolean
    aboveMaxLimit?: number
    label?: string
  }>(),
  {
    mode: 'table',
    maxSeats: DRAW_CAP,
    allowAboveMax: false,
    aboveMaxLimit: 80,
    label: '',
  },
)

const emit = defineEmits<{ 'update:modelValue': [number] }>()

const cap = computed(() => Math.max(1, props.maxSeats))
const ceiling = computed(() => (props.allowAboveMax ? Math.max(cap.value, props.aboveMaxLimit) : cap.value))
const current = computed(() => Math.min(ceiling.value, Math.max(1, Number(props.modelValue) || 1)))
const overflow = computed(() => current.value > DRAW_CAP)
const drawn = computed(() => (overflow.value ? DRAW_CAP : current.value))

const quick = computed(() => {
  const base = props.mode === 'room' ? [1, 2, 3, 4, 6, 8, 12] : [1, 2, 4, 6, 8, 12, 16, 24, 32]
  const values = base.filter((n) => n <= cap.value && n <= DRAW_CAP)
  if (cap.value <= DRAW_CAP && !values.includes(cap.value)) values.push(cap.value)
  return values.sort((a, b) => a - b)
})

type Chair = { x: number; y: number; rot: number; w: number; h: number }

function ellipseCirc(rx: number, ry: number) {
  return Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)))
}

function evenAngles(n: number, rx: number, ry: number, stagger: boolean) {
  if (n <= 1) return [-Math.PI / 2]
  const samples = 720
  const lengths = [0]
  let prevX = rx * Math.cos(-Math.PI / 2)
  let prevY = ry * Math.sin(-Math.PI / 2)
  for (let i = 1; i <= samples; i++) {
    const angle = -Math.PI / 2 + (2 * Math.PI * i) / samples
    const x = rx * Math.cos(angle)
    const y = ry * Math.sin(angle)
    lengths.push(lengths[i - 1] + Math.hypot(x - prevX, y - prevY))
    prevX = x
    prevY = y
  }
  const step = lengths[samples] / n
  const offset = stagger ? step / 2 : 0
  const angles: number[] = []
  let cursor = 0
  for (let k = 0; k < n; k++) {
    const target = offset + step * k
    while (cursor < samples - 1 && lengths[cursor + 1] < target) cursor++
    angles.push(-Math.PI / 2 + (2 * Math.PI * cursor) / samples)
  }
  return angles
}

function ring(
  count: number,
  rx: number,
  ry: number,
  cx: number,
  cy: number,
  chairW: number,
  chairH: number,
  stagger: boolean,
): Chair[] {
  return evenAngles(count, rx, ry, stagger).map((angle) => ({
    x: cx + rx * Math.cos(angle),
    y: cy + ry * Math.sin(angle),
    rot: (angle * 180) / Math.PI + 90,
    w: chairW,
    h: chairH,
  }))
}

const layout = computed(() => {
  const n = drawn.value
  const h = n <= 8 ? 200 : n <= 16 ? 260 : 300
  const w = 320
  const cx = w / 2
  const cy = h / 2
  const chairW = n <= 6 ? 18 : n <= 14 ? 14 : 11
  const chairH = chairW * 0.72
  const minArc = chairW + 6
  const pad = chairH + 12
  const maxR = Math.min(w, h) / 2 - pad
  const maxRx = Math.min(w / 2 - pad, maxR * 1.14)
  const maxRy = Math.min(h / 2 - pad, maxR)
  const outerC = ellipseCirc(maxRx, maxRy)
  const twoRings = n > 8 && n * minArc > outerC

  if (!twoRings) {
    const scale = n <= 4 ? 0.78 : 0.92
    const rx = maxRx * scale
    const ry = maxRy * scale
    return {
      w,
      h,
      cx,
      cy,
      tableRx: Math.max(28, rx - chairH - 9),
      tableRy: Math.max(20, ry - chairH - 7),
      chairs: ring(n, rx, ry, cx, cy, chairW, chairH, false),
    }
  }

  const innerRx = maxRx * 0.6
  const innerRy = maxRy * 0.6
  const innerC = ellipseCirc(innerRx, innerRy)
  let innerN = Math.max(1, Math.min(n - 1, Math.round((n * innerC) / (innerC + outerC))))
  while (innerN > 1 && innerN * minArc > innerC) innerN--
  return {
    w,
    h,
    cx,
    cy,
    tableRx: Math.max(24, innerRx - chairH - 12),
    tableRy: Math.max(18, innerRy - chairH - 10),
    chairs: [
      ...ring(innerN, innerRx, innerRy, cx, cy, chairW, chairH, false),
      ...ring(n - innerN, maxRx, maxRy, cx, cy, chairW, chairH, true),
    ],
  }
})

function setCount(n: number) {
  emit('update:modelValue', Math.min(ceiling.value, Math.max(1, n)))
}
</script>

<style scoped>
.seat-picker {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.55rem;
  width: min(100%, 22rem);
  max-width: 22rem;
}

.seat-picker__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  width: 100%;
}

.seat-picker__label {
  margin: 0;
  font-size: 0.82rem;
  font-weight: 700;
  color: var(--buyer-ink, inherit);
}

.seat-picker__badge {
  display: inline-flex;
  align-items: center;
  padding: 0.16rem 0.55rem;
  border-radius: 999px;
  font-size: 0.72rem;
  font-weight: 800;
  color: var(--kkoo-primary, #5c308f);
  background: color-mix(in srgb, var(--kkoo-primary, #5c308f) 12%, transparent);
}

.seat-picker__canvas {
  width: 100%;
  height: auto;
  background: color-mix(in srgb, var(--buyer-surface, #f6f3f8) 88%, var(--kkoo-primary, #5c308f) 12%);
  border: 1px solid color-mix(in srgb, var(--buyer-border, rgba(92, 48, 143, 0.14)) 80%, var(--kkoo-primary, #5c308f) 20%);
  border-radius: 16px;
  color: var(--kkoo-primary, #5c308f);
}

.seat-picker__floor {
  fill: transparent;
}

.seat-picker__top-shadow {
  fill: rgba(45, 19, 74, 0.22);
}

.seat-picker__top {
  stroke: #3b1a5a;
  stroke-width: 2;
}

.seat-picker__top-rim {
  fill: none;
  stroke: rgba(255, 255, 255, 0.22);
  stroke-width: 1.4;
}

.seat-picker__chair-back {
  fill: #d98207;
  stroke: #b56903;
  stroke-width: 0.8;
}

.seat-picker__chair {
  fill: #f7a829;
  stroke: #e08d0d;
  stroke-width: 0.9;
}

.seat-picker__count {
  fill: #ffffff;
  font-size: 23px;
  font-weight: 800;
}

.seat-picker__sub {
  fill: rgba(255, 255, 255, 0.82);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.1em;
}

/* Room SVG details */
.room-svg__wall {
  stroke: color-mix(in srgb, var(--kkoo-primary, #5c308f) 22%, transparent);
  stroke-width: 1.5;
}

.room-svg__rug {
  fill: color-mix(in srgb, #0f766e 8%, transparent);
  stroke: color-mix(in srgb, #0f766e 18%, transparent);
  stroke-dasharray: 4 4;
  stroke-width: 1;
}

.room-svg__nightstand {
  fill: #8d6e63;
  stroke: #5d4037;
  stroke-width: 1.2;
}

.room-svg__lamp {
  fill: #f7a829;
  stroke: #fff3d1;
  stroke-width: 1.6;
}

.room-svg__headboard {
  fill: #3b1a5a;
}

.room-svg__shadow {
  fill: rgba(30, 15, 50, 0.16);
}

.room-svg__mattress {
  fill: #ffffff;
  stroke: #d7cde5;
  stroke-width: 1.5;
}

.room-svg__pillow {
  fill: #ece6f5;
  stroke: #c6b7dc;
  stroke-width: 1.2;
}

.room-svg__pillow--active {
  fill: #fde6b4;
  stroke: #f7a829;
  stroke-width: 1.6;
}

.room-svg__sheet-fold {
  fill: #f3eff9;
  stroke: #ddd2ec;
  stroke-width: 1;
}

.room-svg__duvet {
  stroke: #3b1a5a;
  stroke-width: 1.4;
}

.room-svg__runner {
  fill: #f7a829;
  opacity: 0.92;
}

.room-svg__center-pill {
  fill: #3b1a5a;
  stroke: #f7a829;
  stroke-width: 2;
}

.seat-picker__count--pill {
  font-size: 20px;
}

.seat-picker__sub--pill {
  font-size: 8px;
}

.room-svg__dot {
  fill: #f7a829;
  stroke: #3b1a5a;
  stroke-width: 1.2;
}

.seat-picker__stepper {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 0.85rem;
  width: 100%;
  color: var(--buyer-ink, inherit);
}

.seat-picker__stepper strong {
  min-width: 2rem;
  text-align: center;
  font-size: 1rem;
  font-weight: 800;
}

.seat-picker__stepper button {
  width: 2.35rem;
  height: 2.35rem;
  border-radius: 999px;
  border: 1.5px solid var(--buyer-border-strong, rgba(92, 48, 143, 0.3));
  background: var(--buyer-surface, #ffffff);
  color: var(--buyer-ink, #1e162a);
  font-size: 1.2rem;
  font-weight: 700;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s, transform 0.1s;
}

.seat-picker__stepper button:hover:not(:disabled) {
  border-color: var(--kkoo-primary, #5c308f);
  background: color-mix(in srgb, var(--kkoo-primary, #5c308f) 10%, var(--buyer-surface, #ffffff));
}

.seat-picker__stepper button:disabled {
  opacity: 0.4;
  cursor: default;
}

.seat-picker__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.seat-picker__chips button {
  min-width: 2.35rem;
  min-height: 2.15rem;
  padding: 0 0.55rem;
  border-radius: 999px;
  border: 1.5px solid var(--buyer-border-strong, rgba(92, 48, 143, 0.25));
  background: var(--buyer-surface, #ffffff);
  color: var(--buyer-ink, #1e162a);
  font-size: 0.84rem;
  font-weight: 700;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s, color 0.15s;
}

.seat-picker__chips button:hover:not(.is-selected) {
  border-color: var(--kkoo-primary, #5c308f);
}

.seat-picker__chips button.is-selected {
  background: var(--kkoo-primary, #5c308f);
  border-color: var(--kkoo-primary, #5c308f);
  color: #ffffff;
}
</style>
