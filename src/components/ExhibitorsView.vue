<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { DATA } from '../data'
import {
  getStatus, getNote, toggleStatus,
  editingKey, noteDraft, commitNote,
  statusIcon, statusLabel
} from '../composables/useStorage'

const exhiList = Object.entries(DATA.exhibitors).map(([k, v]) => ({ key: k, val: v }))
const openExhis = reactive<Record<string, boolean>>({})
const exhiFilter = ref('')
const statusFilter = ref('')

const exhiAreas = computed(() => [...new Set(exhiList.map(e => e.val.area))].sort())
const filteredExhis = computed(() => {
  let list = exhiFilter.value
    ? exhiList.filter(e => e.val.area === exhiFilter.value)
    : exhiList
  if (statusFilter.value) {
    list = list.filter(e => getStatus('exhi', e.key, 0) === statusFilter.value)
  }
  return list
})

const eKey = (type: string, key: string) => `${type}_${key}`
</script>

<template>
  <div class="filter-bar">
    <button :class="{ active: exhiFilter === '' }" @click="exhiFilter = ''">全部</button>
    <button v-for="a in exhiAreas" :key="a" :class="{ active: exhiFilter === a }" @click="exhiFilter = a">{{ a }}</button>
  </div>
  <div class="filter-bar">
    <button :class="{ active: statusFilter === '' }" @click="statusFilter = ''">全部状态</button>
    <button :class="{ active: statusFilter === 'pending' }" @click="statusFilter = 'pending'">⬜ 待办</button>
    <button :class="{ active: statusFilter === 'done' }" @click="statusFilter = 'done'">✅ 完成</button>
    <button :class="{ active: statusFilter === 'skipped' }" @click="statusFilter = 'skipped'">❌ 跳过</button>
  </div>

  <div class="legend">
    <span>⬜待办 → ✅完成 → ❌跳过</span>
    <span>📝 可备注</span>
    <span>展开看图片/链接</span>
  </div>

  <div v-for="ex in filteredExhis" :key="ex.key" class="card" :class="{ open: openExhis[ex.key] }">
    <div class="card-head" @click="openExhis[ex.key] = !openExhis[ex.key]">
      <span class="card-arrow">▶</span>
      <span class="card-name">
        {{ ex.val.display_name }}
        <span v-if="ex.val.priority === 'low'" class="priority-lo">低优先</span>
      </span>
      <span class="card-booth">{{ ex.val.area }} {{ ex.val.booth_id }}</span>
    </div>

    <div class="card-body">
      <div class="row-actions">
        <button class="btn sm" :class="getStatus('exhi', ex.key, 0)" @click="toggleStatus('exhi', ex.key, 0)">
          {{ statusIcon(getStatus('exhi', ex.key, 0)) }} {{ statusLabel(getStatus('exhi', ex.key, 0)) }}
        </button>
        <button
          class="btn sm"
          :class="{ 'note-active': getNote('exhi', ex.key, 0) }"
          @click="editingKey = editingKey === eKey('exhi', ex.key) ? null : eKey('exhi', ex.key)"
        >
          {{ getNote('exhi', ex.key, 0) ? '📝 改备注' : '📝 备注' }}
        </button>
      </div>
      <div class="saved-note" v-if="getNote('exhi', ex.key, 0)">📝 {{ getNote('exhi', ex.key, 0) }}</div>
      <div class="note-box" :class="{ open: editingKey === eKey('exhi', ex.key) }">
        <textarea v-model="noteDraft" placeholder="备注这个展商…"></textarea>
        <div class="note-actions">
          <button class="btn sm" @click="commitNote('exhi', ex.key, 0)">保存</button>
          <button class="btn sm" @click="editingKey = null">取消</button>
        </div>
      </div>

      <div v-if="ex.val.hours" class="info-line">时间: {{ ex.val.hours }}</div>
      <a v-if="ex.val.opus_link" class="card-link" :href="ex.val.opus_link" target="_blank">
        B站动态: {{ ex.val.opus_link.split('/').pop() }}
      </a>
      <a v-if="ex.val.ext_link" class="card-link" :href="ex.val.ext_link" target="_blank">外部链接</a>

      <div v-if="ex.val.activities?.length" class="info-line">活动: {{ ex.val.activities.join(' | ') }}</div>

      <div v-if="ex.val.freebies?.length" class="tags-row">
        <span v-for="f in ex.val.freebies" :key="f.name" class="tag freebie">
          {{ f.name }}{{ f.rule ? ' · ' + f.rule : '' }}
        </span>
      </div>

      <div v-if="ex.val.merchandise?.length" class="tags-row">
        <span v-for="m in ex.val.merchandise" :key="m.name" class="tag merch">
          {{ m.name }}{{ m.price ? ' ¥' + m.price : '' }}{{ m.note ? ' (' + m.note + ')' : '' }}
        </span>
      </div>

      <div v-if="ex.val.images" class="card-img">
        <img v-for="(img, ii) in ex.val.images" :key="ii" :src="'/' + img.local_path" :alt="img.desc" loading="lazy" />
      </div>

      <div v-if="ex.val.shop_note" class="info-line" style="font-style:italic">{{ ex.val.shop_note }}</div>
      <div v-if="ex.val.user_plan" class="info-line" style="color:var(--purple)">📋 {{ ex.val.user_plan }}</div>

      <div v-if="ex.val.up_guests" class="tags-row">
        <div v-for="g in ex.val.up_guests" :key="g.name" class="info-line" style="color:var(--purple)">
          {{ g.want_photo ? '📸 ' : '' }}UP嘉宾: {{ g.name }} | {{ g.date }} {{ g.time }}
        </div>
      </div>

      <div v-if="ex.val.events" class="tags-row">
        <div v-for="ev in ex.val.events" :key="ev.activity" class="info-line" style="color:var(--purple)">
          {{ ev.date }} {{ ev.time }} {{ ev.activity }}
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
}
.filter-bar button.active {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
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
.tags-row {
  margin-top: 4px;
}
</style>
