<template>
  <div class="flex h-screen overflow-hidden">
    <Sidebar />
    <div class="flex-1 flex flex-col overflow-hidden">
      <TopBar />
      <main class="flex-1 overflow-y-auto p-6">
        <router-view />
      </main>
    </div>

    <!-- AI Analysis Modal -->
    <Transition name="fade">
      <AiAnalysisModal v-if="showAiModal" @close="showAiModal = false" />
    </Transition>

    <!-- Bug Detail Modal -->
    <Transition name="fade">
      <BugDetailModal v-if="showDetailModal" @close="showDetailModal = false" />
    </Transition>
  </div>
</template>

<script setup>
import { provide, ref } from 'vue'
import Sidebar from './components/Sidebar.vue'
import TopBar from './components/TopBar.vue'
import AiAnalysisModal from './components/AiAnalysisModal.vue'
import BugDetailModal from './components/BugDetailModal.vue'

const showAiModal = ref(false)
const showDetailModal = ref(false)

provide('openAiModal', () => { showAiModal.value = true })
provide('openDetailModal', () => { showDetailModal.value = true })
</script>
