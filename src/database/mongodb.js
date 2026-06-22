// src/database/mongodb.js
const fp = require('fastify-plugin');
const mongoose = require('mongoose');
const dns = require('dns');

dns.setDefaultResultOrder('ipv4first');
dns.setServers(['8.8.8.8', '1.1.1.1']);

async function mongoPlugin(fastify, options) {
  const uri = process.env.MONGODB_URI;

  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 30000,
  });

  console.log('✅ MongoDB 連線成功！');

  fastify.addHook('onClose', async () => {
    await mongoose.disconnect();
  });
}

module.exports = fp(mongoPlugin);