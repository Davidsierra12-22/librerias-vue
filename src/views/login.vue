<template>
  <div class="fullscreen bg-grey-2 flex flex-center">
    
    <q-card style="width: 100%; max-width: 400px; padding: 20px;" class="shadow-4">
      
      <q-card-section class="text-center">
        <h1 class="text-h4 q-ma-none text-primary text-weight-bold">Bienvenido</h1>
        <p class="text-grey-7 q-mt-sm">Ingresa al sistema de inventario</p>
      </q-card-section>

      <q-card-section class="q-gutter-md">
        <q-input 
          filled 
          v-model="usuario" 
          label="Nombre de usuario" 
          lazy-rules
        />

        <q-input 
          filled 
          type="password" 
          v-model="contrasena" 
          label="Contraseña" 
          lazy-rules
        />
      </q-card-section>

      <q-card-actions align="center" class="q-mt-md">
        <q-btn 
          label="Acceder" 
          color="primary" 
          class="full-width text-weight-bold"
          size="lg"
          @click="ingresarAlSistema" 
        />
      </q-card-actions>

    </q-card>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

// 1. Instanciamos el router para poder cambiar de pantalla
const router = useRouter();

// 2. Variables reactivas para conectar con los inputs (v-model)
const usuario = ref('');
const contrasena = ref('');

// 3. Esta es la función que se ejecuta al darle clic al botón
const ingresarAlSistema = () => {
  console.log("¡Clic en el botón! Intentando ingresar...");
  
  // Como no hay base de datos, redirigimos directo a la ruta del inventario
  // Recuerda que en routes.js definimos la ruta como "/sistema/inventario"
  router.push('/app');
};
</script>

<style scoped>
/* Estilos adicionales por si quieres ajustar algo */
.fullscreen {
  height: 100vh;
  width: 100vw;
}
</style>