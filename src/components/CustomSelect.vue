<template>
  <div class="custom-select" :class="{ open: isOpen }" ref="wrapper">
    <div class="select-trigger" @click="isOpen = !isOpen">
      <span :class="{ placeholder: !modelValue && modelValue !== 0 }">
        {{ displayText }}
      </span>
      <span class="select-arrow">▾</span>
    </div>
    <Transition name="dropdown">
      <div v-if="isOpen" class="select-dropdown">
        <div
          v-for="opt in options"
          :key="opt.value"
          class="select-option"
          :class="{ active: opt.value === modelValue }"
          @click="select(opt)"
        >
          {{ opt.text }}
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  modelValue: { default: '' },
  options: { type: Array, default: () => [] },
  placeholder: { type: String, default: '请选择' },
})

const emit = defineEmits(['update:modelValue'])
const isOpen = ref(false)
const wrapper = ref(null)

const displayText = computed(() => {
  if (props.modelValue === '' || props.modelValue === null || props.modelValue === undefined) {
    return props.placeholder
  }
  const found = props.options.find(o => o.value === props.modelValue)
  return found ? found.text : props.modelValue
})

function select(opt) {
  emit('update:modelValue', opt.value)
  isOpen.value = false
}

function onClickOutside(e) {
  if (wrapper.value && !wrapper.value.contains(e.target)) {
    isOpen.value = false
  }
}

onMounted(() => document.addEventListener('click', onClickOutside))
onUnmounted(() => document.removeEventListener('click', onClickOutside))
</script>

<style scoped>
.custom-select {
  position: relative;
  width: 100%;
}

.select-trigger {
  height: 42px;
  padding: 0 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  font-size: 14px;
  color: var(--color-text);
  transition: border-color 0.2s, box-shadow 0.2s;
}

.custom-select.open .select-trigger {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 2px rgba(196, 26, 26, 0.1);
}

.select-trigger:hover {
  border-color: var(--color-gold);
}

.placeholder {
  color: #bbb;
}

.select-arrow {
  color: var(--color-text-secondary);
  font-size: 12px;
  transition: transform 0.2s;
}

.custom-select.open .select-arrow {
  transform: rotate(180deg);
}

.select-dropdown {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  background: #fff;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
  z-index: 100;
  max-height: 240px;
  overflow-y: auto;
  padding: 4px 0;
}

.select-dropdown::-webkit-scrollbar {
  width: 4px;
}

.select-dropdown::-webkit-scrollbar-thumb {
  background: var(--color-border);
  border-radius: 2px;
}

.select-option {
  padding: 10px 14px;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.15s, color 0.15s;
  color: var(--color-text);
}

.select-option:hover {
  background: var(--color-bg);
  color: var(--color-primary);
}

.select-option.active {
  color: var(--color-primary);
  font-weight: 500;
  background: rgba(196, 26, 26, 0.05);
}

/* 下拉动画 */
.dropdown-enter-active { transition: opacity 0.2s, transform 0.2s; }
.dropdown-leave-active { transition: opacity 0.15s, transform 0.15s; }
.dropdown-enter-from, .dropdown-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
