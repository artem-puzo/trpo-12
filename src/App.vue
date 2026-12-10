
<script>
import ItemCard from './components/ItemCard.vue'

export default {
  name: 'App',

  components: {
    ItemCard
  },

  data() {
    return {
      title: 'Guitar Store',

      items: [
        {
          id: 1,
          name: 'Fender Stratocaster',
          category: 'Electric Guitar',
          price: 1200
        },
        {
          id: 2,
          name: 'Gibson Les Paul',
          category: 'Electric Guitar',
          price: 2500
        },
        {
          id: 3,
          name: 'Marshall DSL40',
          category: 'Amplifier',
          price: 900
        },
        {
          id: 4,
          name: 'Superstrat kakashki',
          category: 'Electric Guitar',
          price: 1000
        }
      ]
    }
  }
}
</script>

<template>
  <main>
    <h1>{{ title }}</h1>

    <ItemCard
      v-for="item in items"
      :key="item.id"
      :item="item"
    />
  </main>
</template>

<style>
main {
  max-width: 1000px;
  margin: 50px auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

h1 {
  color: #42b883;
}
</style>
