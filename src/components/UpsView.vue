<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { DATA } from '../data'
import {
  getStatus, getNote, toggleStatus,
  editingKey, noteDraft, commitNote,
  statusIcon, statusLabel
} from '../composables/useStorage'

const ups = Object.entries(DATA.ups).map(([k, v]) => ({ key: k, val: v }))

const statusFilter = ref('')
const filteredUps = computed(() => {
  return ups
    .map((up, uk) => ({ ...up, _origIdx: uk }))
    .filter(up => !statusFilter.value || getStatus('up', up._origIdx, 0) === statusFilter.value)
})

const openUPs = reactive<Record<string, boolean>>({})

const eKey = (type: string, parent: number, idx: number) => `${type}_${parent}_${idx}`
</script>

<template>
  <div class="legend">
    <span>⬜待办 → ✅完成 → ❌跳过</span>
    <span>📝 可备注</span>
  </div>

  <div class="filter-bar">
    <button :class="{ active: statusFilter === '' }" @click="statusFilter = ''">全部</button>
    <button :class="{ active: statusFilter === 'pending' }" @click="statusFilter = 'pending'">⬜ 待办</button>
    <button :class="{ active: statusFilter === 'done' }" @click="statusFilter = 'done'">✅ 完成</button>
    <button :class="{ active: statusFilter === 'skipped' }" @click="statusFilter = 'skipped'">❌ 跳过</button>
  </div>

  <div v-for="up in filteredUps" :key="up.key" class="card" :class="{ open: openUPs[up.key] }">
    <div class="card-head" @click="openUPs[up.key] = !openUPs[up.key]">
      <span class="card-arrow">▶</span>
      <span class="card-name">{{ up.val.display_name }}</span>
      <span class="card-booth">
        {{ (up.val.booths || []).map(b => b.booth_id).filter(Boolean).join(' / ') || '(无固定摊位)' }}
      </span>
    </div>
    <div class="card-body">
      <!-- Status + Note for the UP itself -->
      <div class="row-actions">
        <button class="btn sm" :class="getStatus('up', up._origIdx, 0)" @click="toggleStatus('up', up._origIdx, 0)">
          {{ statusIcon(getStatus('up', up._origIdx, 0)) }} {{ statusLabel(getStatus('up', up._origIdx, 0)) }}
        </button>
        <button
          class="btn sm"
          :class="{ 'note-active': getNote('up', up._origIdx, 0) }"
          @click="editingKey = editingKey === eKey('up', up._origIdx, 0) ? null : eKey('up', up._origIdx, 0)"
        >
          {{ getNote('up', up._origIdx, 0) ? '📝 改备注' : '📝 备注' }}
        </button>
      </div>
      <div class="note-box" :class="{ open: editingKey === eKey('up', up._origIdx, 0) }">
        <textarea v-model="noteDraft" placeholder="备注这个UP…"></textarea>
        <div class="note-actions">
          <button class="btn sm" @click="commitNote('up', up._origIdx, 0)">保存</button>
          <button class="btn sm" @click="editingKey = null">取消</button>
        </div>
      </div>
      <div class="saved-note" v-if="getNote('up', up._origIdx, 0)">📝 {{ getNote('up', up._origIdx, 0) }}</div>

      <!-- Opus links -->
      <div v-if="up.val.opus_links?.length" class="info-line">动态链接:</div>
      <a v-for="l in up.val.opus_links" :key="l" class="card-link" :href="l" target="_blank">{{ l.split('/').pop() || l }}</a>

      <!-- Live info -->
      <div v-if="up.val.live" style="margin-top:8px;padding:6px 8px;border:1px solid var(--border);background:var(--bg);color:var(--purple)">
        🎵 {{ up.val.live.name }} | {{ up.val.live.date }} {{ up.val.live.time }} | {{ up.val.live.location }}
        <div v-if="up.val.live.note" style="color:var(--text2);font-size:12px">{{ up.val.live.note }}</div>
      </div>

      <!-- Booths -->
      <div v-for="(b, bi) in (up.val.booths || [])" :key="bi" class="booth-box">
        <div class="booth-head">
          {{ b.name }} <span class="booth-extra">「{{ b.booth_id }}」{{ b.area }}</span>
        </div>

        <!-- Merchandise -->
        <div v-if="b.merchandise?.length" class="tags-row">
          <span v-for="m in b.merchandise" :key="m.name" class="tag merch">
            {{ m.name }}{{ m.price ? ' ¥' + m.price : '' }}{{ m.quantity ? ' ×' + m.quantity : '' }}{{ m.note ? ' (' + m.note + ')' : '' }}
          </span>
        </div>

        <!-- Freebies -->
        <div v-if="b.freebies?.length" class="tags-row">
          <span v-for="f in b.freebies" :key="f.name" class="tag freebie">
            {{ f.name }}{{ f.rule ? ' · ' + f.rule : '' }}
          </span>
        </div>

        <div v-if="b.activities?.length" class="info-line">活动: {{ b.activities.join(' / ') }}</div>

        <div v-if="b.images" class="card-img">
          <img v-for="(img, ii) in b.images" :key="ii" :src="'/' + img.local_path" :alt="img.desc" loading="lazy" />
        </div>

        <a v-if="b.opus_link" class="card-link" :href="b.opus_link" target="_blank">动态: {{ b.opus_link }}</a>
        <div v-if="b.note" class="info-line" style="font-style:italic">{{ b.note }}</div>

        <div class="row-actions" style="margin-top:4px">
          <button class="btn sm" :class="getStatus('booth', up._origIdx, bi)" @click="toggleStatus('booth', up._origIdx, bi)">
            {{ statusIcon(getStatus('booth', up._origIdx, bi)) }} {{ statusLabel(getStatus('booth', up._origIdx, bi)) }}
          </button>
          <button
            class="btn sm"
            :class="{ 'note-active': getNote('booth', up._origIdx, bi) }"
            @click="editingKey = editingKey === eKey('booth', up._origIdx, bi) ? null : eKey('booth', up._origIdx, bi)"
          >
            {{ getNote('booth', up._origIdx, bi) ? '📝 改备注' : '📝 备注' }}
          </button>
          <span class="saved-note" v-if="getNote('booth', up._origIdx, bi)">📝 {{ getNote('booth', up._origIdx, bi) }}</span>
        </div>
        <div class="note-box" :class="{ open: editingKey === eKey('booth', up._origIdx, bi) }">
          <textarea v-model="noteDraft" placeholder="备注这个摊位…"></textarea>
          <div class="note-actions">
            <button class="btn sm" @click="commitNote('booth', up._origIdx, bi)">保存</button>
            <button class="btn sm" @click="editingKey = null">取消</button>
          </div>
        </div>
      </div>

      <!-- Events -->
      <div v-for="(ev, ei) in (up.val.events || [])" :key="ei" class="event-line">
        🎤 {{ ev.type }} | {{ ev.date }} {{ ev.time }} | {{ ev.name }} @ {{ ev.location }}
        <div v-if="ev.note" style="color:var(--text2);font-size:12px">{{ ev.note }}</div>
        <div v-if="ev.rule" style="color:var(--text2);font-size:11px">{{ ev.rule }}</div>
        <div class="row-actions" style="margin-top:2px">
          <button class="btn sm" :class="getStatus('event', up._origIdx, ei)" @click="toggleStatus('event', up._origIdx, ei)">
            {{ statusIcon(getStatus('event', up._origIdx, ei)) }} {{ statusLabel(getStatus('event', up._origIdx, ei)) }}
          </button>
          <button
            class="btn sm"
            :class="{ 'note-active': getNote('event', up._origIdx, ei) }"
            @click="editingKey = editingKey === eKey('event', up._origIdx, ei) ? null : eKey('event', up._origIdx, ei)"
          >
            {{ getNote('event', up._origIdx, ei) ? '📝 改备注' : '📝 备注' }}
          </button>
          <span class="saved-note" v-if="getNote('event', up._origIdx, ei)">📝 {{ getNote('event', up._origIdx, ei) }}</span>
        </div>
        <div class="note-box" :class="{ open: editingKey === eKey('event', up._origIdx, ei) }">
          <textarea v-model="noteDraft" placeholder="备注这个活动…"></textarea>
          <div class="note-actions">
            <button class="btn sm" @click="commitNote('event', up._origIdx, ei)">保存</button>
            <button class="btn sm" @click="editingKey = null">取消</button>
          </div>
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

