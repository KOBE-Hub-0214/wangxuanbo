<template>
  <div>
    <div class="flex items-center justify-between mb-5">
      <div class="flex gap-2">
        <button
          v-for="tab in ['全部报告', '简要分析', '详细报告']"
          :key="tab"
          class="tab-btn"
          :class="{ active: activeTab === tab }"
          @click="activeTab = tab"
        >{{ tab }}</button>
      </div>
      <button class="px-4 py-1.5 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 flex items-center gap-1">
        <i class="ri-download-line"></i> 导出报告
      </button>
    </div>

    <div class="space-y-4">
      <div v-for="report in reports" :key="report.bugId" class="card p-5">
        <div class="flex items-start justify-between">
          <div class="flex-1">
            <div class="flex items-center gap-3">
              <span class="px-2 py-0.5 text-xs rounded font-medium" :class="report.isDetailed ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'">
                {{ report.isDetailed ? '详细报告' : '简要分析' }}
              </span>
              <span class="text-xs text-gray-400">{{ report.bugId }}</span>
              <span class="status-tag" :class="'severity-' + report.severity">{{ report.severityLabel }}</span>
            </div>
            <h3 class="text-base font-semibold text-gray-800 mt-2">{{ report.title }}</h3>
            <p class="text-sm text-gray-500 mt-1">生成时间: {{ report.time }}</p>
          </div>
          <div class="flex gap-2">
            <button class="text-xs px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50">查看详情</button>
            <button class="text-xs px-3 py-1.5 border border-gray-200 rounded-lg hover:bg-gray-50"><i class="ri-download-2-line"></i></button>
          </div>
        </div>
        <div class="mt-4 p-4 bg-gray-50 rounded-lg">
          <h4 class="text-xs font-semibold text-gray-700 mb-2"><i class="ri-robot-line text-blue-500"></i> AI分析摘要</h4>
          <p class="text-sm text-gray-600 leading-relaxed">{{ report.summary }}</p>
        </div>
        <div class="flex gap-4 mt-3 text-xs text-gray-500">
          <span><i class="ri-folder-line"></i> 分类: {{ report.category }}</span>
          <span><i class="ri-repeat-line"></i> 相似Bug: {{ report.similar }}个</span>
          <span><i class="ri-time-line"></i> 预计修复: {{ report.eta }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const activeTab = ref('全部报告')

const reports = [
  {
    bugId: '#BUG-1024',
    title: '用户登录接口返回500错误 - AI分析报告',
    time: '2026-03-24 09:30',
    severity: 'critical',
    severityLabel: '严重',
    isDetailed: true,
    summary: '该Bug由数据库连接池耗尽引起。高并发场景下，登录接口未正确释放数据库连接，导致连接池溢出返回500错误。建议：1) 检查连接释放逻辑 2) 增加连接池上限 3) 添加连接超时机制。该问题与#BUG-0987属于同类型问题，根本原因为资源管理不当。',
    category: '性能问题 / 资源泄漏',
    similar: 3,
    eta: '4小时',
  },
  {
    bugId: '#BUG-1023',
    title: '订单列表分页数据重复',
    time: '2026-03-24 08:45',
    severity: 'high',
    severityLabel: '高',
    isDetailed: false,
    summary: '分页查询SQL缺少ORDER BY导致分页结果不确定，翻页时出现重复数据。根本原因: 逻辑错误。建议添加稳定的排序字段。',
    category: '逻辑错误 / SQL问题',
    similar: 1,
    eta: '1小时',
  },
  {
    bugId: '#BUG-1022',
    title: '导出Excel文件格式异常',
    time: '2026-03-23 18:00',
    severity: 'medium',
    severityLabel: '中',
    isDetailed: false,
    summary: 'POI库版本与模板文件不兼容，导致合并单元格和样式丢失。建议升级POI至5.2+版本并更新模板。根本原因: 依赖版本不兼容。',
    category: '功能缺陷 / 依赖问题',
    similar: 0,
    eta: '2小时',
  },
]
</script>
