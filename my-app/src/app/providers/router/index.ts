import { createRouter, createWebHistory } from "vue-router";

import { HomePage } from "@/pages/home";

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomePage,
    },
    {
      path: "/about",
      name: "about",
      // Route-level code splitting: the About page is loaded lazily.
      component: () => import("@/pages/about").then((m) => m.AboutPage),
    },
  ],
});
