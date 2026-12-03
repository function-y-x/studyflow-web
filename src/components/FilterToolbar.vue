<script setup>
import AppIcon from './AppIcon.vue'

const search = defineModel('search', { type: String })
const status = defineModel('status', { type: String })
const course = defineModel('course', { type: String })
const sort = defineModel('sort', { type: String })

defineProps({ courses: { type: Array, required: true } })
</script>

<template>
  <div class="filter-toolbar">
    <label class="search-control">
      <AppIcon name="search" :size="18" />
      <input v-model="search" type="search" placeholder="搜索任务名称…" aria-label="搜索任务" />
    </label>
    <select v-model="status" aria-label="按状态筛选">
      <option value="all">全部状态</option>
      <option value="todo">待开始</option>
      <option value="doing">进行中</option>
      <option value="done">已完成</option>
    </select>
    <select v-model="course" aria-label="按课程筛选">
      <option value="all">全部课程</option>
      <option v-for="item in courses" :key="item.id" :value="item.id">{{ item.name }}</option>
    </select>
    <select v-model="sort" aria-label="任务排序">
      <option value="due-asc">截止日期从近到远</option>
      <option value="priority">优先级从高到低</option>
      <option value="created-desc">最新创建优先</option>
    </select>
  </div>
</template>
