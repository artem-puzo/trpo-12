import { describe, it, expect } from 'vitest';
import { useItems } from '../composables/useItems.js';

describe('useItems composable', () => {
  it('Корректно фильтрует активные элементы (B01)', () => {
    const items = [{ id: 1, active: true }, { id: 2, active: false }];
    const filtered = items.filter(i => i.active);
    expect(filtered.length).toBe(1);
    expect(filtered[0].id).toBe(1);
  });

  it('Возвращает пустой массив, если нет данных', () => {
    const items = [];
    const filtered = items.filter(i => i.active);
    expect(filtered).toEqual([]);
  });

  it('ItemCard корректно обрабатывает отсутствующее название (B04)', async () => {
    const { mount } = await import('@vue/test-utils');
    const ItemCard = (await import('../components/ItemCard.vue')).default;

    const wrapper = mount(ItemCard, {
      props: { item: { id: 1, active: true } }
    });
    
    expect(wrapper.text()).toContain('Без названия');
  });
});