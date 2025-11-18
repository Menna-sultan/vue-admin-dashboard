<template>
  <div class="w-full my-10">
    <form @submit.prevent="handleSubmit">
      <fieldset class="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 mx-auto">
        <legend class="fieldset-legend">Add User</legend>

        <label class="label">First Name</label>
        <input type="text" class="input" placeholder="First Name" v-model="formValues.firstName" />

        <label class="label">Last Name</label>
        <input type="text" class="input" placeholder="Last Name" v-model="formValues.lastName" />

        <label class="label">Email</label>
        <input type="email" class="input" placeholder="Email" v-model="formValues.email" />
    

              <label class="label">Phone</label>
      <input type="text" class="input" v-model="formValues.phone" />

 
      <label class="label">Birth Date</label>
      <input type="date" class="input" v-model="formValues.birthDate" />

        <label class="label">Role</label>
        <select class="select select-bordered w-full" v-model="formValues.role">
          <option value="admin">Admin</option>
          <option value="moderator">Moderator</option>
          <option value="user">User</option>
        </select>

        <label class="label">Image URL</label>
        <input type="text" class="input" placeholder="Image URL" v-model="formValues.image" />

        <button class="btn btn-neutral mt-4">Submit</button>
      </fieldset>
    </form>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "AddUser",
  data() {
    return {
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
    handleSubmit() {
      axios
        .post("http://localhost:3000/users", this.formValues)
        .then((res) => console.log(res.data))
        .catch((err) => console.log(err));

      this.$router.push("/users");
    }
  }
};
</script>

<style scoped></style>
