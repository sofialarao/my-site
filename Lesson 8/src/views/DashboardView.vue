<script setup lang="ts">
import { computed, ref } from 'vue'
import {
  Bar,
  Line,
} from 'vue-chartjs'
import {
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LineElement,
  BarElement,
  LinearScale,
  PointElement,
  Tooltip,
} from 'chart.js'
import metricsData from '../data/metrics.json'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Filler,
  Tooltip,
  Legend,
)

type Metric = (typeof metricsData.metrics)[number]

const selectedMonth = ref('All')
const months = ['All', ...metricsData.metrics.map((metric) => metric.month)]

const displayedMetrics = computed(() => {
  if (selectedMonth.value === 'All') return metricsData.metrics
  return metricsData.metrics.filter((metric) => metric.month === selectedMonth.value)
})

const selectedMetric = computed(() => displayedMetrics.value[0])
const previousMetric = computed<Metric | undefined>(() => {
  const index = metricsData.metrics.findIndex((metric) => metric.month === selectedMonth.value)
  return index > 0 ? metricsData.metrics[index - 1] : undefined
})

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

const wholeNumber = new Intl.NumberFormat('en-US')

const summaryMetrics = computed(() => {
  const metrics = displayedMetrics.value
  const isAllMonths = selectedMonth.value === 'All'
  const totalRevenue = metrics.reduce((total, metric) => total + metric.revenue, 0)
  const totalVisitors = metrics.reduce((total, metric) => total + metric.visitors, 0)
  const totalOrders = metrics.reduce((total, metric) => total + metric.orders, 0)
  const averageConversion = metrics.reduce((total, metric) => total + metric.conversions, 0) / metrics.length
  const current = isAllMonths ? metricsData.metrics.at(-1) : selectedMetric.value
  const previous = isAllMonths ? metricsData.metrics.at(-2) : previousMetric.value

  const comparison = (key: keyof Metric) => {
    if (!current || !previous) return { value: 'No prior month', positive: true }
    const change = Number(current[key]) - Number(previous[key])
    const direction = change >= 0 ? 'up' : 'down'
    const formatted = key === 'conversions' ? `${Math.abs(change).toFixed(1)} pts` : `${Math.abs(change).toLocaleString()}`
    return { value: `${formatted} ${direction} from prior month`, positive: change >= 0 }
  }

  return [
    { label: 'Revenue', value: currency.format(totalRevenue), icon: 'mdi-currency-usd', change: comparison('revenue') },
    { label: 'Visitors', value: wholeNumber.format(totalVisitors), icon: 'mdi-account-group-outline', change: comparison('visitors') },
    { label: 'Conversion rate', value: `${averageConversion.toFixed(1)}%`, icon: 'mdi-chart-line', change: comparison('conversions') },
    { label: 'Orders', value: wholeNumber.format(totalOrders), icon: 'mdi-shopping-outline', change: comparison('orders') },
  ]
})

const labels = computed(() => displayedMetrics.value.map((metric) => metric.month))
const revenueChartData = computed(() => ({
  labels: labels.value,
  datasets: [{
    label: 'Revenue',
    data: displayedMetrics.value.map((metric) => metric.revenue),
    backgroundColor: '#3dd6b4',
    borderRadius: 6,
    borderSkipped: false,
  }],
}))
const visitorsChartData = computed(() => ({
  labels: labels.value,
  datasets: [{
    label: 'Visitors',
    data: displayedMetrics.value.map((metric) => metric.visitors),
    borderColor: '#65a7ff',
    backgroundColor: 'rgba(101, 167, 255, 0.16)',
    pointBackgroundColor: '#65a7ff',
    pointRadius: 3,
    tension: 0.35,
  }],
}))
const conversionsChartData = computed(() => ({
  labels: labels.value,
  datasets: [{
    label: 'Conversion rate',
    data: displayedMetrics.value.map((metric) => metric.conversions),
    borderColor: '#3dd6b4',
    backgroundColor: 'rgba(61, 214, 180, 0.18)',
    fill: true,
    pointBackgroundColor: '#3dd6b4',
    pointRadius: 3,
    tension: 0.4,
  }],
}))

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: { backgroundColor: '#20272d', padding: 12 },
  },
  scales: {
    x: { grid: { display: false }, ticks: { color: '#aeb8c2' } },
    y: { border: { display: false }, grid: { color: 'rgba(174, 184, 194, 0.12)' }, ticks: { color: '#aeb8c2' } },
  },
}
</script>

