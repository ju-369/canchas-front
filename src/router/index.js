import { createRouter, createWebHistory } from 'vue-router'
import Reservations from '../views/Reservations.vue'

const routes = [
    {
        path: '/reservations',
        name: 'reservations',
        component: Reservations
    }
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
