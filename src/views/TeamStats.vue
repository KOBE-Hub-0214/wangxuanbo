<template>
  <div>
    <div class="grid grid-cols-2 gap-5 mb-6">
      <div class="card p-5">
        <h3 class="text-sm font-semibold text-gray-800 mb-4">成员Bug分布</h3>
        <canvas ref="teamBarRef" height="140"></canvas>
      </div>
      <div class="card p-5">
        <h3 class="text-sm font-semibold text-gray-800 mb-4">成员解决率排行</h3>
        <canvas ref="resolveRef" height="140"></canvas>
      </div>
    </div>

    <div class="card overflow-hidden">
      <div class="px-5 py-4 border-b border-gray-100">
        <h3 class="text-sm font-semibold text-gray-800">团队成员详情</h3>
      </div>
      <table class="w-full text-sm">
        <thead class="bg-gray-50">
          <tr class="text-xs text-gray-500 uppercase">
            <th class="text-left py-3 px-5 font-medium">成员</th>
            <th class="text-left py-3 px-5 font-medium">总Bug数</th>
            <th class="text-left py-3 px-5 font-medium">待处理</th>
            <th class="text-left py-3 px-5 font-medium">已解决</th>
            <th class="text-left py-3 px-5 font-medium">解决率</th>
            <th class="text-left py-3 px-5 font-medium">平均修复时长</th>
            <th class="text-left py-3 px-5 font-medium">重复Bug率</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="m in members" :key="m.name" class="table-row border-b border-gray-100">
            <td class="py-3 px-5">
              <div class="flex items-center gap-2">
                <div class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold" :class="m.avatarClass">{{ m.name[0] }}</div>
                <span class="font-medium text-gray-800">{{ m.name }}</span>
              </div>
            </td>
            <td class="py-3 px-5 text-gray-600">{{ m.total }}</td>
            <td class="py-3 px-5"><span class="text-red-600 font-medium">{{ m.pending }}</span></td>
            <td class="py-3 px-5 text-gray-600">{{ m.resolved }}</td>
            <td class="py-3 px-5">
              <span class="font-medium" :class="m.rate >= 85 ? 'text-green-600' : 'text-amber-600'">{{ m.rate }}%</span>
            </td>
            <td class="py-3 px-5 text-gray-600">{{ m.avgTime }}h</td>
            <td class="py-3 px-5 text-gray-600">{{ m.repeatRate }}%</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Chart from 'chart.js/auto'

const teamBarRef = ref(null)
const resolveRef = ref(null)

const members = [
  { name: '张三', avatarClass: 'bg-blue-100 text-blue-600', total: 28, pending: 5, resolved: 20, rate: 87, avgTime: 3.2, repeatRate: 8 },
  { name: '李四', avatarClass: 'bg-green-100 text-green-600', total: 22, pending: 3, resolved: 17, rate: 89, avgTime: 2.8, repeatRate: 5 },
  { name: '王五', avatarClass: 'bg-amber-100 text-amber-600', total: 18, pending: 4, resolved: 12, rate: 78, avgTime: 5.1, repeatRate: 12 },
  { name: '赵六', avatarClass: 'bg-purple-100 text-purple-600', total: 15, pending: 2, resolved: 12, rate: 92, avgTime: 2.5, repeatRate: 3 },
  { name: '钱七', avatarClass: 'bg-red-100 text-red-600', total: 20, pending: 4, resolved: 14, rate: 82, avgTime: 4.0, repeatRate: 10 },
]

onMounted(() => {
  new Chart(teamBarRef.value, {
    type: 'bar',
    data: {
      labels: ['张三', '李四', '王五', '赵六', '钱七', '孙八', '周九', '吴十'],
      datasets: [
        { label: '待处理', data: [5, 3, 4, 2, 4, 3, 2, 1], backgroundColor: '#ef4444', borderRadius: 3 },
        { label: '修复中', data: [8, 6, 5, 4, 6, 3, 4, 3], backgroundColor: '#f59e0b', borderRadius: 3 },
        { label: '已解决', data: [15, 13, 9, 9, 10, 8, 6, 5], backgroundColor: '#10b981', borderRadius: 3 },
      ],
    },
    options: {
      responsive: true,
      scales: { x: { stacked: true, grid: { display: false } }, y: { stacked: true, grid: { color: '#f3f4f6' } } },
      plugins: { legend: { position: 'top', labels: { usePointStyle: true, pointStyle: 'circle', font: { size: 11 } } } },
    },
  })

  new Chart(resolveRef.value, {
    type: 'bar',
    data: {
      labels: ['赵六', '李四', '张三', '钱七', '王五', '孙八', '周九', '吴十'],
      datasets: [{
        label: '解决率 %',
        data: [92, 89, 87, 82, 78, 85, 80, 76],
        backgroundColor: (ctx) => {
          const v = ctx.raw
          return v >= 85 ? '#10b981' : v >= 75 ? '#f59e0b' : '#ef4444'
        },
        borderRadius: 3,
      }],
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      scales: { x: { max: 100, grid: { color: '#f3f4f6' } }, y: { grid: { display: false } } },
      plugins: { legend: { display: false } },
    },
  })
})
</script>
