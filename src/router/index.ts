import { createRouter, createMemoryHistory } from "vue-router";
const routes = [
  {
    path: "/",
    name: "Main",
    compoenent: () => import("../pages/Main.vue"),
  },
  {
    path: "/login",
    name: "Login",
    compoenent: () => import("../pages/login/login.vue"),
  },
];
const router = createRouter({
  history: createMemoryHistory(),
  routes,
});

export default router;
