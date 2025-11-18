<template>
  <div class="card bg-base-100 w-96 shadow-sm mx-auto my-10">
    <!-- single image instead of carousel -->
    <figure>
      <img :src="user.image" alt="User Image" class="w-full rounded-t-xl" />
    </figure>

    <div class="card-body">
      <h2 class="card-title">
        {{ user.firstName }} {{ user.lastName }}
        <div class="badge badge-secondary">{{ user.role }}</div>
      </h2>
      <p>Email: {{ user.email }}</p>
      <p><strong>Birthdate:</strong> {{ user.birthDate }}</p>
    <p><strong>Phone:</strong> {{ user.phone }}</p>
  
      <div class="card-actions justify-end">
        <div class="badge badge-neutral">ID: {{ user.id }}</div>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "UserDetails",
  data() {
    return {
      userId: "",
      user: {}
    };
  },
  methods: {
    getUserById() {
      this.userId = this.$route.params.id;
      axios
        .get(`http://localhost:3000/users/${this.userId}`)
        .then((res) => (this.user = res.data))
        .catch((err) => console.log(err));
    }
  },
  created() {
    this.getUserById();
  }
};
</script>

<style scoped></style>
