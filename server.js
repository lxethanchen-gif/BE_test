require("dotenv").config();
console.log("MONGODB_URI:", process.env.MONGODB_URI);
// server.js
const { exec } = require("child_process");
const fastify = require("fastify")({
  logger: true,
  pluginTimeout: 40000, // ← 加這個
});

const start = async () => {
  try {
    await fastify.register(require("@fastify/cors"), {
      origin: "http://localhost:5173", // Vue 預設 port
      methods: ['GET', 'POST', 'PUT', 'DELETE'],
    });
    await fastify.register(require("./src/plugins/swagger"));
    // await fastify.register(require('./src/database/firebase'));
    await fastify.register(require("./src/database/mongodb")); // ← 加入這行
    await fastify.register(require("./src/routes/users"), { prefix: "/users" });

    await fastify.listen({ port: 3000, host: "0.0.0.0" });
    console.log("🚀 伺服器已啟動：http://localhost:3000");
    console.log("📄 Swagger API 文件地址：http://localhost:3000/docs");

    const url = "http://localhost:3000/docs";
    const startCmd =
      process.platform === "win32"
        ? `start ${url}`
        : process.platform === "darwin"
          ? `open ${url}`
          : `xdg-open ${url}`;
    exec(startCmd);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
