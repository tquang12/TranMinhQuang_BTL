import { createRouter, createWebHistory } from "vue-router";
import Home from "../components/Home.vue";
import Login from "../views/NguoiDung/Login.vue";
import Book from "../views/Books/Book.vue";
import Admin from "../components/Admin.vue"
import History from "../views/NguoiDung/History.vue";
import Profile from "../views/NguoiDung/Profile.vue";

const routes = [
  { path: "/", name: "Home", component: Home },
  { path: "/login", name: "Login", component: Login },
  { path: "/book", name: "Book", component: Book },
  { path: "/admin", name: "Admin", component: Admin },
  { path: "/history", name: "History", component: History },
  { path: "/profile", name: "Profile", component: Profile },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
