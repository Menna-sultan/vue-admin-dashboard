import { createApp } from "vue";
import App from "./App.vue";
import { createRouter, createWebHistory } from "vue-router";
import AddUser from"./components/pages/AddUser.vue";
import UsersApp from "./components/pages/UsersApp.vue";
import EditUser from "./components/pages/EditUser.vue"
const HomePage = () => import("./components/HomePage.vue");



import NotFound from "./components/pages/NotFound.vue";
import UserstsDetails from "./components/pages/userstsDetails.vue";

const routes = [
  { path: "/", component: HomePage, alias: "/home" },
  { path: "/Users", component: UsersApp },
   { path: "/AddUser", component: AddUser }, 
  { path: "/user/:id", component: UserstsDetails },
    { path: "/edit-user/:id", component: EditUser },
  {
    path: "/:pathMatch(.*)*",
    component: NotFound,
    meta: {
      hideNavbar: true,
    },
  },
];

const router = createRouter({ history: createWebHistory(), routes });

createApp(App).use(router).mount("#app");
