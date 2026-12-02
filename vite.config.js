import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL("./index.html", import.meta.url)),
        properties: fileURLToPath(new URL("./src/OurProperties.html", import.meta.url)),
        propertyDetails: fileURLToPath(new URL("./src/PropertyDetails.html", import.meta.url)),
        about: fileURLToPath(new URL("./src/AboutUs.html", import.meta.url)),
        contact: fileURLToPath(new URL("./src/ContactUs.html", import.meta.url))
      }
    }
  },
  root: projectRoot
});
