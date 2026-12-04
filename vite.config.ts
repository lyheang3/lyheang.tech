import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type PreviewServer, type ViteDevServer } from "vite";

function redirectLinks(server: ViteDevServer | PreviewServer) {
  server.middlewares.use((request, response, next) => {
    const match = request.url?.match(/^\/links(\?.*)?$/);
    if (!match) return next();

    response.writeHead(307, { Location: `/links/${match[1] ?? ""}` });
    response.end();
  });
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    { name: "redirect-links", configureServer: redirectLinks, configurePreviewServer: redirectLinks },
  ],
  build: {
    rolldownOptions: {
      input: [resolve(import.meta.dirname, "index.html"), resolve(import.meta.dirname, "links/index.html")],
    },
  },
  server: {
    host: "127.0.0.1",
    port: 4327,
    strictPort: true,
  },
  preview: {
    host: "127.0.0.1",
    port: 4327,
    strictPort: true,
  },
});
