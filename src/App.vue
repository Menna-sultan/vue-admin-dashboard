<template>
  <div>
    <HomePage/>

     <NavBar v-if="!this.$route.meta.hideNavbar" />
  <router-view></router-view>
   
  </div>
</template>

<script>
import HomePage from './components/HomePage.vue'
import NavBar from './components/pages/NavBar.vue'

  export default {
    name: 'App',
    components: {
      HomePage,
      NavBar
    }
    
  }
</script>

<style scoped>

</style>