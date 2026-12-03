<script setup>
import { computed } from 'vue'
import { useStudyStore } from '../stores/study'
import AppIcon from './AppIcon.vue'

const props = defineProps({ course: { type: Object, required: true } })
const store = useStudyStore()

const courseTasks = computed(() => store.tasks.filter((task) => task.courseId === props.course.id))
const completed = computed(() => courseTasks.value.filter((task) => task.status === 'done').length)
const progress = computed(() =>
  courseTasks.value.length ? Math.round((completed.value / courseTasks.value.length) * 100) : 0,
)
const nextTask = computed(
  () =>
    [...courseTasks.value]
      .filter((task) => task.status !== 'done')
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate))[0],
)
</script>

<template>
  <article class="course-card" :style="{ '--course-color': course.color }">
    <header>
      <span class="course-badge">{{ course.short }}</span>
      <span class="course-count">{{ completed }}/{{ courseTasks.length }} 项完成</span>
    </header>
    <h2>{{ course.name }}</h2>
    <p>{{ course.teacher }} · {{ course.room }}</p>
    <div class="progress-line" :aria-label="`课程进度 ${progress}%`">
      <span :style="{ width: `${progress}%` }" />
    </div>
    <strong class="progress-label">{{ progress }}% <small>完成进度</small></strong>
    <div class="next-task">
      <AppIcon name="calendar" :size="17" />
      <span v-if="nextTask"><small>下一项</small>{{ nextTask.title }}</span>
      <span v-else><small>课程状态</small>当前任务已全部完成</span>
    </div>
  </article>
</template>
