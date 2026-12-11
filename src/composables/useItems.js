import { ref, computed, onMounted } from 'vue';
import initialItems from '../data/items.json';

export function useItems() {
  const items = ref([]);
  const loading = ref(true);
  const error = ref(null);
  const currentFilter = ref('all');

  const fetchItems = () => {
    loading.value = true;
    error.value = null;
    
    setTimeout(() => {
      try {
        items.value = [...initialItems];
        loading.value = false;
      } catch (err) {
        console.error(err);
        error.value = "Не удалось загрузить данные";
        loading.value = false;
      }
    }, 1000);
  };

  const removeItem = (id) => {
    items.value = items.value.filter(item => item.id !== id);
  };

  const addItem = (title) => {
    const newId = items.value.length > 0 ? Math.max(...items.value.map(i => i.id)) + 1 : 1;
    items.value.push({
      id: newId,
      title: title,
      active: false 
    });
  };

  const visibleItems = computed(() => {
    if (currentFilter.value === 'all') {
      return items.value;
    }
    if (currentFilter.value === 'active') {
      return items.value.filter(item => item.active === true);
    }
    return items.value.filter(item => item.active !== true);
  });

  onMounted(() => {
    fetchItems();
  });

  return {
    items,
    loading,
    error,
    currentFilter,
    visibleItems,
    fetchItems,
    removeItem,
    addItem
  };
}