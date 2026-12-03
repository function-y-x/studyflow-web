<script setup>
import AppIcon from './AppIcon.vue'

const navItems = [
  { name: 'dashboard', label: '学习总览', icon: 'home' },
  { name: 'tasks', label: '任务管理', icon: 'task' },
  { name: 'courses', label: '课程进度', icon: 'course' },
  { name: 'insights', label: '学习洞察', icon: 'chart' },
]
</script>

<template>
  <div class="app-shell">
    <aside class="sidebar" aria-label="主导航">
      <RouterLink class="brand" to="/" aria-label="学迹首页">
        <span class="brand-mark">迹</span>
        <span>
          <strong>学迹</strong>
          <small>StudyFlow</small>
        </span>
      </RouterLink>

      <nav class="nav-list">
        <RouterLink
          v-for="item in navItems"
          :key="item.name"
          :to="{ name: item.name }"
          class="nav-item"
        >
          <AppIcon :name="item.icon" />
          <span>{{ item.label }}</span>
        </RouterLink>
      </nav>

      <div class="sidebar-note">
        <span class="note-icon"><AppIcon name="spark" :size="18" /></span>
        <strong>今日小提示</strong>
        <p>先完成一个 25 分钟的专注时段，再查看新消息。</p>
      </div>

      <div class="profile-card">
        <span class="avatar">FY</span>
        <span>
          <strong>傅昱翔</strong>
          <small>保持专注，第 6 天</small>
        </span>
      </div>
    </aside>

    <main class="main-content">
      <slot />
    </main>

    <nav class="mobile-nav" aria-label="移动端主导航">
      <RouterLink v-for="item in navItems" :key="item.name" :to="{ name: item.name }">
        <AppIcon :name="item.icon" :size="19" />
        <span>{{ item.label.slice(0, 2) }}</span>
      </RouterLink>
    </nav>
  </div>
</template>
