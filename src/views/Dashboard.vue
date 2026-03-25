<template>
  <div>
    <!-- Stats Cards -->
    <div class="grid grid-cols-4 gap-5 mb-6">
      <div v-for="stat in stats" :key="stat.label" class="card p-5" :class="'border-l-4 border-l-' + stat.color + '-500'">
        <p class="text-xs text-gray-500 uppercase tracking-wide font-medium">{{ stat.label }}</p>
        <div class="flex items-end justify-between mt-2">
          <span class="text-3xl font-bold text-gray-900">
            {{ stat.value }}<span v-if="stat.unit" class="text-lg text-gray-500 ml-1">{{ stat.unit }}</span>
          </span>
          <span class="text-xs flex items-center gap-0.5" :class="stat.trendUp ? 'text-green-600' : 'text-red-600'">
            <i :class="stat.trendUp ? 'ri-arrow-up-s-line' : 'ri-arrow-down-s-line'"></i>{{ stat.trend }}
          </span>
        </div>
        <div class="progress-bar mt-3">
          <div class="progress-fill" :class="'bg-' + stat.color + '-500'" :style="{ width: stat.progress + '%' }"></div>
        </div>
      </div>
    </div>

    <!-- Charts Row -->
    <div class="grid grid-cols-3 gap-5 mb-6">
      <div class="card p-5 col-span-2">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-sm font-semibold text-gray-800">Bug趋势</h3>
          <div class="flex gap-2">
            <button
              v-for="t in ['按周', '按月']"
              :key="t"
              class="tab-btn text-xs"
              :class="{ active: trendTab === t }"
              @click="trendTab = t"
            >{{ t }}</button>
          </div>
        </div>
        <canvas ref="trendChartRef" height="110"></canvas>
      </div>
      <div class="card p-5">
        <h3 class="text-sm font-semibold text-gray-800 mb-4">Bug类型分布</h3>
        <canvas ref="categoryChartRef" height="160"></canvas>
      </div>
    </div>

    <!-- Severity + Recent Bugs -->
    <div class="grid grid-cols-3 gap-5">
      <div class="card p-5">
        <h3 class="text-sm font-semibold text-gray-800 mb-4">严重程度分布</h3>
        <div class="space-y-3">
          <div v-for="s in severityData" :key="s.label">
            <div class="flex justify-between text-xs mb-1">
              <span class="text-gray-600">{{ s.label }}</span>
              <span class="font-medium text-gray-900">{{ s.count }}</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill" :class="s.colorClass" :style="{ width: s.pct + '%' }"></div>
            </div>
          </div>
        </div>
        <div class="mt-5 pt-4 border-t border-gray-100">
          <h4 class="text-xs font-medium text-gray-500 mb-3">根本原因TOP 3</h4>
          <div class="space-y-2">
            <div v-for="(r, i) in topReasons" :key="i" class="flex items-center justify-between text-xs">
              <span class="text-gray-700">{{ i + 1 }}. {{ r.name }}</span>
              <span class="font-semibold text-gray-900">{{ r.pct }}%</span>
            </div>
          </div>
        </div>
      </div>
      <div class="card p-5 col-span-2">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-sm font-semibold text-gray-800">最新Bug</h3>
          <router-link to="/bugs" class="text-xs text-blue-600 hover:underline cursor-pointer">查看全部 <i class="ri-arrow-right-s-line"></i></router-link>
        </div>
        <table class="w-full text-sm">
          <thead>
            <tr class="text-xs text-gray-500 uppercase border-b border-gray-100">
              <th class="text-left py-2 font-medium">编号</th>
              <th class="text-left py-2 font-medium">标题</th>
              <th class="text-left py-2 font-medium">严重程度</th>
              <th class="text-left py-2 font-medium">状态</th>
              <th class="text-left py-2 font-medium">负责人</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="bug in recentBugs" :key="bug.id" class="table-row border-b border-gray-50">
              <td class="py-3 text-gray-500">{{ bug.id }}</td>
              <td class="py-3 text-gray-800 font-medium">{{ bug.title }}</td>
              <td class="py-3"><span class="status-tag" :class="'severity-' + bug.severity">{{ bug.severityLabel }}</span></td>
              <td class="py-3"><span class="status-tag" :class="'status-' + bug.status">{{ bug.statusLabel }}</span></td>
              <td class="py-3 text-gray-600">{{ bug.assignee }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Chart from 'chart.js/auto'

const trendTab = ref('按周')
const trendChartRef = ref(null)
const categoryChartRef = ref(null)

const stats = [
  { label: '本月总Bug数', value: '128', color: 'blue', trend: '12.5%', trendUp: true, progress: 75 },
  { label: '待处理Bug', value: '23', color: 'red', trend: '8.2%', trendUp: false, progress: 18 },
  { label: '解决率', value: '82.0%', color: 'green', trend: '3.1%', trendUp: true, progress: 82 },
  { label: '平均解决时长', value: '4.2', unit: '小时', color: 'amber', trend: '15%', trendUp: true, progress: 42 },
]

const severityData = [
  { label: '严重', count: 8, pct: 15, colorClass: 'bg-red-500' },
  { label: '高', count: 25, pct: 35, colorClass: 'bg-orange-500' },
  { label: '中', count: 58, pct: 65, colorClass: 'bg-amber-400' },
  { label: '低', count: 37, pct: 45, colorClass: 'bg-green-500' },
]

const topReasons = [
  { name: '逻辑错误', pct: 34 },
  { name: '需求理解偏差', pct: 22 },
  { name: '边界处理不当', pct: 18 },
]

const recentBugs = [
  { id: '#BUG-1024', title: '用户登录接口返回500错误', severity: 'critical', severityLabel: '严重', status: 'pending', statusLabel: '待分析', assignee: '张三' },
  { id: '#BUG-1023', title: '订单列表分页数据重复', severity: 'high', severityLabel: '高', status: 'classified', statusLabel: '已分类', assignee: '李四' },
  { id: '#BUG-1022', title: '导出Excel文件格式异常', severity: 'medium', severityLabel: '中', status: 'fixing', statusLabel: '修复中', assignee: '王五' },
  { id: '#BUG-1021', title: '移动端样式兼容性问题', severity: 'low', severityLabel: '低', status: 'resolved', statusLabel: '已解决', assignee: '赵六' },
  { id: '#BUG-1020', title: '缓存未及时更新导致数据不一致', severity: 'high', severityLabel: '高', status: 'closed', statusLabel: '已关闭', assignee: '钱七' },
]

onMounted(() => {
  new Chart(trendChartRef.value, {
    type: 'line',
    data: {
      labels: ['第1周', '第2周', '第3周', '第4周', '第5周', '第6周', '第7周', '第8周'],
      datasets: [
        { label: '新增Bug', data: [18, 25, 22, 30, 28, 35, 32, 23], borderColor: '#2563eb', backgroundColor: 'rgba(37,99,235,0.08)', fill: true, tension: 0.4, borderWidth: 2, pointRadius: 3 },
        { label: '已解决', data: [15, 20, 25, 22, 30, 28, 33, 28], borderColor: '#16a34a', backgroundColor: 'rgba(22,163,74,0.08)', fill: true, tension: 0.4, borderWidth: 2, pointRadius: 3 },
      ],
    },
    options: {
      responsive: true,
      plugins: { legend: { position: 'top', labels: { usePointStyle: true, pointStyle: 'circle', font: { size: 11 } } } },
      scales: { y: { beginAtZero: true, grid: { color: '#f3f4f6' } }, x: { grid: { display: false } } },
    },
  })

  new Chart(categoryChartRef.value, {
    type: 'doughnut',
    data: {
      labels: ['逻辑错误', '接口异常', 'UI问题', '性能问题', '功能缺陷', '安全漏洞'],
      datasets: [{ data: [34, 22, 18, 15, 26, 5], backgroundColor: ['#2563eb', '#7c3aed', '#ec4899', '#ef4444', '#f59e0b', '#10b981'], borderWidth: 0 }],
    },
    options: {
      responsive: true,
      cutout: '65%',
      plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, pointStyle: 'circle', font: { size: 10 }, padding: 12 } } },
    },
  })
})
</script>
