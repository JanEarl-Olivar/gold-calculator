<template>
  <div>
    <div class="layout">
      <section class="left">
        <h2 class="pageTitle">Calculate by Purity</h2>
        <div class="tabs" role="tablist" aria-label="Gold purity tabs">
          <button
            v-for="p in purities"
            :key="p.key"
            class="tab"
            type="button"
            role="tab"
            :aria-selected="activePurityKey === p.key"
            :class="{ active: activePurityKey === p.key }"
            @click="activePurityKey = p.key"
          >
            <span class="icon">diamond</span>
            <span>{{ p.label }}</span>
          </button>
        </div>

        <div class="card">
          <div class="cardHead">
            <div>
              <div class="h2">Purity: {{ activePurity.label }}</div>
              <div class="sub">Rate: {{ formatPHP(activePurity.rate) }} / gram</div>
            </div>
          </div>

          <form class="form" @submit.prevent>
            <div class="field">
              <label class="label" :for="`grams-${activePurityKey}`">
                <span class="icon">scale</span>
                <span>Grams of Gold</span>
              </label>
              <input
                :id="`grams-${activePurityKey}`"
                v-model.number="activeForm.grams"
                class="input"
                type="number"
                inputmode="decimal"
                step="0.01"
                min="0"
                placeholder="e.g. 10"
              />
            </div>

            <div class="field">
              <label class="label" :for="`design-${activePurityKey}`">
                <span class="icon">palette</span>
                <span>Design (Making Charge)</span>
              </label>
              <select :id="`design-${activePurityKey}`" v-model="activeForm.designKey" class="input">
                <option v-for="d in designs" :key="d.key" :value="d.key">
                  {{ d.label }} — Making: {{ formatPHP(d.makingCharge) }}
                </option>
              </select>
              <div class="hint">Making charge is predefined based on the selected design.</div>
            </div>

            <div class="actions">
              <button class="primary" type="button" @click="calculateActive">
                <span class="icon">calculate</span>
                <span>Calculate</span>
              </button>
              <button class="ghost" type="button" @click="resetActive">
                <span class="icon">restart_alt</span>
                <span>Reset</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      <aside class="right">
        <div class="card summaryCard">
          <h2 class="h2">Summary</h2>
          <div class="picked" v-if="calc.purityKey">
            <span class="icon">verified</span>
            <span>Selected purity:</span> <strong>{{ selectedPurity.label }}</strong>
          </div>

          <div class="rows">
            <div class="row">
              <div class="k">Grams</div>
              <div class="v">{{ safeNumber(calc.grams).toFixed(2) }}</div>
            </div>
            <div class="row">
              <div class="k">Rate</div>
              <div class="v">{{ formatPHP(selectedPurity.rate) }}</div>
            </div>
            <div class="row">
              <div class="k">Gold value (grams × rate)</div>
              <div class="v">{{ formatPHP(goldValue) }}</div>
            </div>
            <div class="row">
              <div class="k">Making (design) charge ({{ selectedDesign.label }})</div>
              <div class="v">{{ formatPHP(selectedDesign.makingCharge) }}</div>
            </div>
            <div class="row">
              <div class="k">Subtotal</div>
              <div class="v">{{ formatPHP(subtotal) }}</div>
            </div>
            <div class="row">
              <div class="k">Tax (12%)</div>
              <div class="v">{{ formatPHP(tax) }}</div>
            </div>
            <div class="row total">
              <div class="k">Total Gold Amount</div>
              <div class="v bigTotal">{{ formatPHP(total) }}</div>
            </div>
          </div>

          <div class="formula">
            grams × gold rate + making (design) charge + 12% (tax) = Total Gold Amount
          </div>
        </div>
      </aside>
    </div>

    <div class="card ratesCard">
      <h2 class="h2">Gold Rates Reference (PHP per gram)</h2>
      <div class="tableWrap">
        <table class="table">
          <thead>
            <tr>
              <th scope="col">Purity</th>
              <th scope="col" class="num">Rate</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in purities" :key="p.key">
              <td>{{ p.label }}</td>
              <td class="num">{{ formatPHP(p.rate) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import { getSession } from '../services/auth'

const PURITIES = [
  { key: '24k', label: '24k', rate: 9942.97 },
  { key: '23k', label: '23k', rate: 9528.68 },
  { key: '22k', label: '22k', rate: 9114.39 },
  { key: '18k', label: '18k', rate: 7457.23 },
  { key: '14k', label: '14k', rate: 5800.06 },
  { key: '10k', label: '10k', rate: 4142.90 }
]

const DESIGNS = [
  { key: 'classic', label: 'Classic', makingCharge: 800 },
  { key: 'minimal', label: 'Minimal', makingCharge: 1200 },
  { key: 'engraved', label: 'Engraved', makingCharge: 1800 },
  { key: 'luxury', label: 'Luxury', makingCharge: 2500 }
]

export default {
  name: 'GoldCalculator',
  data() {
    const session = getSession()
    const forms = {}
    PURITIES.forEach(p => {
      forms[p.key] = { grams: 0, designKey: 'classic' }
    })
    return {
      session,
      calc: {
        grams: 0,
        purityKey: '24k',
        designKey: 'classic'
      },
      activePurityKey: '24k',
      forms,
      purities: PURITIES,
      designs: DESIGNS
    }
  },
  computed: {
    activePurity() {
      return this.purities.find(p => p.key === this.activePurityKey) || this.purities[0] || { key: '', label: '', rate: 0 }
    },
    activeForm() {
      return this.forms[this.activePurityKey] || { grams: 0, designKey: 'classic' }
    },
    selectedPurity() {
      return this.purities.find(p => p.key === this.calc.purityKey) || this.purities[0] || { rate: 0, label: '' }
    },
    selectedDesign() {
      return this.designs.find(d => d.key === this.calc.designKey) || this.designs[0] || { makingCharge: 0, label: '' }
    },
    goldValue() {
      return this.safeNumber(this.calc.grams) * this.safeNumber(this.selectedPurity.rate)
    },
    subtotal() {
      return this.goldValue + this.safeNumber(this.selectedDesign.makingCharge)
    },
    tax() {
      return this.subtotal * 0.12
    },
    total() {
      return this.subtotal + this.tax
    }
  },
  methods: {
    safeNumber(v) {
      const n = Number(v)
      return Number.isFinite(n) && n >= 0 ? n : 0
    },
    formatPHP(amount) {
      const n = this.safeNumber(amount)
      return new Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' }).format(n)
    },
    calculateFor(purityKey) {
      const f = this.forms[purityKey]
      this.calc = {
        grams: f.grams,
        purityKey,
        designKey: f.designKey
      }
    },
    calculateActive() {
      this.calculateFor(this.activePurityKey)
    },
    resetFor(purityKey) {
      this.forms[purityKey] = { grams: 0, designKey: 'classic' }
      if (this.calc.purityKey === purityKey) {
        this.calc = { grams: 0, purityKey, designKey: 'classic' }
      }
    },
    resetActive() {
      this.resetFor(this.activePurityKey)
    }
  }
}
</script>

<style scoped>
.layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 20px;
}
@media (min-width: 980px) {
  .layout {
    grid-template-columns: minmax(0, 2fr) minmax(360px, 420px);
    column-gap: 28px;
    align-items: start;
  }
}
.left {
  min-width: 0;
}
.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 14px;
}
.tab {
  border: 1px solid rgba(255, 255, 255, 0.10);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text);
  padding: 10px 12px;
  border-radius: 999px;
  cursor: pointer;
  font-weight: 900;
  font-size: 13px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.tab.active {
  color: #111827;
  border-color: rgba(245, 158, 11, 0.35);
  background: linear-gradient(135deg, rgba(251, 191, 36, 0.95), rgba(245, 158, 11, 0.95));
}
.pageTitle {
  margin: 0 0 12px;
  font-size: 18px;
  font-weight: 900;
  text-align: left;
}
.h2 {
  margin: 0 0 12px;
  font-size: 16px;
  font-weight: 900;
  text-align: left;
}
.sub {
  margin-top: 2px;
  font-size: 12px;
  color: var(--muted);
  text-align: left;
}
.cardHead {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 8px;
}
.right {
  position: relative;
  min-width: 0;
  display: flex;
  justify-content: flex-end;
}
.summaryCard {
  /* Default (mobile/tablet): do NOT stick, to avoid overlaying the purity cards while scrolling */
  position: static;
  top: auto;
  padding: 22px;
  width: 100%;
  max-width: 420px;
}
@media (min-width: 980px) {
  .summaryCard {
    position: sticky;
    top: 86px;
  }
}
.picked {
  margin: -4px 0 10px;
  color: var(--muted);
  font-size: 12px;
  text-align: left;
  display: flex;
  align-items: center;
  gap: 8px;
}
.picked strong {
  color: #111827;
  background: linear-gradient(135deg, var(--goldA), var(--goldB));
  padding: 2px 8px;
  border-radius: 999px;
  font-weight: 900;
}
.form {
  display: grid;
  gap: 12px;
}
.actions {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
}
.primary {
  width: 100%;
  padding: 14px 18px;
  border-radius: 12px;
  border: 0;
  cursor: pointer;
  font-weight: 900;
  font-size: 15px;
  color: #111827;
  background: linear-gradient(135deg, var(--goldA), var(--goldB));
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}
.ghost {
  width: 100%;
  border: 1px solid rgba(255, 255, 255, 0.10);
  background: rgba(255, 255, 255, 0.04);
  color: var(--text);
  padding: 14px 18px;
  border-radius: 12px;
  cursor: pointer;
  font-weight: 800;
  font-size: 15px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}
