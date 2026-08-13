<script setup lang="ts">
import { DATA } from '../data'

const t = DATA.tickets
const m = DATA.meta
</script>

<template>
  <div class="section-t">🎫 纪念联票 · 7/12</div>
  <div class="info-block">
    <p><b>{{ t.combo_ticket.gift.name }}</b></p>
    <p>{{ t.combo_ticket.gift.method }}</p>
    <p style="color:var(--danger)">⚠ {{ t.combo_ticket.gift.warning }}</p>
    <p style="color:var(--text2);margin-top:6px">BML应援商店:</p>
    <p v-for="s in t.combo_ticket.gift.bml_shops" :key="s.name" style="color:var(--accent);font-size:12px">
      · {{ s.name }} @ {{ s.location || s.booth || '' }} [{{ s.hours }}]
    </p>
  </div>

  <div class="section-t">🛒 场贩线上提前购</div>
  <div class="info-block">
    <p>{{ t.merch_prepurchase.name }}</p>
    <p style="color:var(--text2)">贩售期: {{ t.merch_prepurchase.sale_period }}</p>
    <p style="color:var(--warn)">状态: {{ t.merch_prepurchase.status }} | {{ t.merch_prepurchase.eligible }}</p>
    <p style="margin-top:4px">领取: {{ t.merch_prepurchase.pickup.time }}</p>
    <p v-for="l in t.merch_prepurchase.pickup.locations" :key="l.name" style="color:var(--accent);font-size:12px">
      · {{ l.name }} @ {{ l.location }} [{{ l.hours }}]
    </p>
    <p style="font-size:12px;color:var(--text2)">{{ t.merch_prepurchase.pickup.method }}</p>
  </div>

  <div class="section-t">🚇 交通</div>
  <div class="info-block">
    <p>地铁: {{ m.transport.metro }}</p>
    <p>自驾: {{ m.transport.driving }}</p>
    <p>地址: {{ m.venue_address }}</p>
  </div>
</template>

<style scoped>
.section-t {
  font-size: 14px;
  font-weight: 600;
  padding: 12px 0 6px;
  border-bottom: 2px solid var(--border);
  margin-bottom: 8px;
}
.info-block {
  font-size: 12px;
  margin-bottom: 8px;
}
.info-block p {
  margin: 2px 0;
}
</style>
