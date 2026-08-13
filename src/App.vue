<script setup lang="ts">
import { ref } from 'vue'
import ScheduleView from './components/ScheduleView.vue'
import UpsView from './components/UpsView.vue'
import ExhibitorsView from './components/ExhibitorsView.vue'
import TicketsView from './components/TicketsView.vue'

const tab = ref('d11')

const tabs = [
  { key: 'd11', label: '7/11 Day2' },
  { key: 'd12', label: '7/12 Day3' },
  { key: 'ups', label: 'UP主' },
  { key: 'exhis', label: '展商' },
  { key: 'tickets', label: '票务' },
]
</script>

<template>
  <header>
    <h1>BW2026 出行攻略</h1>
    <div class="meta">上海·国家会展中心 | 7/11(Day2) & 7/12(Day3) | 地铁2号线徐泾东 / 17号线诸光路</div>
  </header>

  <nav>
    <a
      v-for="t in tabs"
      :key="t.key"
      :class="{ active: tab === t.key }"
      @click="tab = t.key"
    >{{ t.label }}</a>
  </nav>

  <main>
    <ScheduleView v-if="tab === 'd11' || tab === 'd12'" :date="tab === 'd11' ? '2026-07-11' : '2026-07-12'" />
    <UpsView v-if="tab === 'ups'" />
    <ExhibitorsView v-if="tab === 'exhis'" />
    <TicketsView v-if="tab === 'tickets'" />
  </main>
</template>

<style scoped>
header {
  background: var(--bg2);
  border-bottom: 1px solid var(--border);
  padding: 10px 14px;
  position: sticky;
  top: 0;
  z-index: 10;
}
header h1 {
  font-size: 15px;
  font-weight: 600;
}
header .meta {
  font-size: 11px;
  color: var(--text2);
  margin-top: 1px;
}

nav {
  display: flex;
  background: var(--bg2);
  border-bottom: 1px solid var(--border);
  overflow-x: auto;
}
nav a {
  flex-shrink: 0;
  padding: 10px 14px;
  color: var(--text2);
  font-size: 13px;
  text-decoration: none;
  border-bottom: 2px solid transparent;
  cursor: pointer;
  white-space: nowrap;
  user-select: none;
}
nav a.active {
  border-bottom-color: var(--accent);
  color: var(--accent);
  font-weight: 600;
}
nav a:hover {
  color: var(--text);
}

main {
  padding: 8px 12px 60px;
}
</style>
