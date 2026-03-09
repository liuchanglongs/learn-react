import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import commonjs from "vite-plugin-commonjs";

export default defineConfig({
  plugins: [vue(), commonjs()],
  resolve: {
    extensions: [".js", ".jsx", ".ts", ".tsx", ".vue", ".miaoma"],
    alias: {
      "@": "/src",
    },
  },
  server: {
    port: 8080,
    proxy: {
      "/api": {
        target: "http://localhost:8000",
        changeOrigin: true,
        pathRewrite: {
          "^/api": "",
        },
      },
    },
  },
  build: {
    outDir: "myBuild",
    clean: true,
    rollupOptions: {
      output: {
        chunkFileNames: "static/js/[name]-[hash].js",
        // 手动分包,根据id来判断是否分包 -> 使用可以按需加载的方式来引入模块
        manualChunks(id) {
          console.log("process.env.MIAOMA", process.env.MIAOMA);
          console.log("process.env.NODE_ENV", process.env.NODE_ENV);
          console.log("id:", id);
          if (id.includes("sum")) {
            return "sum";
          }
        },
      },
    },
  },
  // 自定义定义全局变量--替换字符串--在代码中/插件可以直接使用process.env.MIAOMA来访问这个变量的值
  define: {
    "process.env.MIAOMA": "123456",
  },
  esbuild: {
    minify: true,
    target: "es2015",
  },
});
