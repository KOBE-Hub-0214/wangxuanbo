import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import BugList from '../views/BugList.vue'
import Reports from '../views/Reports.vue'
import Categories from '../views/Categories.vue'
import TeamStats from '../views/TeamStats.vue'
import Settings from '../views/Settings.vue'

const routes = [
  { path: '/', name: 'dashboard', component: Dashboard, meta: { title: '仪表盘' } },
  { path: '/bugs', name: 'buglist', component: BugList, meta: { title: 'Bug列表' } },
  { path: '/reports', name: 'reports', component: Reports, meta: { title: '分析报告' } },
  { path: '/categories', name: 'categories', component: Categories, meta: { title: '分类管理' } },
  { path: '/team', name: 'team', component: TeamStats, meta: { title: '团队统计' } },
  { path: '/settings', name: 'settings', component: Settings, meta: { title: '系统设置' } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