@media (min-width: 520px) {
  .actions {
    grid-template-columns: 1fr 1fr;
  }
}
.field {
  display: grid;
  gap: 6px;
  text-align: left;
}
.label {
  font-size: 12px;
  color: #cbd5e1;
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.input {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  padding: 11px 12px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.10);
  background: rgba(2, 6, 23, 0.55);
  color: var(--text);
  outline: none;
}
.input:focus {
  border-color: rgba(245, 158, 11, 0.55);
  box-shadow: 0 0 0 4px rgba(245, 158, 11, 0.14);
}
.hint {
  font-size: 12px;
  color: var(--muted);
}
.rows {
  display: grid;
  gap: 10px;
}
.row {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  background: rgba(255, 255, 255, 0.03);
  min-width: 0;
}
.k {
  color: #cbd5e1;
  font-size: 12px;
  min-width: 0;
}
.v {
  font-weight: 800;
  min-width: 0;
  text-align: right;
  overflow: hidden;
  text-overflow: ellipsis;
}
.total {
  border-color: rgba(245, 158, 11, 0.35);
  background: rgba(245, 158, 11, 0.12);
}
.bigTotal {
  font-size: 30px;
  letter-spacing: 0.4px;
  color: #111827;
  background: linear-gradient(135deg, rgba(251, 191, 36, 0.95), rgba(245, 158, 11, 0.95));
  padding: 6px 10px;
  border-radius: 12px;
}
.formula {
  margin-top: 12px;
  font-size: 12px;
  color: var(--muted);
  text-align: left;
}
.ratesCard {
  margin-top: 16px;
}
.tableWrap {
  width: 100%;
  overflow: auto;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  background: rgba(255, 255, 255, 0.02);
}
.table {
  width: 100%;
  border-collapse: collapse;
  min-width: 260px;
}
.table th,
.table td {
  padding: 10px 12px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  font-size: 12px;
}
.table thead th {
  color: #cbd5e1;
  font-weight: 900;
  background: rgba(255, 255, 255, 0.03);
}
.table tbody tr:last-child td {
  border-bottom: 0;
}
.num {
  text-align: right;
  white-space: nowrap;
}
</style>

