<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="bg-white rounded-xl w-[500px] p-6 shadow-2xl">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-base font-semibold text-gray-800 flex items-center gap-2">
          <i class="ri-robot-line text-blue-500"></i> AI批量分析
        </h3>
        <button @click="$emit('close')" class="text-gray-400 hover:text-gray-600">
          <i class="ri-close-line text-xl"></i>
        </button>
      </div>
      <p class="text-sm text-gray-500 mb-4">将对所有"待分析"状态的Bug进行AI智能分析，自动完成分类和原因诊断。</p>
      <div class="bg-gray-50 rounded-lg p-4 mb-4 space-y-2">
        <div class="flex justify-between text-sm">
          <span class="text-gray-600">待分析Bug</span>
          <span class="font-semibold text-gray-800">23 个</span>
        </div>
        <div class="flex justify-between text-sm">
          <span class="text-gray-600">预估耗时</span>
          <span class="font-semibold text-gray-800">约 3 分钟</span>
        </div>
        <div class="flex justify-between text-sm">
          <span class="text-gray-600">使用模型</span>
          <span class="font-semibold text-gray-800">Claude Opus 4.6</span>
        </div>
      </div>
      <div class="flex gap-3 justify-end">
        <button @click="$emit('close')" class="px-4 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50">取消</button>
        <button @click="$emit('close')" class="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">开始分析</button>
      </div>
    </div>
  </div>
</template>
