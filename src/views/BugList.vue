<template>
  <div>
    <div class="flex items-center justify-between mb-5">
      <div class="flex gap-2">
        <button
          v-for="tab in tabs"
          :key="tab.label"
          class="tab-btn"
          :class="{ active: activeTab === tab.label }"
          @click="activeTab = tab.label"
        >{{ tab.label }} ({{ tab.count }})</button>
      </div>
      <div class="flex gap-2">
        <button class="tab-btn flex items-center gap-1"><i class="ri-filter-3-line"></i> 筛选</button>
        <button @click="openAiModal()" class="px-4 py-1.5 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 flex items-center gap-1">
          <i class="ri-robot-line"></i> AI批量分析
        </button>
      </div>
    </div>

    <div class="card overflow-hidden">
      <table class="w-full text-sm">
        <thead class="bg-gray-50">
          <tr class="text-xs text-gray-500 uppercase">
            <th class="text-left py-3 px-4 font-medium"><input type="checkbox" class="rounded" /></th>
            <th class="text-left py-3 px-4 font-medium">编号</th>
            <th class="text-left py-3 px-4 font-medium">标题</th>
            <th class="text-left py-3 px-4 font-medium">类型</th>
            <th class="text-left py-3 px-4 font-medium">严重程度</th>
            <th class="text-left py-3 px-4 font-medium">状态</th>
            <th class="text-left py-3 px-4 font-medium">负责人</th>
            <th class="text-left py-3 px-4 font-medium">AI分析</th>
            <th class="text-left py-3 px-4 font-medium">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="bug in bugs" :key="bug.id" class="table-row border-b border-gray-100">
            <td class="py-3 px-4"><input type="checkbox" class="rounded" /></td>
            <td class="py-3 px-4 text-gray-500 text-xs">{{ bug.id }}</td>
            <td class="py-3 px-4">
              <p class="text-gray-800 font-medium">{{ bug.title }}</p>
              <p class="text-xs text-gray-400 mt-0.5">{{ bug.time }}</p>
            </td>
            <td class="py-3 px-4">
              <span class="text-xs px-2 py-0.5 rounded" :class="bug.typeClass">{{ bug.type }}</span>
            </td>
            <td class="py-3 px-4"><span class="status-tag" :class="'severity-' + bug.severity">{{ bug.severityLabel }}</span></td>
            <td class="py-3 px-4"><span class="status-tag" :class="'status-' + bug.status">{{ bug.statusLabel }}</span></td>
            <td class="py-3 px-4">
              <div class="flex items-center gap-2">
                <div class="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" :class="bug.avatarClass">{{ bug.assignee[0] }}</div>
                <span class="text-gray-600 text-xs">{{ bug.assignee }}</span>
              </div>
            </td>
            <td class="py-3 px-4">
              <span v-if="bug.aiDone" class="text-xs bg-green-50 text-green-600 px-2 py-0.5 rounded flex items-center gap-1 w-fit">
                <i class="ri-robot-line"></i>已完成
              </span>
              <span v-else class="text-xs text-gray-400">未分析</span>
            </td>
            <td class="py-3 px-4">
              <div class="flex gap-1">
                <button @click="openDetailModal()" class="text-xs text-blue-600 hover:underline">详情</button>
                <span class="text-gray-300">|</span>
                <button class="text-xs text-green-600 hover:underline">{{ bug.aiDone ? '报告' : '分析' }}</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
      <div class="flex items-center justify-between px-4 py-3 border-t border-gray-100 text-xs text-gray-500">
        <span>显示 5 / 128 条Bug</span>
        <div class="flex gap-1">
          <button class="px-2 py-1 rounded border border-gray-200 hover:bg-gray-50">&lt;</button>
          <button class="px-2 py-1 rounded bg-slate-800 text-white">01</button>
          <button class="px-2 py-1 rounded border border-gray-200 hover:bg-gray-50">02</button>
          <button class="px-2 py-1 rounded border border-gray-200 hover:bg-gray-50">03</button>
          <button class="px-2 py-1 rounded border border-gray-200 hover:bg-gray-50">&gt;</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, inject } from 'vue'

const openAiModal = inject('openAiModal')
const openDetailModal = inject('openDetailModal')

const activeTab = ref('全部')
const tabs = [
  { label: '全部', count: 128 },
  { label: '待分析', count: 23 },
  { label: '已分类', count: 18 },
  { label: '修复中', count: 42 },
  { label: '已解决', count: 35 },
  { label: '已关闭', count: 10 },
]

const bugs = [
  { id: '#BUG-1024', title: '用户登录接口返回500错误', time: '2026-03-24 09:15', type: '接口异常', typeClass: 'bg-purple-50 text-purple-600', severity: 'critical', severityLabel: '严重', status: 'pending', statusLabel: '待分析', assignee: '张三', avatarClass: 'bg-blue-100 text-blue-600', aiDone: false },
  { id: '#BUG-1023', title: '订单列表分页数据重复', time: '2026-03-24 08:32', type: '逻辑错误', typeClass: 'bg-blue-50 text-blue-600', severity: 'high', severityLabel: '高', status: 'classified', statusLabel: '已分类', assignee: '李四', avatarClass: 'bg-green-100 text-green-600', aiDone: true },
  { id: '#BUG-1022', title: '导出Excel文件格式异常', time: '2026-03-23 17:45', type: '功能缺陷', typeClass: 'bg-amber-50 text-amber-600', severity: 'medium', severityLabel: '中', status: 'fixing', statusLabel: '修复中', assignee: '王五', avatarClass: 'bg-amber-100 text-amber-600', aiDone: true },
  { id: '#BUG-1021', title: '移动端样式兼容性问题', time: '2026-03-23 14:20', type: 'UI问题', typeClass: 'bg-pink-50 text-pink-600', severity: 'low', severityLabel: '低', status: 'resolved', statusLabel: '已解决', assignee: '赵六', avatarClass: 'bg-purple-100 text-purple-600', aiDone: true },
  { id: '#BUG-1020', title: '缓存未及时更新导致数据不一致', time: '2026-03-23 10:05', type: '性能问题', typeClass: 'bg-red-50 text-red-600', severity: 'high', severityLabel: '高', status: 'closed', statusLabel: '已关闭', assignee: '钱七', avatarClass: 'bg-red-100 text-red-600', aiDone: true },
]
</script>
