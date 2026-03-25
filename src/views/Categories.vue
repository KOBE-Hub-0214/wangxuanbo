<template>
  <div>
    <div class="flex items-center justify-between mb-5">
      <h3 class="text-sm text-gray-500">管理Bug分类规则，AI将根据分类规则自动对新Bug进行归类</h3>
      <button class="px-4 py-1.5 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 flex items-center gap-1">
        <i class="ri-add-line"></i> 新增分类
      </button>
    </div>

    <div class="grid grid-cols-3 gap-5">
      <div v-for="cat in categories" :key="cat.name" class="card p-5 hover:shadow-md transition-shadow cursor-pointer">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 rounded-lg flex items-center justify-center" :class="cat.iconBg">
            <i :class="cat.icon + ' text-lg'"></i>
          </div>
          <div>
            <h4 class="text-sm font-semibold text-gray-800">{{ cat.name }}</h4>
            <p class="text-xs text-gray-400">{{ cat.count }} 个Bug</p>
          </div>
        </div>
        <p class="text-xs text-gray-500 mb-3">{{ cat.desc }}</p>
        <div class="flex flex-wrap gap-1">
          <span v-for="tag in cat.tags" :key="tag" class="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded">{{ tag }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const categories = [
  { name: '逻辑错误', count: 34, icon: 'ri-code-s-slash-line', iconBg: 'bg-blue-100 text-blue-600', desc: '代码逻辑判断错误、算法实现有误、条件分支遗漏等问题', tags: ['空指针', '条件判断', '循环错误'] },
  { name: '接口异常', count: 22, icon: 'ri-api-line', iconBg: 'bg-purple-100 text-purple-600', desc: 'API返回错误码、接口超时、参数校验失败、数据格式不一致', tags: ['500错误', '超时', '参数错误'] },
  { name: 'UI问题', count: 18, icon: 'ri-layout-line', iconBg: 'bg-pink-100 text-pink-600', desc: '页面样式错乱、响应式布局问题、交互体验异常、浏览器兼容性', tags: ['样式错乱', '响应式', '兼容性'] },
  { name: '性能问题', count: 15, icon: 'ri-speed-line', iconBg: 'bg-red-100 text-red-600', desc: '页面加载慢、接口响应超时、内存泄漏、CPU占用过高', tags: ['慢查询', '内存泄漏', '资源占用'] },
  { name: '功能缺陷', count: 26, icon: 'ri-tools-line', iconBg: 'bg-amber-100 text-amber-600', desc: '功能实现与需求不符、边界情况未处理、数据处理异常', tags: ['边界处理', '需求偏差', '数据异常'] },
  { name: '安全漏洞', count: 5, icon: 'ri-shield-check-line', iconBg: 'bg-green-100 text-green-600', desc: 'SQL注入、XSS攻击、权限绕过、敏感信息泄露', tags: ['SQL注入', 'XSS', '权限'] },
]
</script>
