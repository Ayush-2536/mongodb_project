const Joi = require('joi');

const baseSchema = {
  title: Joi.string().trim().min(3).max(255),
  description: Joi.string().allow('', null).max(2000),
  status: Joi.string().valid('pending', 'in_progress', 'completed'),
  priority: Joi.string().valid('low', 'medium', 'high'),
  dueDate: Joi.date().iso().allow(null),
};

const validateTask = (data, isUpdate = false) => {
  const schema = isUpdate
    ? Joi.object(baseSchema).min(1)
    : Joi.object({
        ...baseSchema,
        title: baseSchema.title.required(),
      });

  return schema.validate(data);
};

module.exports = { validateTask };
