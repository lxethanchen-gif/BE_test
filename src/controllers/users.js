const userService = require('../services/users');

module.exports = {
  getAll: async (request, reply) => {
    try {
      const users = await userService.findAll();
      return users.map(({ _id, name, email, createdAt, updatedAt }) => ({
        id: _id.toString(), name, email, createdAt, updatedAt,
      }));
    } catch (error) {
      return reply.code(500).send({ error: error.message });
    }
  },

  getById: async (request, reply) => {
    try {
      const user = await userService.findById(request.params.id);
      if (!user) return reply.code(404).send({ error: '找不到該用戶' });
      const { _id, name, email, createdAt, updatedAt } = user;
      return { id: _id.toString(), name, email, createdAt, updatedAt };
    } catch (error) {
      return reply.code(500).send({ error: error.message });
    }
  },

  create: async (request, reply) => {
    try {
      const user = await userService.create(request.body);
      const { _id, name, email, createdAt, updatedAt } = user;
      return reply.code(201).send({ id: _id.toString(), name, email, createdAt, updatedAt });
    } catch (error) {
      if (error.code === 11000) {
        return reply.code(409).send({ error: 'Email 已被使用' });
      }
      return reply.code(500).send({ error: error.message });
    }
  },

  update: async (request, reply) => {
    try {
      const user = await userService.update(request.params.id, request.body);
      if (!user) return reply.code(404).send({ error: '找不到該用戶' });
      const { _id, name, email, createdAt, updatedAt } = user;
      return { id: _id.toString(), name, email, createdAt, updatedAt };
    } catch (error) {
      return reply.code(500).send({ error: error.message });
    }
  },

  delete: async (request, reply) => {
    try {
      const user = await userService.delete(request.params.id);
      if (!user) return reply.code(404).send({ error: '找不到該用戶' });
      return { message: '用戶已成功刪除' };
    } catch (error) {
      return reply.code(500).send({ error: error.message });
    }
  },
};