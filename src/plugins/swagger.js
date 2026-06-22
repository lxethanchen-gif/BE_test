const fp = require('fastify-plugin');

async function swaggerPlugin(fastify, options) {
  await fastify.register(require('@fastify/swagger'), {
    openapi: {
      info: {
        title: 'BE Test API',
        description: 'API 文件',
        version: '1.0.0'
      }
    }
  });

  await fastify.register(require('@fastify/swagger-ui'), {
    routePrefix: '/docs',
    uiConfig: {
      docExpansion: 'list',
      deepLinking: false
    }
  });
}

module.exports = fp(swaggerPlugin);