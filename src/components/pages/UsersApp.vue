<template>
  <form class="max-w-md mx-auto mt-5">
    <label for="default-search"
      class="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white">Search</label>
    <div class="relative">
      <div class="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
        <svg class="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z" />
        </svg>
      </div>
      <input v-model="search" type="search" id="default-search"
        class="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
        placeholder="Search..." required />
    </div>
  </form>
<div class="relative overflow-x-auto my-5 w-full mx-auto rounded-2xl shadow-lg">
  <table class="w-full text-sm text-left rtl:text-right text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700">
    <!-- Gradient Header -->
    <thead class="text-xs uppercase bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
      <tr>
        <th scope="col" class="px-6 py-3">ID</th>
        <th scope="col" class="px-6 py-3">First Name</th>
        <th scope="col" class="px-6 py-3">Birth Date</th>
        <th scope="col" class="px-6 py-3">Phone</th>
        <th scope="col" class="px-6 py-3">Role</th>
        <th scope="col" class="px-6 py-3">Image</th>
        <th scope="col" class="px-6 py-3">Actions</th>
      </tr>
    </thead>

    <tbody>
      <!-- Loading -->
      <tr v-if="isLoading" class="bg-white dark:bg-gray-800">
        <td colspan="7" class="text-center py-6 font-bold text-gray-600 dark:text-gray-300">
          <div class="flex justify-center items-center flex-col gap-2">
            <div class="w-10 h-10 rounded-full border-b-2 border-blue-500 animate-spin"></div>
            <p>Users are loading...</p>
          </div>
        </td>
      </tr>

      <!-- Empty State -->
      <tr v-else-if="filteredUsers.length === 0" class="bg-white dark:bg-gray-800">
        <td colspan="7" class="text-center py-6 font-bold text-gray-400">
          {{ search ? `No Users Match your search "${search}"` : "No Users Found" }}
        </td>
      </tr>

      <!-- Data Rows -->
      <template v-else>
        <tr 
          v-for="user in filteredUsers" 
          :key="user.id"
          class="border-b border-gray-200 dark:border-gray-700 odd:bg-white even:bg-gray-50 dark:odd:bg-gray-800 dark:even:bg-gray-900 hover:bg-blue-50 dark:hover:bg-gray-700 transition"
        >
          <td class="px-6 py-4 font-medium">{{ user.id }}</td>
          <td class="px-6 py-4">{{ user.firstName }}</td>
          <td class="px-6 py-4">{{ user.birthDate }}</td>
          <td class="px-6 py-4">{{ user.phone }}</td>
          <td class="px-6 py-4">{{ user.role }}</td>
          <td class="px-6 py-4">
            <img :src="user.image" alt="User Image" class="w-12 h-12 rounded-full object-cover border" />
          </td>
          <td class="px-6 py-4">
            <div class="flex items-center space-x-3">
              <button 
                @click="deleteuser(user.id)"
                class="px-3 py-1 text-sm text-red-600 rounded-lg font-medium transition"
              >
                Delete
              </button>
              <router-link 
                :to="`/user/${user.id}`"
                class="px-3 py-1 text-sm text-green-600 rounded-lg font-medium transition"
              >
                Show
              </router-link>
              <router-link 
                :to="`/edit-user/${user.id}`"
                class="px-3 py-1 text-sm text-blue-600 rounded-lg font-medium transition"
              >
                Update
              </router-link>
            </div>
          </td>
        </tr>
      </template>
    </tbody>
  </table>
</div>


</template>

<script>
import axios from "axios";

export default {
  name: "UsersApp",
  data() {
    return {
      users: [],
      search: "",
       isLoading: true
    };
  },
  methods: {
  getAllUsers() {
    axios.get("http://localhost:3000/users")
      .then((res) => {
        this.users = res.data;
        this.isLoading = false;
      })
      .catch((err) => {
        console.log(err);
        this.isLoading = false;
      });
  },
  deleteuser(id) {  
    axios.delete(`http://localhost:3000/users/${id}`)
      .then(() => {
        this.users = this.users.filter((p) => p.id !== id);
      })
      .catch((err) => console.log(err));
  }
},
  created() {
    this.getAllUsers();
  },
  computed: {
    filteredUsers() {
      return this.users.filter((user) =>
        user.firstName.toLowerCase().includes(this.search.toLowerCase())
      );
    }
  }
};
</script>

<style scoped>
</style>
