<script setup>
import { computed } from 'vue'
import { useStudyStore } from '../stores/study'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  task: { type: Object, required: true },
  compact: { type: Boolean, default: false },
  showDelete: { type: Boolean, default: false },
})

defineEmits(['delete'])

const store = useStudyStore()
const course = computed(() => store.getCourse(props.task.courseId))

const dueText = computed(() => {
  const today = new Date('2026-12-03T00:00:00')
  const due = new Date(`${props.task.dueDate}T00:00:00`)
  const days = Math.ceil((due - today) / 86400000)
  if (days < 0) return `已逾期 ${Math.abs(days)} 天`
  if (days === 0) return '今天截止'
  if (days === 1) return '明天截止'
  return `${days} 天后截止`
})

const nextStatus = computed(() => (props.task.status === 'done' ? 'todo' : 'done'))
</script>

<template>
  <article :class="['task-item', { compact, completed: task.status === 'done' }]">
    <button
      class="check-button"
      type="button"
      :aria-label="task.status === 'done' ? '标记为未完成' : '标记为已完成'"
      @click="store.updateTaskStatus(task.id, nextStatus)"
    >
      <AppIcon v-if="task.status === 'done'" name="check" :size="15" />
    </button>
    <div class="task-main">
      <div class="task-title-row">
        <h3>{{ task.title }}</h3>
        <span :class="['priority-pill', `priority-${task.priority}`]">
          {{ { high: '高优先级', medium: '中优先级', low: '低优先级' }[task.priority] }}
        </span>
      </div>
      <div class="task-meta">
        <span class="course-dot" :style="{ backgroundColor: course?.color }" />
        <span>{{ course?.name }}</span>
        <span><AppIcon name="calendar" :size="15" /> {{ dueText }}</span>
        <span v-if="!compact"
          ><AppIcon name="clock" :size="15" /> {{ task.estimatedMinutes }} 分钟</span
        >
      </div>
    </div>
    <button
      v-if="showDelete"
      class="icon-button danger"
      type="button"
      aria-label="删除任务"
      @click="$emit('delete', task.id)"
    >
      <AppIcon name="trash" :size="18" />
    </button>
  </article>
</template>
