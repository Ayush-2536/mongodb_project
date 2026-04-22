const Joi = require('joi');

const userSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  email: Joi.string().trim().email().required(),
  password: Joi.string().min(6).max(255).required(),
  role: Joi.string().valid('user', 'admin').optional(),
});

const validateUser = (data) => userSchema.validate(data);

module.exports = { validateUser };
