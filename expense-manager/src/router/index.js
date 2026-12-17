import { createRouter, createWebHistory } from 'vue-router';
import Overview from '@/views/Overview.vue';
import New from '@/views/New.vue';

const routes = [
    { path: '/', name: 'overview', component: Overview },
    { path: '/new', name: 'new', component: New },
]

export default createRouter({
    history: createWebHistory(),
    routes
});
