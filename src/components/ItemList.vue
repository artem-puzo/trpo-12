<template>
  <div class="item-list">
    <div v-if="items.length === 0" class="empty-state">
      Нет элементов для отображения.
    </div>
    <ItemCard
      v-for="item in items"
      :key="item.id"
      :item="item"
      @delete-item="emit('delete-item', $event)"
    />
  </div>
</template>

<script setup>
import ItemCard from './ItemCard.vue';

const props = defineProps({
  items: {
    type: Array,
    required: true
  }
});

const emit = defineEmits(['delete-item']);
</script>

<style scoped>
.empty-state {
  padding: 40px;
  text-align: center;
  background: #f9fafb;
  border: 2px dashed #d1d5db;
  border-radius: 10px;
  color: #6b7280;
}
</style>