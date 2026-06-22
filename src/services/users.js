const User = require('../models/user');

module.exports = {
  findAll: async () => {
    return User.find();
  },

  findById: async (id) => {
    return User.findById(id);
  },

  create: async (data) => {
    return User.create(data);
  },

  update: async (id, data) => {
    return User.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  },

  delete: async (id) => {
    return User.findByIdAndDelete(id);
  },
};