.card {
  background: var(--bg2);
  border: 1px solid var(--border);
  margin-bottom: 6px;
}
.card-head {
  display: flex;
  align-items: center;
  padding: 7px 10px;
  cursor: pointer;
  user-select: none;
  gap: 6px;
}
.card-head:hover {
  background: var(--bg3);
}
.card-name {
  font-weight: 600;
  font-size: 13px;
  flex: 1;
}
.card-booth {
  font-size: 11px;
  color: var(--accent);
}
.card-body {
  display: none;
  padding: 0 10px 10px;
}
.card.open .card-body {
  display: block;
}
.card-arrow {
  transition: transform 0.15s;
  font-size: 12px;
  color: var(--text2);
}
.card.open .card-arrow {
  transform: rotate(90deg);
}
.card-img {
  margin-top: 8px;
}
.card-img img {
  max-width: 100%;
  max-height: 400px;
  display: block;
  border: 1px solid var(--border);
}
.card-link {
  font-size: 11px;
  color: var(--accent);
  word-break: break-all;
  display: block;
  margin-top: 4px;
}

.booth-box {
  margin-top: 8px;
  padding: 6px 8px;
  border: 1px solid var(--border);
  background: var(--bg);
}
.booth-head {
  font-size: 12px;
  font-weight: 600;
  color: var(--accent);
}
.booth-extra {
  color: var(--text2);
  font-weight: 400;
}

.tags-row {
  margin-top: 4px;
}
.event-line {
  color: var(--purple);
  font-size: 12px;
  margin-top: 6px;
  padding: 4px 0;
  border-top: 1px dashed var(--border);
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
