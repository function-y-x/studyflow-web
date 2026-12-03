<script setup>
import { computed, ref, watch } from 'vue'
import { useStudyStore } from '../stores/study'
import PageHeader from '../components/PageHeader.vue'
import FilterToolbar from '../components/FilterToolbar.vue'
import TaskItem from '../components/TaskItem.vue'
import TaskForm from '../components/TaskForm.vue'
import AppIcon from '../components/AppIcon.vue'

const store = useStudyStore()
const formOpen = ref(false)
const search = ref('')
const status = ref('all')
const course = ref('all')
const sort = ref('due-asc')
const currentPage = ref(1)
const pageSize = 4

const priorityRank = { high: 0, medium: 1, low: 2 }

const filteredTasks = computed(() => {
  const keyword = search.value.trim().toLowerCase()
  return [...store.tasks]
    .filter((task) => !keyword || task.title.toLowerCase().includes(keyword))
    .filter((task) => status.value === 'all' || task.status === status.value)
    .filter((task) => course.value === 'all' || task.courseId === course.value)
    .sort((a, b) => {
      if (sort.value === 'priority') return priorityRank[a.priority] - priorityRank[b.priority]
      if (sort.value === 'created-desc') return b.createdAt.localeCompare(a.createdAt)
      return a.dueDate.localeCompare(b.dueDate)
    })
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredTasks.value.length / pageSize)))
const paginatedTasks = computed(() => {
  const start = (currentPage.value - 1) * pageSize
  return filteredTasks.value.slice(start, start + pageSize)
})

watch([search, status, course, sort], () => {
  currentPage.value = 1
})
watch(totalPages, (value) => {
  if (currentPage.value > value) currentPage.value = value
})

function removeTask(id) {
  if (window.confirm('确认删除这项任务吗？此操作会同步到本地存储。')) store.removeTask(id)
}
</script>

<template>
  <div class="page-wrap">
    <PageHeader
      eyebrow="计划与执行"
      title="任务管理"
      description="集中查看课程任务，通过筛选、排序和分页快速找到下一步。"
    >
      <template #actions>
        <button class="button primary" type="button" @click="formOpen = true">
          <AppIcon name="plus" :size="18" /> 新建任务
        </button>
      </template>
    </PageHeader>

    <section class="panel task-management-panel">
      <FilterToolbar
        v-model:search="search"
        v-model:status="status"
        v-model:course="course"
        v-model:sort="sort"
        :courses="store.courses"
      />

      <div class="results-summary">
        <span
          >找到 <strong>{{ filteredTasks.length }}</strong> 项任务</span
        >
        <button class="text-button" type="button" @click="store.resetDemoData">
          <AppIcon name="reset" :size="16" /> 恢复演示数据
        </button>
      </div>

      <div v-if="paginatedTasks.length" class="task-list management-list">
        <TaskItem
          v-for="task in paginatedTasks"
          :key="task.id"
          :task="task"
          show-delete
          @delete="removeTask"
        />
      </div>
      <div v-else class="empty-state">
        <span><AppIcon name="search" :size="26" /></span>
        <h2>没有找到符合条件的任务</h2>
        <p>尝试更换关键词或筛选条件。</p>
      </div>

      <footer v-if="filteredTasks.length" class="pagination">
        <button
          type="button"
          :disabled="currentPage === 1"
          aria-label="上一页"
          @click="currentPage--"
        >
          上一页
        </button>
        <button
          v-for="page in totalPages"
          :key="page"
          type="button"
          :class="{ active: currentPage === page }"
          :aria-current="currentPage === page ? 'page' : undefined"
          @click="currentPage = page"
        >
          {{ page }}
        </button>
        <button
          type="button"
          :disabled="currentPage === totalPages"
          aria-label="下一页"
          @click="currentPage++"
        >
          下一页
        </button>
      </footer>
    </section>

    <TaskForm :open="formOpen" @close="formOpen = false" />
  </div>
</template>
