import { reactive, ref, watch } from 'vue'

const STORAGE_KEY = 'bw2026_state'

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch { /* ignore */ }
  return { status: {}, notes: {} }
}

function mkKey(type: string, parent: string | number, idx: number, sub: string) {
  return [type, String(parent), String(idx), sub].filter(Boolean).join('::')
}

const saved = loadState()

export const status = reactive<Record<string, string>>(saved.status || {})
export const notes = reactive<Record<string, string>>(saved.notes || {})

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ status, notes }))
  } catch { /* ignore */ }
}

export function getStatus(type: string, parent: string | number, idx: number, sub = '') {
  return status[mkKey(type, parent, idx, sub)] || 'pending'
}

export function getNote(type: string, parent: string | number, idx: number, sub = '') {
  return notes[mkKey(type, parent, idx, sub)] || ''
}

export function toggleStatus(type: string, parent: string | number, idx: number, sub = '') {
  const k = mkKey(type, parent, idx, sub)
  const cur = status[k] || 'pending'
  status[k] = cur === 'done' ? 'skipped' : cur === 'skipped' ? 'pending' : 'done'
  save()
}

export function saveNote(type: string, parent: string | number, idx: number, sub = '', text = '') {
  const k = mkKey(type, parent, idx, sub)
  notes[k] = text
  save()
}

export function statusIcon(s: string) {
  return s === 'done' ? '✅' : s === 'skipped' ? '❌' : '⬜'
}

export function statusLabel(s: string) {
  return s === 'done' ? '完成' : s === 'skipped' ? '跳过' : '待办'
}

// editing state (shared across components)
export const editingKey = ref<string | null>(null)
export const noteDraft = ref('')

watch(editingKey, () => {
  noteDraft.value = ''
})

export function commitNote(type: string, parent: string | number, idx: number, sub = '') {
  saveNote(type, parent, idx, sub, noteDraft.value)
  editingKey.value = null
}
