const ctrl = require('../controllers/users');

async function userRoutes(fastify, options) {

  fastify.get('/', {
    schema: {
      description: '撈取所有用戶',
      tags: ['用戶相關 API'],
      response: {
        200: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              id: { type: 'string' },
              name: { type: 'string' },
              email: { type: 'string' },
              createdAt: { type: 'string' },
              updatedAt: { type: 'string' },
            },
          },
        },
      },
    },
  }, ctrl.getAll);

  fastify.get('/:id', {
    schema: {
      description: '透過 ID 撈取特定用戶',
      tags: ['用戶相關 API'],
      params: {
        type: 'object',
        properties: {
          id: { type: 'string', description: '用戶的唯一識別碼' },
        },
      },
      response: {
        200: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            name: { type: 'string' },
            email: { type: 'string' },
            createdAt: { type: 'string' },
            updatedAt: { type: 'string' },
          },
        },
        404: {
          type: 'object',
          properties: { error: { type: 'string' } },
        },
      },
    },
  }, ctrl.getById);

  fastify.post('/', {
    schema: {
      description: '新增用戶',
      tags: ['用戶相關 API'],
      body: {
        type: 'object',
        required: ['name', 'email'],
        properties: {
          name: { type: 'string' },
          email: { type: 'string' },
        },
      },
      response: {
        201: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            name: { type: 'string' },
            email: { type: 'string' },
            createdAt: { type: 'string' },
            updatedAt: { type: 'string' },
          },
        },
        409: {
          type: 'object',
          properties: { error: { type: 'string' } },
        },
      },
    },
  }, ctrl.create);

  fastify.put('/:id', {
    schema: {
      description: '更新用戶資料',
      tags: ['用戶相關 API'],
      params: {
        type: 'object',
        properties: {
          id: { type: 'string' },
        },
      },
      body: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          email: { type: 'string' },
        },
      },
      response: {
        200: {
          type: 'object',
          properties: {
            id: { type: 'string' },
            name: { type: 'string' },
            email: { type: 'string' },
            createdAt: { type: 'string' },
            updatedAt: { type: 'string' },
          },
        },
        404: {
          type: 'object',
          properties: { error: { type: 'string' } },
        },
      },
    },
  }, ctrl.update);

  fastify.delete('/:id', {
    schema: {
      description: '刪除用戶',
      tags: ['用戶相關 API'],
      params: {
        type: 'object',
        properties: {
          id: { type: 'string' },
        },
      },
      response: {
        200: {
          type: 'object',
          properties: { message: { type: 'string' } },
        },
        404: {
          type: 'object',
          properties: { error: { type: 'string' } },
        },
      },
    },
  }, ctrl.delete);
}

module.exports = userRoutes;