<template>
  <v-app-bar elevation="0" color="surface" border="b" class="px-2 px-sm-6">
    <v-app-bar-title class="font-weight-bold">Business overview</v-app-bar-title>
    <v-select
      v-model="selectedMonth"
      :items="months"
      aria-label="Select month"
      density="compact"
      hide-details
      variant="outlined"
      class="month-picker"
    />
  </v-app-bar>

  <v-container fluid class="dashboard pa-4 pa-sm-8">
    <div class="mb-8">
      <p class="text-overline text-primary">2025 performance</p>
      <h1 class="text-h4 font-weight-bold">{{ selectedMonth === 'All' ? 'Year at a glance' : `${selectedMonth} results` }}</h1>
    </div>

    <v-row class="mb-4">
      <v-col v-for="metric in summaryMetrics" :key="metric.label" cols="12" sm="6" lg="3">
        <v-card class="pa-5 h-100" elevation="0" border rounded="lg">
          <div class="d-flex align-center justify-space-between mb-5">
            <span class="text-body-2 text-medium-emphasis">{{ metric.label }}</span>
            <v-icon :icon="metric.icon" color="primary" size="22" />
          </div>
          <p class="text-h4 font-weight-bold mb-3">{{ metric.value }}</p>
          <div class="d-flex align-center ga-1 text-caption" :class="metric.change.positive ? 'text-success' : 'text-error'">
            <v-icon :icon="metric.change.positive ? 'mdi-arrow-up' : 'mdi-arrow-down'" size="15" />
            <span>{{ metric.change.value }}</span>
          </div>
        </v-card>
      </v-col>
    </v-row>

    <v-row class="mb-4">
      <v-col cols="12" lg="6">
        <v-card class="pa-5" elevation="0" border rounded="lg">
          <div class="d-flex align-center justify-space-between mb-5">
            <div>
              <h2 class="text-h6 font-weight-bold">Revenue</h2>
              <p class="text-body-2 text-medium-emphasis">Monthly sales performance</p>
            </div>
            <v-icon icon="mdi-chart-bar" color="primary" />
          </div>
          <div class="chart-height"><Bar :data="revenueChartData" :options="chartOptions" /></div>
        </v-card>
      </v-col>
      <v-col cols="12" lg="6">
        <v-card class="pa-5" elevation="0" border rounded="lg">
          <div class="d-flex align-center justify-space-between mb-5">
            <div>
              <h2 class="text-h6 font-weight-bold">Visitors</h2>
              <p class="text-body-2 text-medium-emphasis">Traffic over time</p>
            </div>
            <v-icon icon="mdi-account-group-outline" color="info" />
          </div>
          <div class="chart-height"><Line :data="visitorsChartData" :options="chartOptions" /></div>
        </v-card>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12">
        <v-card class="pa-5" elevation="0" border rounded="lg">
          <div class="d-flex align-center justify-space-between mb-5">
            <div>
              <h2 class="text-h6 font-weight-bold">Conversion trend</h2>
              <p class="text-body-2 text-medium-emphasis">Percentage of visitors completing an order</p>
            </div>
            <v-icon icon="mdi-chart-areaspline" color="primary" />
          </div>
          <div class="chart-height chart-height-wide"><Line :data="conversionsChartData" :options="chartOptions" /></div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.dashboard {
  max-width: 1440px;
}

.month-picker {
  max-width: 150px;
}

.chart-height {
  height: 280px;
}

.chart-height-wide {
  height: 320px;
}
</style>