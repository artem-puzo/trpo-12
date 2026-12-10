<template>
  <div class="filter-panel">
    <button
      v-for="filter in filters"
      :key="filter.id"
      :class="{ active: currentFilter === filter.id }"
      @click="$emit('change-filter', filter.id)"
    >
      {{ filter.title }}
    </button>
  </div>
</template>

<script>
export default {
  name: 'FilterPanel',
  props: {
    filters: {
      type: Array,
      required: true
    },
    currentFilter: {
      type: String,
      required: true
    }
  },
  emits: ['change-filter']
}
</script>

<style scoped>
.filter-panel {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}
button {
  padding: 8px 16px;
  border: 1px solid #ccc;
  background: white;
  border-radius: 8px;
  cursor: pointer;
}
button.active {
  background: #315efb;
  color: white;
  border-color: #315efb;
}
</style>