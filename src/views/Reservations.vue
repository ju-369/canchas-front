<script setup>
import { ref, onMounted } from 'vue'
import { getReservations } from '../services/reservation.service'
import '../assets/tailwind.css'

const reservations = ref([])
const loading = ref(true)

onMounted(async () => {
  reservations.value = await getReservations()
  loading.value = false
})
</script>

<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Reservas</h1>

    <div v-if="loading">Cargando...</div>

    <table
      v-else
      class="min-w-full border border-gray-300 text-sm"
    >
      <thead class="bg-gray-100">
        <tr>
          <th class="border px-2 py-1">ID</th>
          <th class="border px-2 py-1">Cancha</th>
          <th class="border px-2 py-1">Inicio</th>
          <th class="border px-2 py-1">Fin</th>
          <th class="border px-2 py-1">Estado</th>
          <th class="border px-2 py-1">Pagado</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="r in reservations"
          :key="r.id"
        >
          <td class="border px-2 py-1">{{ r.id }}</td>
          <td class="border px-2 py-1">{{ r.court_id }}</td>
          <td class="border px-2 py-1">{{ r.start_time }}</td>
          <td class="border px-2 py-1">{{ r.end_time }}</td>
          <td class="border px-2 py-1">{{ r.status }}</td>
          <td class="border px-2 py-1">
            {{ r.paid ? 'Sí' : 'No' }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
