<script setup>
import { reactive, ref } from 'vue'
import { useStudyStore } from '../stores/study'
import AppIcon from './AppIcon.vue'

defineProps({ open: { type: Boolean, required: true } })
const emit = defineEmits(['close'])
const store = useStudyStore()
const errors = ref({})

const initialForm = () => ({
  title: '',
  courseId: '',
  dueDate: '',
  priority: 'medium',
  estimatedMinutes: 45,
  note: '',
})
const form = reactive(initialForm())

function validate() {
  const next = {}
  if (form.title.trim().length < 2) next.title = '任务名称至少需要 2 个字'
  if (!form.courseId) next.courseId = '请选择所属课程'
  if (!form.dueDate) next.dueDate = '请选择截止日期'
  if (Number(form.estimatedMinutes) < 10 || Number(form.estimatedMinutes) > 480) {
    next.estimatedMinutes = '预计时长需在 10 到 480 分钟之间'
  }
  errors.value = next
  return Object.keys(next).length === 0
}

function submit() {
  if (!validate()) return
  store.addTask({ ...form, title: form.title.trim(), note: form.note.trim() })
  Object.assign(form, initialForm())
  errors.value = {}
  emit('close')
}
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="open" class="modal-backdrop" @click.self="$emit('close')">
        <section
          class="task-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="task-form-title"
        >
          <header>
            <div>
              <p class="eyebrow">新的学习安排</p>
              <h2 id="task-form-title">创建任务</h2>
            </div>
            <button class="icon-button" type="button" aria-label="关闭" @click="$emit('close')">
              <AppIcon name="close" />
            </button>
          </header>

          <form novalidate @submit.prevent="submit">
            <label class="field full">
              <span>任务名称 <b>*</b></span>
              <input
                v-model="form.title"
                type="text"
                placeholder="例如：完成课程项目的筛选功能"
                :aria-invalid="Boolean(errors.title)"
              />
              <small v-if="errors.title" class="field-error">{{ errors.title }}</small>
            </label>

            <label class="field full">
              <span>所属课程 <b>*</b></span>
              <select v-model="form.courseId" :aria-invalid="Boolean(errors.courseId)">
                <option value="" disabled>请选择课程</option>
                <option v-for="course in store.courses" :key="course.id" :value="course.id">
                  {{ course.name }}
                </option>
              </select>
              <small v-if="errors.courseId" class="field-error">{{ errors.courseId }}</small>
            </label>

            <label class="field">
              <span>截止日期 <b>*</b></span>
              <input v-model="form.dueDate" type="date" :aria-invalid="Boolean(errors.dueDate)" />
              <small v-if="errors.dueDate" class="field-error">{{ errors.dueDate }}</small>
            </label>

            <label class="field">
              <span>优先级</span>
              <select v-model="form.priority">
                <option value="high">高优先级</option>
                <option value="medium">中优先级</option>
                <option value="low">低优先级</option>
              </select>
            </label>

            <label class="field full">
              <span>预计时长（分钟）</span>
              <input
                v-model.number="form.estimatedMinutes"
                type="number"
                min="10"
                max="480"
                step="5"
                :aria-invalid="Boolean(errors.estimatedMinutes)"
              />
              <small v-if="errors.estimatedMinutes" class="field-error">
                {{ errors.estimatedMinutes }}
              </small>
            </label>

            <label class="field full">
              <span>备注</span>
              <textarea
                v-model="form.note"
                rows="3"
                placeholder="补充验收标准、资料位置或提醒事项"
              />
            </label>

            <footer>
              <button class="button secondary" type="button" @click="$emit('close')">取消</button>
              <button class="button primary" type="submit">保存任务</button>
            </footer>
          </form>
        </section>
      </div>
    </Transition>
  </Teleport>
</template>
