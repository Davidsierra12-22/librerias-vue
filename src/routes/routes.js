import login from "../views/login.vue";
import compras  from "../views/compras.vue";
import inventario from "../views/inventario.vue";
import ventas from "../views/ventas.vue";    

import MainLayout from "../layout/Mainlayout.vue";
import { createRouter, createWebHashHistory } from "vue-router";





// 1. Corregido a "routes" y "component" en minúscula
const routes = [
    {
        path:"/", component: login
    },
    {
        path:"/app", component:MainLayout,
        children: [
            { path: "ventas", component: ventas },
            { path: "compras", component: compras },
            { path: "inventario", component: inventario }
            

        ]
    }
];

// 2. Ahora sí coinciden las variables
export const router = createRouter({
    routes, // Esto equivale a routes: routes
    history: createWebHashHistory()
});