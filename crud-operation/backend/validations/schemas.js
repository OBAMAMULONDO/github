const Joi = require('joi');

exports.registerSchema = Joi.object({
  name: Joi.string().trim().min(2).max(120).required(),
  email: Joi.string().trim().email().max(180).required(),
  password: Joi.string().min(6).max(128).required(),
});

exports.loginSchema = Joi.object({
  email: Joi.string().trim().email().required(),
  password: Joi.string().required(),
  remember: Joi.boolean().default(false),
});

exports.forgotSchema = Joi.object({
  email: Joi.string().trim().email().required(),
});

exports.resetSchema = Joi.object({
  token: Joi.string().required(),
  password: Joi.string().min(6).max(128).required(),
});

exports.changePasswordSchema = Joi.object({
  currentPassword: Joi.string().required(),
  newPassword: Joi.string().min(6).max(128).required(),
});

exports.userCreateSchema = Joi.object({
  name: Joi.string().trim().min(2).max(120).required(),
  email: Joi.string().trim().email().max(180).required(),
  password: Joi.string().min(6).max(128).required(),
  role_id: Joi.number().integer().valid(1, 2, 3).default(3),
  status: Joi.string().valid('active', 'inactive', 'suspended').default('active'),
});

exports.userUpdateSchema = Joi.object({
  name: Joi.string().trim().min(2).max(120),
  email: Joi.string().trim().email().max(180),
  role_id: Joi.number().integer().valid(1, 2, 3),
  status: Joi.string().valid('active', 'inactive', 'suspended'),
  password: Joi.string().min(6).max(128),
});
