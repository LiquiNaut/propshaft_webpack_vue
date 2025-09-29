// Entry point for the build script in your package.json
import "@hotwired/turbo-rails"
import "./controllers"
import { createApp } from "vue";
import App from "./App.vue";

document.addEventListener("DOMContentLoaded", () => {
  createApp(App).mount("#app");
});
