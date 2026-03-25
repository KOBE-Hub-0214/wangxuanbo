<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="bg-white rounded-xl w-[700px] max-h-[80vh] overflow-y-auto p-6 shadow-2xl">
      <div class="flex items-center justify-between mb-4">
        <div class="flex items-center gap-3">
          <h3 class="text-base font-semibold text-gray-800">#BUG-1024</h3>
          <span class="status-tag severity-critical">严重</span>
          <span class="status-tag status-pending">待分析</span>
        </div>
        <button @click="$emit('close')" class="text-gray-400 hover:text-gray-600">
          <i class="ri-close-line text-xl"></i>
        </button>
      </div>
      <h2 class="text-lg font-bold text-gray-900 mb-3">用户登录接口返回500错误</h2>
      <div class="grid grid-cols-3 gap-4 mb-4 text-sm">
        <div><span class="text-gray-500">负责人:</span> <span class="text-gray-800 font-medium ml-1">张三</span></div>
        <div><span class="text-gray-500">创建时间:</span> <span class="text-gray-800 ml-1">2026-03-24 09:15</span></div>
        <div><span class="text-gray-500">来源:</span> <span class="text-gray-800 ml-1">Jira #PROJ-456</span></div>
      </div>
      <div class="mb-4">
        <h4 class="text-sm font-semibold text-gray-700 mb-2">Bug描述</h4>
        <div class="p-3 bg-gray-50 rounded-lg text-sm text-gray-600 leading-relaxed">
          用户在高峰期（10:00-11:00）尝试登录时，接口频繁返回HTTP 500错误。错误率约15%，影响约200名用户。日志显示"Connection pool exhausted"异常。
        </div>
      </div>
      <div class="mb-4">
        <h4 class="text-sm font-semibold text-gray-700 mb-2">状态流转</h4>
        <div class="flex items-center gap-2 text-xs">
          <span class="px-2 py-1 bg-blue-100 text-blue-700 rounded font-medium">待分析</span>
          <i class="ri-arrow-right-s-line text-gray-400"></i>
          <span class="px-2 py-1 bg-gray-100 rounded text-gray-400">已分类</span>
          <i class="ri-arrow-right-s-line text-gray-400"></i>
          <span class="px-2 py-1 bg-gray-100 rounded text-gray-400">修复中</span>
          <i class="ri-arrow-right-s-line text-gray-400"></i>
          <span class="px-2 py-1 bg-gray-100 rounded text-gray-400">已解决</span>
          <i class="ri-arrow-right-s-line text-gray-400"></i>
          <span class="px-2 py-1 bg-gray-100 rounded text-gray-400">已关闭</span>
        </div>
      </div>
      <div class="flex gap-3 justify-end mt-4 pt-4 border-t border-gray-100">
        <button class="px-4 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50">编辑</button>
        <button class="px-4 py-2 bg-green-600 text-white rounded-lg text-sm hover:bg-green-700 flex items-center gap-1">
          <i class="ri-robot-line"></i> AI分析
        </button>
        <button class="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">更新状态</button>
      </div>
    </div>
  </div>
</template>
