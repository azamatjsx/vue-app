import { createApp } from "vue";

import App from "./App.vue";
import { setupProviders } from "./providers";
import "./styles/global.css";

const app = createApp(App);

setupProviders(app);

app.mount("#app");
