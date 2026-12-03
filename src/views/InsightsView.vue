<script setup>
import { computed } from 'vue'
import { useStudyStore } from '../stores/study'
import PageHeader from '../components/PageHeader.vue'
import ProgressRing from '../components/ProgressRing.vue'

const store = useStudyStore()
const dailyMinutes = [45, 80, 30, 110, 65, 95, 40]
const maxDaily = Math.max(...dailyMinutes)

const courseStats = computed(() =>
  store.courses.map((course) => {
    const tasks = store.tasks.filter((task) => task.courseId === course.id)
    const done = tasks.filter((task) => task.status === 'done').length
    return {
      ...course,
      total: tasks.length,
      done,
      rate: tasks.length ? Math.round((done / tasks.length) * 100) : 0,
    }
  }),
)

const priorityMessage = computed(() => {
  const urgent = store.tasks.filter((task) => task.status !== 'done' && task.priority === 'high')
  return urgent.length
    ? `当前有 ${urgent.length} 项高优先级任务，建议先安排到精力最充沛的时间段。`
    : '高优先级任务已经清空，可以按截止日期推进其余计划。'
})
</script>

<template>
  <div class="page-wrap">
    <PageHeader
      eyebrow="数据反馈"
      title="学习洞察"
      description="用任务完成情况回顾学习节奏，让下一步安排更有依据。"
    />

    <div class="insight-grid">
      <section class="panel weekly-chart-panel">
        <header class="panel-header">
          <div>
            <p class="eyebrow">专注时长</p>
            <h2>近七日投入</h2>
          </div>
          <strong>465 <small>分钟</small></strong>
        </header>
        <div class="bar-chart" aria-label="近七日专注时长柱状图">
          <div v-for="(minutes, index) in dailyMinutes" :key="index" class="bar-item">
            <span class="bar-value">{{ minutes }}</span>
            <i :style="{ height: `${(minutes / maxDaily) * 100}%` }" />
            <small>{{ ['一', '二', '三', '四', '五', '六', '日'][index] }}</small>
          </div>
        </div>
      </section>

      <section class="panel completion-panel">
        <p class="eyebrow">总览</p>
        <h2>任务完成率</h2>
        <ProgressRing :value="store.completionRate" :size="150" />
        <p>{{ priorityMessage }}</p>
      </section>
    </div>

    <section class="panel course-analysis">
      <header class="panel-header">
        <div>
          <p class="eyebrow">横向对比</p>
          <h2>各课程任务进度</h2>
        </div>
      </header>
      <div class="analysis-list">
        <article v-for="course in courseStats" :key="course.id">
          <span
            class="course-badge small"
            :style="{ backgroundColor: `${course.color}18`, color: course.color }"
          >
            {{ course.short }}
          </span>
          <div>
            <header>
              <strong>{{ course.name }}</strong><small
                >{{ course.done }}/{{ course.total }} 项</small
              >
            </header>
            <div class="progress-line">
              <span :style="{ width: `${course.rate}%`, backgroundColor: course.color }" />
            </div>
          </div>
          <b>{{ course.rate }}%</b>
        </article>
      </div>
    </section>
  </div>
</template>
