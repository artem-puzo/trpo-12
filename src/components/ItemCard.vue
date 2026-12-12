<template>
  <div class="item-card">
    <div>
      <h3>{{ item.title || 'Без названия'  }}</h3>
      <p class="status">
        Статус: 
        <span>{{ item.active === undefined ? 'Неизвестно' : (item.active ? 'Активен' : 'Неактивен') }}</span>
      </p>
    </div>
    <button class="delete-btn" @click="emit('delete-item', item.id)">Удалить</button>
  </div>
</template>

<script setup>
defineProps({
  item: {
    type: Object,
    required: true
  } 
});

const emit = defineEmits(['delete-item']);
</script>

<style scoped>
.item-card {
  border: 1px solid #e5e7eb;
  padding: 15px;
  border-radius: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  margin-bottom: 10px;
}
.status span.new { color: #315efb; }
.status span.doing { color: #f59e0b; }
.status span.done { color: #10b981; }
.status span.unknown { color: #6b7280; }
.status span.active { color: #10b981; }
.status span.inactive { color: #ef4444; }

.delete-btn {
  background: #ef4444;
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
}
</style>