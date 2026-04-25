import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  server: {
    host: "127.0.0.1", // 🛑 Ép buộc dùng IP này thay vì 'localhost'
    port: 5173, // 🛑 Đổi sang cổng 3000 (ổn định hơn 5173)
    strictPort: true, // Không cho phép tự đổi cổng nếu bận
  },
});
