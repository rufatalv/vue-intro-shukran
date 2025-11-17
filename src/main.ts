import { createApp } from "vue";
import App from "./App.vue";
import "./index.css";
import AppHeader from "./components/AppHeader.vue";
import { router } from "./routes";

const app = createApp(App);
app.component("AppHeader", AppHeader);
app.use(router);
app.mount("#app");
