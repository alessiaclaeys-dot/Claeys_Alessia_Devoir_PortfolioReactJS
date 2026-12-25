import { defineConfig } from "vite";

// Exercice local : les deux serveurs écoutent uniquement sur cet ordinateur.
const local = {
  host: "127.0.0.1",
  headers: { "X-Robots-Tag": "noindex, nofollow" },
};

export default defineConfig({ server: local, preview: local });
