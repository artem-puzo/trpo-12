<template>
  <main class="app-container">
    <header>
      <h1>Менеджер задач</h1>
      <span>ТРПО</span>
    </header>

    <div v-if="loading" class="state-message">Загрузка данных...</div>
    
    <div v-else-if="error" class="state-message error">
      Ошибка: {{ error }}
      <button @click="fetchItems">Повторить</button>
    </div>

    <div v-else class="content">
      <div class="form-section">
        <input v-model="newItemTitle" type="text" placeholder="Новая задача..." @keyup.enter="handleAdd">
        <button @click="handleAdd">Добавить</button>
        <span v-if="formError" class="error-text">{{ formError }}</span>
      </div>

      <FilterPanel 
        :filters="filters" 
        :currentFilter="currentFilter"
        @change-filter="currentFilter = $event" 
      />

      <p>Найдено задач: {{ visibleItems.length }}</p>

      <ItemList 
        :items="visibleItems" 
        @delete-item="removeItem" 
      />
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue';
import { useItems } from './composables/useItems.js';
import FilterPanel from './components/FilterPanel.vue';
import ItemList from './components/ItemList.vue';
import initialFilters from './data/filters.json';

const { 
  loading, 
  error, 
  currentFilter, 
  visibleItems, 
  fetchItems, 
  removeItem, 
  addItem 
} = useItems();

const filters = ref([...initialFilters]);
const newItemTitle = ref('');
const formError = ref('');

const handleAdd = () => {
  if (!newItemTitle.value.trim()) {
    formError.value = 'Название задачи обязательно';
    return;
  }
  formError.value = '';
  addItem(newItemTitle.value);
  newItemTitle.value = '';
};
</script>

<style>
body {
  margin: 0;
  background: #f4f6fb;
  font-family: Arial, sans-serif;
  color: #1f2937;
}
.app-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}
header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 30px;
}
.form-section {
  margin-bottom: 20px;
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
}
.form-section input {
  padding: 8px 12px;
  border: 1px solid #ccc;
  border-radius: 6px;
  flex-grow: 1;
}
.form-section button {
  padding: 8px 16px;
  background: #315efb;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}
.error-text {
  color: red;
  font-size: 14px;
  width: 100%;
}
.state-message {
  padding: 40px;
  text-align: center;
  font-size: 18px;
}
.state-message.error {
  color: red;
}
</style>