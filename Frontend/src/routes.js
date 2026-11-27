import { createRouter, createWebHistory } from "vue-router";

const routes = [
    {path:"/", name:"Index", component:"t"}
];

export const router = createRouter({
    history: createWebHistory(),
    routes
});
