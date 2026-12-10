<template>
  <div class="item-list">
    <div v-if="items.length === 0" class="empty-state">
      Нет задач для отображения.
    </div>
    <ItemCard
      v-for="item in items"
      :key="item.id"
      :item="item"
      @delete-item="$emit('delete-item', $event)"
    />
  </div>
</template>

<script>
import ItemCard from './ItemCard.vue';

export default {
  name: 'ItemList',
  components: { ItemCard },
  props: {
    items: {
      type: Array,
      required: true
    }
  },
  emits: ['delete-item']
}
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