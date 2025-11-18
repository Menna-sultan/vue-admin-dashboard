<template>
  <div class="w-full my-10">
    <form @submit.prevent="handleUpdate">
      <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 mx-auto">
        <legend class="fieldset-legend">Edit User</legend>

        <label class="label">First Name</label>
        <input type="text" class="input" v-model="formValues.firstName" />

        <label class="label">Last Name</label>
        <input type="text" class="input" v-model="formValues.lastName" />

        <label class="label">Email</label>
        <input type="email" class="input" v-model="formValues.email" />
            <label class="label">Phone</label>
    <input type="text" class="input" v-model="formValues.phone" />


        <label class="label">Role</label>
        <select class="select select-bordered w-full" v-model="formValues.role">
          <option value="admin">Admin</option>
          <option value="moderator">Moderator</option>
          <option value="user">User</option>
        </select>

        <label class="label">Image URL</label>
        <input type="text" class="input" v-model="formValues.image" />

        <button class="btn btn-neutral mt-4">Update</button>
      </fieldset>
    </form>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "EditUser",
  data() {
    return {
      userId: this.$route.params.id,
      formValues: {
        firstName: "",
        lastName: "",
        email: "",
        role: "user",
        image: ""
      }
    };
  },
  methods: {
    getUser() {
      axios
        .get(`http://localhost:3000/users/${this.userId}`)
        .then((res) => (this.formValues = res.data))
        .catch((err) => console.log(err));
    },
    handleUpdate() {
      axios
        .put(`http://localhost:3000/users/${this.userId}`, this.formValues)
        .then(() => {
          this.$router.push("/users");
        })
        .catch((err) => console.log(err));
    }
  },
  created() {
    this.getUser();
  }
};
</script>
