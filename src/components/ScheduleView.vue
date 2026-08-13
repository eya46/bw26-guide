<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { DATA } from '../data'
import {
  getStatus, getNote, toggleStatus,
  editingKey, noteDraft, commitNote,
  statusIcon, statusLabel
} from '../composables/useStorage'

const props = defineProps<{ date: string }>()

const slots = computed(() => {
  const day = (DATA.schedule as Record<string, { label: string; slots: any[] }>)[props.date]
  return day?.slots ?? []
})

const statusFilter = ref('')
const filteredSlots = computed(() => {
  const all = slots.value
  return all
    .map((sl, i) => ({ ...sl, _origIdx: i }))
    .filter(sl => !statusFilter.value || getStatus('sched', props.date, sl._origIdx) === statusFilter.value)
})

const openSlots = reactive<Record<number, boolean>>({})

const eKey = (i: number) => `sched_${props.date}_${i}`
</script>

<template>
  <div class="legend">
    <span>⬜待办 → ✅完成 → ❌跳过</span>
    <span style="color:var(--danger)">🔴 高优先</span>
    <span>📝 可备注</span>
  </div>

  <div class="filter-bar">
    <button :class="{ active: statusFilter === '' }" @click="statusFilter = ''">全部</button>
    <button :class="{ active: statusFilter === 'pending' }" @click="statusFilter = 'pending'">⬜ 待办</button>
    <button :class="{ active: statusFilter === 'done' }" @click="statusFilter = 'done'">✅ 完成</button>
    <button :class="{ active: statusFilter === 'skipped' }" @click="statusFilter = 'skipped'">❌ 跳过</button>
  </div>

  <div
    v-for="(sl, i) in filteredSlots"
    :key="i"
    class="slot"
    :class="{ high: sl.priority === 'high', open: openSlots[sl._origIdx] }"
  >
    <div class="slot-head" @click="openSlots[sl._origIdx] = !openSlots[sl._origIdx]">
      <span class="slot-arrow">▶</span>
      <span class="slot-time">{{ sl.time }}</span>
      <div class="slot-act">
        <div>{{ sl.activity }}</div>
        <div class="slot-loc">{{ sl.location || '' }}</div>
      </div>
    </div>
    <div class="slot-body">
      <div class="slot-note">{{ sl.note || '(无备注)' }}</div>
      <div class="saved-note" v-if="getNote('sched', date, sl._origIdx)">📝 {{ getNote('sched', date, sl._origIdx) }}</div>
      <div class="row-actions">
        <button
          class="btn sm"
          :class="getStatus('sched', date, sl._origIdx)"
          @click.stop="toggleStatus('sched', date, sl._origIdx)"
        >
          {{ statusIcon(getStatus('sched', date, sl._origIdx)) }} {{ statusLabel(getStatus('sched', date, sl._origIdx)) }}
        </button>
        <button
          class="btn sm"
          :class="{ 'note-active': getNote('sched', date, sl._origIdx) }"
          @click.stop="editingKey = editingKey === eKey(sl._origIdx) ? null : eKey(sl._origIdx)"
        >
          {{ getNote('sched', date, sl._origIdx) ? '📝 改备注' : '📝 备注' }}
        </button>
      </div>
      <div class="note-box" :class="{ open: editingKey === eKey(sl._origIdx) }">
        <textarea v-model="noteDraft" placeholder="写下备注…"></textarea>
        <div class="note-actions">
          <button class="btn sm" @click.stop="commitNote('sched', date, sl._origIdx)">保存</button>
          <button class="btn sm" @click.stop="editingKey = null">取消</button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.legend {
  display: flex;
  gap: 16px;
  padding: 6px 0;
  font-size: 11px;
  color: var(--text2);
  flex-wrap: wrap;
}

.slot {
  background: var(--bg2);
  border: 1px solid var(--border);
  margin-bottom: 4px;
}
.slot.high {
  border-left: 3px solid var(--danger);
}
.slot-head {
  display: flex;
  align-items: flex-start;
  padding: 6px 10px;
  cursor: pointer;
  user-select: none;
  gap: 8px;
}
.slot-head:hover {
  background: var(--bg3);
}
.slot-time {
  font-family: Consolas, monospace;
  font-size: 12px;
  color: var(--accent);
  white-space: nowrap;
  min-width: 85px;
}
.slot.high .slot-time {
  color: var(--danger);
}
.slot-act {
  flex: 1;
  font-size: 13px;
  min-width: 0;
}
.slot-loc {
  font-size: 11px;
  color: var(--text2);
  white-space: nowrap;
  margin-top: 1px;
}
.slot-body {
  padding: 0 10px 8px;
  display: none;
}
.slot.open .slot-body {
  display: block;
}
.slot-note {
  font-size: 12px;
  color: var(--text2);
  white-space: pre-wrap;
  word-break: break-all;
}
.slot-arrow {
  font-size: 12px;
  color: var(--text2);
  flex-shrink: 0;
  transition: transform 0.15s;
}
.slot.open .slot-arrow {
  transform: rotate(90deg);
}

.filter-bar {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
  padding: 6px 0;
}
.filter-bar button {
  padding: 3px 8px;
  border: 1px solid var(--border);
  background: var(--bg2);
  color: var(--text2);
  font-size: 11px;
  cursor: pointer;
  font-family: inherit;
}
.filter-bar button.active {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
}
</style>
