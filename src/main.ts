import { createApp } from 'vue';
import App from './App.vue';
import router from './router';

// PrimeVue core
import PrimeVue from 'primevue/config';
import ToastService from 'primevue/toastservice';

// PrimeVue CSS
import 'primevue/resources/themes/lara-light-indigo/theme.css'; // choose any theme in node_modules
import 'primevue/resources/primevue.min.css';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css';

// PrimeVue global components
import Card from 'primevue/card';
import InputText from 'primevue/inputtext';
import Badge from 'primevue/badge';
import Toast from 'primevue/toast';
import Button from 'primevue/button';

const app = createApp(App);

app.use(router);
app.use(PrimeVue);
app.use(ToastService);

app.component('PrimeButton', Button);
app.component('Card', Card);
app.component('InputText', InputText);
app.component('Badge', Badge);
app.component('Toast', Toast);

app.mount('#app');
