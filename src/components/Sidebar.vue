<template>
  <aside class="w-60 bg-slate-900 text-white flex flex-col flex-shrink-0">
    <div class="p-5 border-b border-slate-700">
      <h1 class="text-lg font-bold flex items-center gap-2">
        <i class="ri-bug-line text-xl text-blue-400"></i>
        智能分析助手
      </h1>
      <p class="text-xs text-slate-400 mt-1">Bug Analysis Platform</p>
    </div>
    <nav class="flex-1 p-3 space-y-1">
      <router-link
        v-for="item in navItems"
        :key="item.name"
        :to="item.to"
        class="sidebar-item flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer text-sm"
        :class="{ active: $route.name === item.name }"
      >
        <i :class="item.icon + ' text-lg'"></i>
        {{ item.label }}
      </router-link>
    </nav>
    <div class="p-4 border-t border-slate-700 flex items-center gap-3">
      <div class="w-9 h-9 rounded-full bg-blue-500 flex items-center justify-center text-sm font-bold">王</div>
      <div>
        <p class="text-sm font-medium">王技术负责人</p>
        <p class="text-xs text-slate-400">技术负责人</p>
      </div>
    </div>
  </aside>
</template>

<script setup>
const navItems = [
  { name: 'dashboard', to: '/', icon: 'ri-dashboard-line', label: '仪表盘' },
  { name: 'buglist', to: '/bugs', icon: 'ri-list-check-2', label: 'Bug列表' },
  { name: 'reports', to: '/reports', icon: 'ri-file-chart-line', label: '分析报告' },
  { name: 'categories', to: '/categories', icon: 'ri-folder-chart-line', label: '分类管理' },
  { name: 'team', to: '/team', icon: 'ri-team-line', label: '团队统计' },
  { name: 'settings', to: '/settings', icon: 'ri-settings-3-line', label: '系统设置' },
]
</script>
