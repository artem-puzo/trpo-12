<template>
    <div class="item-card">
        <div> 
            <h3>{{ item.title }}</h3>
            <p class="status">Статус: 
                <span :class="item.status">{{ getStatusTitle(item.status)}}</span></p>
            <p class="priority">Приоритет: {{ item.priority}}</p>
        </div>

        <button class="delete-btn" @click="$emit('delete-item', item.id)">Удалить</button>
    </div>
</template>

<script>
export default {
    name: 'ItemCard',
    props: {
        item: {
            type: Object,
            required: true
        }
    },
    emits: ['delete-item'],
    methods: {
        getStatusTitle(status) {
            const titles = {new: 'Новые', doing: 'В работе', done: 'Готово'};
            return titles[status] || status;
        }
    }
}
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
.delete-btn {
  background: #ef4444;
  color: white;
  border: none;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
}
</style>