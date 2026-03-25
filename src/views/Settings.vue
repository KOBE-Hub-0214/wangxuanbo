<template>
  <div>
    <div class="grid grid-cols-2 gap-5">
      <!-- API Config -->
      <div class="card p-5">
        <h3 class="text-sm font-semibold text-gray-800 mb-4 flex items-center gap-2"><i class="ri-link text-blue-500"></i> API数据源配置</h3>
        <div class="space-y-4">
          <div>
            <label class="text-xs text-gray-500 block mb-1">外部系统API地址</label>
            <input type="text" v-model="apiUrl" class="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label class="text-xs text-gray-500 block mb-1">API Token</label>
            <input type="password" v-model="apiToken" class="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label class="text-xs text-gray-500 block mb-1">同步频率</label>
            <select v-model="syncFreq" class="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>实时同步</option>
              <option>每5分钟</option>
              <option>每30分钟</option>
              <option>每小时</option>
            </select>
          </div>
          <div class="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <span class="text-sm text-green-700 flex items-center gap-2"><i class="ri-checkbox-circle-line"></i> 连接状态: 正常</span>
            <button class="text-xs px-3 py-1 border border-green-300 text-green-700 rounded hover:bg-green-100">测试连接</button>
          </div>
        </div>
      </div>

      <!-- Notification Config -->
      <div class="card p-5">
        <h3 class="text-sm font-semibold text-gray-800 mb-4 flex items-center gap-2"><i class="ri-notification-3-line text-amber-500"></i> 告警通知设置</h3>
        <div class="space-y-4">
          <div class="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
            <div class="flex items-center gap-3">
              <i class="ri-mail-line text-lg text-gray-500"></i>
              <div>
                <p class="text-sm font-medium text-gray-800">邮件通知</p>
                <p class="text-xs text-gray-400">严重和高级Bug触发邮件通知</p>
              </div>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" v-model="emailEnabled" class="sr-only peer" />
              <div class="w-9 h-5 bg-gray-200 peer-checked:bg-blue-600 rounded-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] peer-checked:after:translate-x-full after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all"></div>
            </label>
          </div>
          <div class="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
            <div class="flex items-center gap-3">
              <i class="ri-chat-3-line text-lg text-blue-500"></i>
              <div>
                <p class="text-sm font-medium text-gray-800">飞书通知</p>
                <p class="text-xs text-gray-400">通过飞书机器人推送告警消息</p>
              </div>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" v-model="feishuEnabled" class="sr-only peer" />
              <div class="w-9 h-5 bg-gray-200 peer-checked:bg-blue-600 rounded-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] peer-checked:after:translate-x-full after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all"></div>
            </label>
          </div>
          <div>
            <label class="text-xs text-gray-500 block mb-1">飞书Webhook地址</label>
            <input type="text" v-model="feishuWebhook" class="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label class="text-xs text-gray-500 block mb-1">告警触发条件</label>
            <div class="flex gap-2 flex-wrap">
              <label class="flex items-center gap-1 text-xs text-gray-600"><input type="checkbox" checked class="rounded" /> 严重Bug</label>
              <label class="flex items-center gap-1 text-xs text-gray-600"><input type="checkbox" checked class="rounded" /> 高级Bug</label>
              <label class="flex items-center gap-1 text-xs text-gray-600"><input type="checkbox" class="rounded" /> 重复Bug</label>
              <label class="flex items-center gap-1 text-xs text-gray-600"><input type="checkbox" class="rounded" /> Bug激增</label>
            </div>
          </div>
        </div>
      </div>

      <!-- AI Config -->
      <div class="card p-5">
        <h3 class="text-sm font-semibold text-gray-800 mb-4 flex items-center gap-2"><i class="ri-robot-line text-purple-500"></i> AI分析配置</h3>
        <div class="space-y-4">
          <div class="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
            <div>
              <p class="text-sm font-medium text-gray-800">自动分析</p>
              <p class="text-xs text-gray-400">新Bug导入后自动触发AI分析</p>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" v-model="autoAnalysis" class="sr-only peer" />
              <div class="w-9 h-5 bg-gray-200 peer-checked:bg-blue-600 rounded-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] peer-checked:after:translate-x-full after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all"></div>
            </label>
          </div>
          <div>
            <label class="text-xs text-gray-500 block mb-1">AI模型</label>
            <select v-model="aiModel" class="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>Claude Opus 4.6</option>
              <option>Claude Sonnet 4.6</option>
              <option>GPT-4o</option>
            </select>
          </div>
          <div>
            <label class="text-xs text-gray-500 block mb-1">详细报告触发条件</label>
            <select v-model="detailTrigger" class="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              <option>严重级别Bug自动生成</option>
              <option>高级及以上自动生成</option>
              <option>仅手动触发</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Permission Config -->
      <div class="card p-5">
        <h3 class="text-sm font-semibold text-gray-800 mb-4 flex items-center gap-2"><i class="ri-shield-user-line text-green-500"></i> 权限管理</h3>
        <div class="space-y-3">
          <div class="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
            <div>
              <p class="text-sm font-medium text-gray-800">技术负责人</p>
              <p class="text-xs text-gray-400">查看全部成员数据、管理系统设置</p>
            </div>
            <span class="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded">2 人</span>
          </div>
          <div class="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
            <div>
              <p class="text-sm font-medium text-gray-800">普通开发者</p>
              <p class="text-xs text-gray-400">仅查看本人Bug数据和分析报告</p>
            </div>
            <span class="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">8 人</span>
          </div>
          <button class="w-full py-2 border border-dashed border-gray-300 rounded-lg text-xs text-gray-500 hover:bg-gray-50 flex items-center justify-center gap-1">
            <i class="ri-add-line"></i> 添加角色
          </button>
        </div>
      </div>
    </div>

    <div class="mt-5 flex justify-end">
      <button class="px-6 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700">保存设置</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const apiUrl = ref('https://api.example.com/bugs')
const apiToken = ref('sk-xxxxxxxxxx')
const syncFreq = ref('实时同步')
const emailEnabled = ref(true)
const feishuEnabled = ref(true)
const feishuWebhook = ref('https://open.feishu.cn/open-apis/bot/v2/hook/xxx')
const autoAnalysis = ref(true)
const aiModel = ref('Claude Opus 4.6')
const detailTrigger = ref('严重级别Bug自动生成')
</script>
