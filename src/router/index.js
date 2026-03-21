import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue"; // 假設這是你的首頁

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    {
      path: "/gojuon",
      name: "gojuon",
      component: () => import("../views/Gojuon.vue"),
    },
    {
      path: "/katakanaView",
      name: "katakanaView",
      component: () => import("../views/KatakanaView.vue"),
    },
    {
      path: "/vocabView",
      name: "vocabView",
      component: () => import("../views/VocabView.vue"),
    },
  ],
});

export default router;
