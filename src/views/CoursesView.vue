<script setup>
import { useStudyStore } from '../stores/study'
import PageHeader from '../components/PageHeader.vue'
import CourseCard from '../components/CourseCard.vue'

const store = useStudyStore()
</script>

<template>
  <div class="page-wrap">
    <PageHeader
      eyebrow="课程维度"
      title="课程进度"
      description="把分散的任务聚合到课程，观察进度并发现需要优先投入的方向。"
    />

    <section class="course-grid" aria-label="课程列表">
      <CourseCard v-for="course in store.courses" :key="course.id" :course="course" />
    </section>

    <section class="panel course-tip-panel">
      <div>
        <p class="eyebrow">使用建议</p>
        <h2>课程进度不是“任务数量”的竞赛</h2>
      </div>
      <p>
        高难度任务可以拆成 25 到 50
        分钟的小步骤。完成一个步骤后及时更新状态，仪表盘和洞察页会自动同步。
      </p>
    </section>
  </div>
</template>
