// ICONS
import 'bootstrap-icons/font/bootstrap-icons.css';

// VUE
import { createApp } from 'vue';
import App from './App.vue';
import { router } from './routes';

// TOASTIFY
import Vue3Toastify, { toast } from 'vue3-toastify';
import 'vue3-toastify/dist/index.css';

const app = createApp(App);

app.use(router);

app.use(Vue3Toastify, {
  autoClose: 3000, position: 'bottom-right'
});

app.mount('#app');

// Pour test rapide (tu peux supprimer ensuite)
toast.success("Bienvenue sur l'application !");
