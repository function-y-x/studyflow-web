<script setup>
import { computed } from 'vue'
import { useStudyStore } from '../stores/study'
import PageHeader from '../components/PageHeader.vue'
import StatCard from '../components/StatCard.vue'
import ProgressRing from '../components/ProgressRing.vue'
import TaskItem from '../components/TaskItem.vue'
import AppIcon from '../components/AppIcon.vue'

const store = useStudyStore()
const todayLabel = new Intl.DateTimeFormat('zh-CN', {
  month: 'long',
  day: 'numeric',
  weekday: 'long',
}).format(new Date('2026-12-03T00:00:00'))

const weekPlanMinutes = computed(() =>
  store.tasks
    .filter((task) => task.status !== 'done')
    .reduce((total, task) => total + task.estimatedMinutes, 0),
)

const activity = [
  1, 2, 3, 2, 4, 3, 1, 0, 2, 3, 4, 2, 1, 3, 2, 4, 3, 1, 2, 3, 4, 2, 0, 2, 3, 4, 3, 2,
]
</script>

<template>
  <div class="page-wrap">
    <PageHeader
      :eyebrow="todayLabel"
      title="晚上好，傅昱翔"
      description="把注意力放在最重要的一件事上，今天也会稳稳前进。"
    >
      <template #actions>
        <RouterLink class="button primary" to="/tasks">
          <AppIcon name="plus" :size="18" /> 管理任务
        </RouterLink>
      </template>
    </PageHeader>

    <section class="stats-grid" aria-label="学习统计">
      <StatCard
        label="待办任务"
        :value="store.activeCount"
        note="其中 2 项为高优先级"
        icon="task"
      />
      <StatCard
        label="已完成"
        :value="store.completedCount"
        note="继续保持当前节奏"
        icon="check"
        tone="green"
      />
      <StatCard
        label="累计专注"
        :value="`${store.focusMinutes} 分钟`"
        note="来自已完成任务"
        icon="clock"
        tone="purple"
      />
      <StatCard
        label="本周计划"
        :value="`${weekPlanMinutes} 分钟`"
        note="可拆为多个专注时段"
        icon="calendar"
        tone="orange"
      />
    </section>

    <div class="dashboard-grid">
      <section class="panel tasks-panel">
        <header class="panel-header">
          <div>
            <p class="eyebrow">接下来</p>
            <h2>近期任务</h2>
          </div>
          <RouterLink to="/tasks" class="text-link"
            >查看全部 <AppIcon name="chevron" :size="16"
          /></RouterLink>
        </header>
        <div class="task-list">
          <TaskItem v-for="task in store.upcomingTasks" :key="task.id" :task="task" compact />
        </div>
      </section>

      <aside class="panel progress-panel">
        <p class="eyebrow">本周节奏</p>
        <h2>每一次完成都有迹可循</h2>
        <ProgressRing :value="store.completionRate" />
        <div class="progress-copy">
          <strong>{{ store.completedCount }} 项已完成</strong>
          <span>{{ store.activeCount }} 项正在计划中</span>
        </div>
        <div class="activity-block">
          <header><span>近四周学习活跃度</span><small>越深表示完成越多</small></header>
          <div class="activity-grid" aria-label="近四周学习活跃度">
            <i v-for="(level, index) in activity" :key="index" :data-level="level" />
          </div>
        </div>
      </aside>
    </div>
  </div>
</template>
