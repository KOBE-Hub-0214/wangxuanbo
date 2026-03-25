<template>
  <header class="h-14 bg-white border-b border-gray-200 flex items-center justify-between px-6 flex-shrink-0">
    <div class="flex items-center gap-3 flex-1">
      <h2 class="text-base font-semibold text-gray-800">{{ $route.meta.title }}</h2>
      <div class="relative ml-6">
        <i class="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
        <input
          type="text"
          placeholder="搜索Bug编号、标题、关键词..."
          class="pl-9 pr-4 py-1.5 w-80 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
    </div>
    <div class="flex items-center gap-4">
      <button class="relative text-gray-500 hover:text-gray-700">
        <i class="ri-notification-3-line text-xl"></i>
        <span class="notification-dot"></span>
      </button>
      <button class="text-gray-500 hover:text-gray-700"><i class="ri-settings-3-line text-xl"></i></button>
      <button class="text-gray-500 hover:text-gray-700"><i class="ri-question-line text-xl"></i></button>
      <div class="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold">王</div>
    </div>
  </header>
</template>
