import { a } from "./src/index.ts";
import { createApp } from "vue";
import App from "./src/app.vue";

console.log("----------------");
console.log(a);



const app = createApp(App);
app.mount("#app");