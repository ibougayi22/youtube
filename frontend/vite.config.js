import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],
    server: {
        proxy: {
            "/api": {
                target: "http://localhost:5070", // 🔥 Change selon ton backend
                changeOrigin: true,
                secure: false
            }
        },
        port: 5173, // 📌 Port de développement de Vite
        open: true // 📌 Ouvre automatiquement le navigateur
    }

});
