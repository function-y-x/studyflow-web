import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { courses, seedTasks } from '../data/mockData'

const STORAGE_KEY = 'studyflow.tasks.v1'

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : seedTasks
  } catch {
    return seedTasks
  }
}

export const useStudyStore = defineStore('study', () => {
  const tasks = ref(loadTasks())
  const toast = ref({ visible: false, message: '', type: 'success' })
  let toastTimer

  const completedCount = computed(() => tasks.value.filter((task) => task.status === 'done').length)
  const activeCount = computed(() => tasks.value.length - completedCount.value)
  const completionRate = computed(() =>
    tasks.value.length ? Math.round((completedCount.value / tasks.value.length) * 100) : 0,
  )
  const focusMinutes = computed(() =>
    tasks.value
      .filter((task) => task.status === 'done')
      .reduce((total, task) => total + Number(task.estimatedMinutes || 0), 0),
  )

  const upcomingTasks = computed(() =>
    [...tasks.value]
      .filter((task) => task.status !== 'done')
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
      .slice(0, 4),
  )

  function getCourse(courseId) {
    return courses.find((course) => course.id === courseId)
  }

  function showToast(message, type = 'success') {
    clearTimeout(toastTimer)
    toast.value = { visible: true, message, type }
    toastTimer = setTimeout(() => {
      toast.value.visible = false
    }, 2600)
  }

  function addTask(payload) {
    tasks.value.unshift({
      ...payload,
      id: `task-${Date.now()}`,
      status: 'todo',
      createdAt: new Date().toISOString(),
      estimatedMinutes: Number(payload.estimatedMinutes),
    })
    showToast('任务已添加到学习计划')
  }

  function updateTaskStatus(id, status) {
    const target = tasks.value.find((task) => task.id === id)
    if (!target) return
    target.status = status
    showToast(status === 'done' ? '太棒了，任务已完成' : '任务状态已更新')
  }

  function removeTask(id) {
    tasks.value = tasks.value.filter((task) => task.id !== id)
    showToast('任务已删除', 'neutral')
  }

  function resetDemoData() {
    tasks.value = structuredClone(seedTasks)
    showToast('演示数据已恢复')
  }

  watch(
    tasks,
    (value) => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
    },
    { deep: true },
  )

  return {
    tasks,
    courses,
    toast,
    completedCount,
    activeCount,
    completionRate,
    focusMinutes,
    upcomingTasks,
    getCourse,
    addTask,
    updateTaskStatus,
    removeTask,
    resetDemoData,
  }
})
