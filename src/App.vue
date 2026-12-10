<template>
  <main class="app-container">
    <header>
      <h1>Менеджер задач</h1>
      <span>ТРПО</span>
    </header>

    <!-- Состояние загрузки -->
    <div v-if="loading" class="state-message">Загрузка данных...</div>
    
    <!-- Состояние ошибки -->
    <div v-else-if="error" class="state-message error">
      Ошибка: {{ error }}
      <button @click="fetchData">Повторить</button>
    </div>

    <!-- Основной интерфейс -->
    <div v-else class="content">
      <!-- Форма добавления -->
      <div class="form-section">
        <input 
          v-model="newItemTitle" 
          type="text" 
          placeholder="Новая задача..." 
          @keyup.enter="addItem"
        >
        <button @click="addItem">Добавить</button>
        <span v-if="formError" class="error-text">{{ formError }}</span>
      </div>

      <!-- Фильтры -->
      <FilterPanel 
        :filters="filters" 
        :currentFilter="currentFilter"
        @change-filter="currentFilter = $event" 
      />

      <!-- Счетчик -->
      <p>Найдено задач: {{ visibleItems.length }}</p>

      <!-- Список -->
      <ItemList 
        :items="visibleItems" 
        @delete-item="removeItem" 
      />
    </div>
  </main>
</template>

<script>
import FilterPanel from './components/FilterPanel.vue';
import ItemList from './components/ItemList.vue';
import initialItems from './data/items.json';
import initialFilters from './data/filters.json';

export default {
  name: 'App',
  components: {
    FilterPanel,
    ItemList
  },
  data() {
    return {
      items: [],
      filters: [],
      currentFilter: 'all',
      loading: true,
      error: null,
      newItemTitle: '',
      formError: ''
    };
  },
  computed: {
    visibleItems() {
      if (this.currentFilter === 'all') {
        return this.items;
      }
      return this.items.filter(item => item.status === this.currentFilter);
    }
  },
  mounted() {
    this.fetchData();
  },
  methods: {
    fetchData() {
      this.loading = true;
      this.error = null;
      // Имитация загрузки по сети
      setTimeout(() => {
        try {
          // В реальном проекте здесь был бы fetch()
          this.items = [...initialItems];
          this.filters = [...initialFilters];
          this.loading = false;
        } catch (err) {
          this.error = "Не удалось загрузить данные";
          this.loading = false;
        }
      }, 1000);
    },
    removeItem(id) {
      this.items = this.items.filter(item => item.id !== id);
    },
    addItem() {
      if (!this.newItemTitle.trim()) {
        this.formError = 'Название задачи обязательно';
        return;
      }
      this.formError = '';
      
      const newId = this.items.length > 0 ? Math.max(...this.items.map(i => i.id)) + 1 : 1;
      this.items.push({
        id: newId,
        title: this.newItemTitle,
        status: 'new',
        priority: 1
      });
      this.newItemTitle = '';
    }
  }
}
</script>

<style>
/* Базовые стили, близкие к примеру */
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