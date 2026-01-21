<template>
  <div>
    <nav class="bg-gray-800 text-white p-4">
      <router-link
        to="/reservations"
        class="hover:underline"
      >
        Reservas
      </router-link>
    </nav>

    <router-view />
  </div>
</template>
